# Knowledge Graph Builder - Quick Start Guide

**Author:** Raghav Vasappanavara

## 🚀 Quick Setup (5 minutes)

### Step 1: Install Dependencies
```bash
./install.sh
```

### Step 2: Set up Neo4j (Choose one)

#### Option A: Neo4j Aura (Free Cloud - Recommended)
1. Sign up at [neo4j.com/cloud/aura-free](https://neo4j.com/cloud/aura-free/)
2. Create a free instance
3. Copy credentials to `backend/.env`

#### Option B: Local Docker
```bash
docker run -d \
  --name neo4j-local \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password123 \
  neo4j:latest
```

### Step 3: Start the Application
```bash
./start.sh
```

Or manually:
```bash
# Terminal 1 - Backend
cd backend && npm start

# Terminal 2 - Frontend  
cd frontend && npm start
```

## 📍 Access Points

- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Neo4j Browser**: http://localhost:7474 (if using local)

## 🎯 First Steps

1. **Upload a Document**
   - Go to http://localhost:3000
   - Upload the sample file: `sample-data/sample.txt`
   - Or enter a URL to process

2. **Explore the Graph**
   - Click on "Graph Visualization" tab
   - Search for entities
   - Click nodes to see details

3. **Ask Questions**
   - Click on "Q&A Interface" tab
   - Try: "What companies are mentioned?"
   - Or: "Tell me about AI organizations"

## 🔧 Configuration

Edit `backend/.env` to configure:
- MongoDB connection (pre-configured)
- Neo4j credentials
- Anthropic API key (pre-configured)
- Port settings

## 📊 Features

- **Document Processing**: TXT files and web URLs
- **Entity Extraction**: People, places, organizations, topics
- **Knowledge Graph**: Visual network of relationships
- **Natural Language Q&A**: Ask questions in plain English
- **Cypher Queries**: Advanced graph queries

## 🐛 Troubleshooting

### Neo4j Connection Error
- Verify Neo4j is running
- Check credentials in `backend/.env`
- Ensure correct URI format

### Port Already in Use
- Backend: Change PORT in `.env`
- Frontend: `PORT=3001 npm start`

### Upload Fails
- Check file size (< 100MB)
- Ensure `backend/uploads/` directory exists

## 📝 API Endpoints

### Documents
- `POST /api/documents/upload` - Upload file
- `POST /api/documents/url` - Process URL
- `GET /api/documents` - List all documents

### Graph
- `GET /api/graph` - Get graph data
- `GET /api/graph/search?q=term` - Search graph

### Query
- `POST /api/query/ask` - Natural language Q&A
- `POST /api/query/cypher` - Execute Cypher query

## 🆘 Need Help?

1. Check the main README.md
2. Review setup-neo4j.md for database setup
3. Check console logs for errors
4. Ensure all dependencies are installed