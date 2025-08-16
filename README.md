# 🌐 Universal Knowledge Graph Builder

> Transform your documents into an intelligent, queryable knowledge network

**Author:** Raghav Vasappanavara

## 🎯 What is This?

Imagine having hundreds of documents, articles, and web pages. This tool reads all of them, understands the connections between people, places, organizations, and concepts, then builds a visual map you can explore and question - like having a conversation with your data.

## 🎬 How It Works

```mermaid
graph TB
    subgraph "📥 Input Layer"
        A[Upload Documents<br/>TXT Files] 
        B[Enter URLs<br/>Web Pages]
    end
    
    subgraph "🧠 Processing Engine"
        C[Text Extraction<br/>Clean & Parse]
        D[NLP Analysis<br/>Entity Recognition]
        E[AI Processing<br/>Relationship Detection]
    end
    
    subgraph "💾 Storage Layer"
        F[(MongoDB<br/>Document Metadata)]
        G[(Neo4j<br/>Knowledge Graph)]
    end
    
    subgraph "🎨 Visualization Layer"
        H[Interactive Graph<br/>Nodes & Edges]
        I[Search & Filter<br/>Find Connections]
    end
    
    subgraph "💬 Intelligence Layer"
        J[Natural Language Q&A<br/>Ask Questions]
        K[Claude AI<br/>Answer Generation]
    end
    
    A --> C
    B --> C
    C --> D
    D --> E
    E --> F
    E --> G
    G --> H
    G --> I
    G --> J
    J --> K
    K --> User[👤 User Gets Answers]
    
    style A fill:#e1f5fe
    style B fill:#e1f5fe
    style H fill:#c8e6c9
    style I fill:#c8e6c9
    style J fill:#fff3e0
    style K fill:#fff3e0
    style User fill:#d1c4e9
```

## 🚀 Features Explained Simply

### 📄 **Document Processing**
- Upload text files or paste website URLs
- Automatically extracts meaningful information
- Handles up to 100MB of data

### 🔍 **Smart Entity Detection**
- **People**: Finds names like "John Smith" or "Dr. Jane Doe"
- **Places**: Identifies locations like "New York" or "Stanford University"
- **Organizations**: Discovers companies like "Google" or "MIT"
- **Concepts**: Extracts key topics and ideas

### 🕸️ **Knowledge Graph Creation**
- Connects related entities with relationships
- Shows how people connect to organizations
- Maps locations to events
- Links concepts to their contexts

### 💡 **Ask Questions in Plain English**
- "Who are the key people mentioned?"
- "What organizations are involved?"
- "How is Google connected to AI research?"
- "Show me all locations mentioned"

### 📊 **Visual Exploration**
- Interactive graph you can zoom and pan
- Click nodes to see details
- Search for specific entities
- Filter by entity types

## 🛠️ Technology Used

<table>
<tr>
<td>

### Backend Services
- **Node.js**: Server runtime
- **Express**: Web framework
- **Neo4j**: Graph database
- **MongoDB**: Document storage
- **Anthropic Claude**: AI engine

</td>
<td>

### Frontend Interface
- **React**: User interface
- **TypeScript**: Type safety
- **Tailwind CSS**: Styling
- **Force Graph**: Visualization
- **Axios**: API calls

</td>
</tr>
</table>

## 📋 Prerequisites

Before you begin, make sure you have:
- ✅ Node.js installed (version 16 or higher)
- ✅ Docker installed (for Neo4j database)
- ✅ 500MB free disk space
- ✅ Internet connection (for cloud services)

## 🚀 Quick Start (5 Minutes)

### Step 1: Clone & Install
```bash
# Clone the repository
git clone https://github.com/rvasappa/buildathon_universal_knowledge-graph-builder.git
cd knowledge-graph-builder

# Run installation script
./install.sh
```

### Step 2: Start Neo4j Database
```bash
# Using Docker (recommended)
docker run -d \
  --name neo4j-kg \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password123 \
  neo4j:latest
```

