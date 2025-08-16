const express = require('express');
const router = express.Router();
const fs = require('fs').promises;
const axios = require('axios');
const cheerio = require('cheerio');
const Document = require('../models/Document');
const nlpService = require('../services/nlpService');
const graphService = require('../services/graphService');
const { v4: uuidv4 } = require('uuid');

router.post('/upload', (req, res, next) => {
  req.app.locals.upload.single('file')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ error: err.message });
    }

    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }

      const content = await fs.readFile(req.file.path, 'utf-8');
      
      const document = new Document({
        title: req.file.originalname,
        source: 'file',
        originalName: req.file.originalname,
        content,
        metadata: {
          fileSize: req.file.size,
          wordCount: content.split(/\s+/).length
        }
      });

      const { entities, relations } = await nlpService.extractEntitiesAndRelations(content);
      
      console.log('Entities type:', typeof entities, Array.isArray(entities));
      console.log('First entity:', entities[0]);
      
      document.extractedEntities = entities;
      document.extractedRelations = relations;
      document.metadata.processedAt = new Date();

      await document.save();

      graphService.initialize(req.app.locals.neo4jDriver);
      await graphService.buildGraphFromDocument(document._id.toString(), entities, relations);

      await fs.unlink(req.file.path);

      res.json({
        success: true,
        document: {
          id: document._id,
          title: document.title,
          entitiesCount: entities.length,
          relationsCount: relations.length
        }
      });
    } catch (error) {
      console.error('Error processing file:', error);
      res.status(500).json({ error: 'Failed to process file' });
    }
  });
});

router.post('/url', async (req, res) => {
  try {
    const { url } = req.body;
    
    if (!url) {
      return res.status(400).json({ error: 'URL is required' });
    }

    const response = await axios.get(url);
    const $ = cheerio.load(response.data);
    
    $('script, style').remove();
    
    const title = $('title').text() || new URL(url).hostname;
    const content = $('body').text().replace(/\s+/g, ' ').trim();

    const document = new Document({
      title,
      source: 'url',
      url,
      content,
      metadata: {
        wordCount: content.split(/\s+/).length
      }
    });

    const { entities, relations } = await nlpService.extractEntitiesAndRelations(content);
    
    document.extractedEntities = entities;
    document.extractedRelations = relations;
    document.metadata.processedAt = new Date();

    await document.save();

    graphService.initialize(req.app.locals.neo4jDriver);
    await graphService.buildGraphFromDocument(document._id.toString(), entities, relations);

    res.json({
      success: true,
      document: {
        id: document._id,
        title: document.title,
        entitiesCount: entities.length,
        relationsCount: relations.length
      }
    });
  } catch (error) {
    console.error('Error processing URL:', error);
    res.status(500).json({ error: 'Failed to process URL' });
  }
});

router.get('/', async (req, res) => {
  try {
    const documents = await Document.find()
      .select('title source url createdAt metadata.wordCount extractedEntities extractedRelations')
      .sort('-createdAt')
      .limit(50);

    res.json(documents.map(doc => ({
      id: doc._id,
      title: doc.title,
      source: doc.source,
      url: doc.url,
      createdAt: doc.createdAt,
      wordCount: doc.metadata?.wordCount,
      entitiesCount: doc.extractedEntities?.length || 0,
      relationsCount: doc.extractedRelations?.length || 0
    })));
  } catch (error) {
    console.error('Error fetching documents:', error);
    res.status(500).json({ error: 'Failed to fetch documents' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    const document = await Document.findByIdAndDelete(req.params.id);
    
    if (!document) {
      return res.status(404).json({ error: 'Document not found' });
    }

    res.json({ success: true, message: 'Document deleted' });
  } catch (error) {
    console.error('Error deleting document:', error);
    res.status(500).json({ error: 'Failed to delete document' });
  }
});

module.exports = router;