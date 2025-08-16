const express = require('express');
const router = express.Router();
const graphService = require('../services/graphService');

router.get('/', async (req, res) => {
  try {
    graphService.initialize(req.app.locals.neo4jDriver);
    const graphData = await graphService.getGraphData(200);
    res.json(graphData);
  } catch (error) {
    console.error('Error fetching graph:', error);
    res.status(500).json({ error: 'Failed to fetch graph data' });
  }
});

router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }

    graphService.initialize(req.app.locals.neo4jDriver);
    const results = await graphService.searchGraph(q);
    res.json(results);
  } catch (error) {
    console.error('Error searching graph:', error);
    res.status(500).json({ error: 'Failed to search graph' });
  }
});

router.delete('/clear', async (req, res) => {
  try {
    graphService.initialize(req.app.locals.neo4jDriver);
    const result = await graphService.clearGraph();
    res.json(result);
  } catch (error) {
    console.error('Error clearing graph:', error);
    res.status(500).json({ error: 'Failed to clear graph' });
  }
});

router.get('/stats', async (req, res) => {
  try {
    graphService.initialize(req.app.locals.neo4jDriver);
    const session = req.app.locals.neo4jDriver.session();
    
    const nodeCount = await session.run('MATCH (n) RETURN count(n) as count');
    const edgeCount = await session.run('MATCH ()-[r]->() RETURN count(r) as count');
    const labels = await session.run('MATCH (n) RETURN DISTINCT labels(n) as labels');
    
    await session.close();

    res.json({
      nodes: nodeCount.records[0].get('count').toNumber(),
      edges: edgeCount.records[0].get('count').toNumber(),
      labels: labels.records.map(r => r.get('labels')[0]).filter(Boolean)
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.status(500).json({ error: 'Failed to fetch graph statistics' });
  }
});

module.exports = router;