### Step 3: Launch Application
```bash
# Start everything with one command
./start.sh
```

### Step 4: Open Your Browser
- 🌐 **Application**: http://localhost:3000
- 📊 **Neo4j Browser**: http://localhost:7474
- 🔧 **API**: http://localhost:5000

## 📖 User Guide

### Uploading Your First Document

1. **Go to Documents Tab**
   - Click on "Documents" in the navigation
   
2. **Upload a File**
   - Drag and drop a `.txt` file
   - OR click to browse and select
   
3. **Process a Website**
   - Paste any URL in the input field
   - Click "Process URL"

### Exploring the Knowledge Graph

1. **Switch to Graph Visualization**
   - Click "Graph Visualization" tab
   
2. **Interact with the Graph**
   - 🖱️ **Drag** nodes to rearrange
   - 🔍 **Scroll** to zoom in/out
   - 👆 **Click** nodes for details
   
3. **Search & Filter**
   - Use search bar to find specific entities
   - Results highlight matching nodes

### Asking Questions

1. **Go to Q&A Interface**
   - Click "Q&A Interface" tab
   
2. **Ask in Natural Language**
   ```
   Examples:
   - "What companies are mentioned?"
   - "Show me all people and their connections"
   - "What locations are discussed?"
   - "How is AI related to Google?"
   ```

3. **Get AI-Powered Answers**
   - Responses include relevant graph context
   - Shows which nodes were used for the answer

## 🏗️ System Architecture

```mermaid
flowchart LR
    subgraph "Frontend [React]"
        UI[User Interface]
        VIS[Graph Visualization]
        UPLOAD[File Upload]
    end
    
    subgraph "Backend [Node.js]"
        API[REST API]
        NLP[NLP Engine]
        AI[Claude AI]
    end
    
    subgraph "Databases"
        NEO4J[(Neo4j<br/>Graph DB)]
        MONGO[(MongoDB<br/>Metadata)]
    end
    
    UI --> API
    API --> NLP
    NLP --> NEO4J
    API --> MONGO
    API --> AI
    VIS --> NEO4J
```

## 🔧 Configuration

### Environment Variables
The `.env` file in `/backend` contains:
```env
MONGODB_URI=<pre-configured>
NEO4J_URI=neo4j://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password123
ANTHROPIC_API_KEY=<pre-configured>
PORT=5000
```

### Customization Options
- **Change Ports**: Edit `PORT` in `.env`
- **Graph Colors**: Modify `getNodeColor()` in `GraphVisualization.tsx`
- **Entity Types**: Update extraction in `nlpService.js`
- **Upload Limits**: Adjust in `multer` configuration

## 📊 API Reference

### Document Management
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/documents/upload` | Upload text file |
| POST | `/api/documents/url` | Process webpage |
| GET | `/api/documents` | List all documents |
| DELETE | `/api/documents/:id` | Remove document |

### Graph Operations
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/graph` | Get full graph |
| GET | `/api/graph/search?q=term` | Search nodes |
| GET | `/api/graph/stats` | Graph statistics |

### Intelligence
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/query/ask` | Natural language Q&A |
| POST | `/api/query/cypher` | Execute graph query |

## 🐛 Troubleshooting

<details>
<summary><b>Neo4j won't connect</b></summary>

- Check Docker is running: `docker ps`
- Verify credentials in `.env`
- Try restarting: `docker restart neo4j-kg`
</details>

<details>
<summary><b>Upload fails</b></summary>

- Check file is under 100MB
- Ensure it's a `.txt` file
- Verify backend is running on port 5000
</details>

<details>
<summary><b>Graph is empty</b></summary>

- Upload at least one document first
- Check Neo4j is connected
- Refresh the page
</details>

## 🤝 Contributing

Contributions are welcome! Please feel free to submit pull requests.

## 📄 License

MIT License - feel free to use this project for your own purposes.

## 👨‍💻 Author

**Raghav Vasappanavara**

---

Built with ❤️ using React, Node.js, Neo4j, and Claude AI