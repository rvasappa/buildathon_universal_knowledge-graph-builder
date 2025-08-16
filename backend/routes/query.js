const express = require('express');
const router = express.Router();
const nlpService = require('../services/nlpService');
const graphService = require('../services/graphService');

router.post('/ask', async (req, res) => {
  try {
    const { question } = req.body;
    
    if (!question) {
      return res.status(400).json({ error: 'Question is required' });
    }

    graphService.initialize(req.app.locals.neo4jDriver);
    
    const graphContext = await graphService.searchGraph(question);
    
    const answer = await nlpService.generateAnswer(question, graphContext);

    res.json({
      question,
      answer,
      context: {
        nodesUsed: graphContext.nodes.length,
        edgesUsed: graphContext.edges.length
      }
    });
  } catch (error) {
    console.error('Error processing question:', error);
    res.status(500).json({ error: 'Failed to process question' });
  }
});

router.post('/cypher', async (req, res) => {
  try {
    const { query } = req.body;
    
    if (!query) {
      return res.status(400).json({ error: 'Cypher query is required' });
    }

    const session = req.app.locals.neo4jDriver.session();
    
    try {
      const result = await session.run(query);
      
      const records = result.records.map(record => {
        const obj = {};
        record.keys.forEach(key => {
          obj[key] = record.get(key);
        });
        return obj;
      });

      res.json({
        success: true,
        records,
        summary: {
          counters: result.summary.counters
        }
      });
    } finally {
      await session.close();
    }
  } catch (error) {
    console.error('Error executing Cypher query:', error);
    res.status(500).json({ error: 'Failed to execute query: ' + error.message });
  }
});

module.exports = router;