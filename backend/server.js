const express = require('express');
const cors = require('cors');
const multer = require('multer');
const mongoose = require('mongoose');
const neo4j = require('neo4j-driver');
const path = require('path');
require('dotenv').config();

const documentRoutes = require('./routes/documents');
const graphRoutes = require('./routes/graph');
const queryRoutes = require('./routes/query');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

mongoose.connect(process.env.MONGODB_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB connection error:', err));

const neo4jDriver = neo4j.driver(
  process.env.NEO4J_URI || 'neo4j://localhost:7687',
  neo4j.auth.basic(process.env.NEO4J_USER || 'neo4j', process.env.NEO4J_PASSWORD || 'password')
);

app.locals.neo4jDriver = neo4jDriver;

const storage = multer.diskStorage({
  destination: './uploads/',
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ 
  storage,
  limits: { fileSize: 100 * 1024 * 1024 }
});

app.locals.upload = upload;

app.use('/api/documents', documentRoutes);
app.use('/api/graph', graphRoutes);
app.use('/api/query', queryRoutes);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Knowledge Graph Builder API is running' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

process.on('SIGINT', async () => {
  await neo4jDriver.close();
  await mongoose.connection.close();
  process.exit();
});