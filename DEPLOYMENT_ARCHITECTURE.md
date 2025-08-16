# Knowledge Graph Builder - Deployment Architecture

## Overview
This document explains the deployment architecture for the Knowledge Graph Builder application, including both Docker and Railway deployment strategies.

## Docker Deployment Architecture

```mermaid
graph TB
    subgraph "Docker Compose Environment"
        subgraph "Frontend Container"
            FR[React App<br/>Port: 3000]
            NG[Nginx Server]
        end
        
        subgraph "Backend Container"
            BE[Node.js Server<br/>Port: 5000]
            EX[Express API]
            ML[Multer File Upload]
        end
        
        subgraph "Neo4j Container"
            N4J[Neo4j Database<br/>Port: 7687]
            N4JB[Neo4j Browser<br/>Port: 7474]
        end
        
        subgraph "External Services"
            MDB[(MongoDB Atlas<br/>Cloud Database)]
            ANT[Anthropic API<br/>Claude AI]
        end
    end
    
    FR -->|API Calls| BE
    BE -->|Graph Operations| N4J
    BE -->|Document Storage| MDB
    BE -->|NLP Processing| ANT
    
    classDef container fill:#e1f5fe,stroke:#01579b,stroke-width:2px
    classDef external fill:#fff3e0,stroke:#e65100,stroke-width:2px
    class FR,BE,N4J,N4JB,NG,EX,ML container
    class MDB,ANT external
```

## Railway Deployment Architecture

```mermaid
graph TB
    subgraph "Railway Platform"
        subgraph "Railway Service"
            RS[Railway Service<br/>Auto-scaled]
            NP[Nixpacks Builder]
            
            subgraph "Application"
                FE[Frontend Build<br/>Static Files]
                BA[Backend Server<br/>Node.js]
            end
        end
        
        subgraph "Environment Variables"
            EV[Railway Variables<br/>- ANTHROPIC_API_KEY<br/>- MONGODB_URI<br/>- NEO4J_URI<br/>- NODE_ENV<br/>- PORT]
        end
        
        subgraph "External Services"
            N4A[Neo4j Aura<br/>Cloud Graph DB]
            MDA[(MongoDB Atlas<br/>Cloud Database)]
            ANA[Anthropic API<br/>Claude AI]
        end
    end
    
    subgraph "GitHub"
        GH[GitHub Repository<br/>Source Code]
    end
    
    GH -->|Deploy on Push| NP
    NP -->|Build| RS
    RS --> FE
    RS --> BA
    BA -->|Uses| EV
    BA -->|Graph Operations| N4A
    BA -->|Document Storage| MDA
    BA -->|NLP Processing| ANA
    
    classDef railway fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    classDef github fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef external fill:#fff3e0,stroke:#e65100,stroke-width:2px
    class RS,NP,FE,BA,EV railway
    class GH github
    class N4A,MDA,ANA external
```

## Docker Compose Deployment Flow

```mermaid
sequenceDiagram
    participant User
    participant Docker
    participant Frontend
    participant Backend
    participant Neo4j
    participant MongoDB
    participant Anthropic
    
    User->>Docker: docker-compose up
    Docker->>Neo4j: Start Neo4j container
    Docker->>Backend: Start backend container
    Docker->>Frontend: Start frontend container
    
    Neo4j-->>Docker: Ready on 7687/7474
    Backend-->>Docker: Ready on 5000
    Frontend-->>Docker: Ready on 3000
    
    User->>Frontend: Upload document
    Frontend->>Backend: POST /api/documents
    Backend->>MongoDB: Store document metadata
    Backend->>Anthropic: Extract entities & relations
    Anthropic-->>Backend: NLP results
    Backend->>Neo4j: Create graph nodes/edges
    Backend-->>Frontend: Success response
    Frontend-->>User: Display graph
```

## Railway Deployment Flow

```mermaid
sequenceDiagram
    participant Dev as Developer
    participant GH as GitHub
    participant RW as Railway
    participant NP as Nixpacks
    participant App as Application
    participant Ext as External Services
    
    Dev->>GH: git push
    GH->>RW: Webhook trigger
    RW->>NP: Build application
    NP->>NP: Install dependencies
    NP->>NP: Build frontend
    NP->>NP: Copy build to backend
    NP->>RW: Build complete
    RW->>App: Deploy & start
    App->>Ext: Connect to services<br/>(MongoDB, Neo4j, Anthropic)
    App-->>RW: Health check OK
    RW-->>Dev: Deployment successful
```

## Service Communication

```mermaid
graph LR
    subgraph "Client Layer"
        WB[Web Browser]
        MB[Mobile Browser]
    end
    
    subgraph "Application Layer"
        subgraph "Frontend"
            RC[React Components]
            D3[D3.js Visualization]
        end
        
        subgraph "Backend Services"
            API[REST API]
            NLP[NLP Service]
            GS[Graph Service]
        end
    end
    
    subgraph "Data Layer"
        MD[(MongoDB<br/>Documents)]
        ND[(Neo4j<br/>Graph)]
    end
    
    subgraph "AI Layer"
        CL[Claude AI<br/>Anthropic]
    end
    
    WB --> RC
    MB --> RC
    RC --> API
    D3 --> API
    API --> NLP
    API --> GS
    NLP --> CL
    GS --> ND
    API --> MD
    
    classDef client fill:#e3f2fd,stroke:#0d47a1,stroke-width:2px
    classDef app fill:#f3e5f5,stroke:#4a148c,stroke-width:2px
    classDef data fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    classDef ai fill:#fff3e0,stroke:#e65100,stroke-width:2px
    
    class WB,MB client
    class RC,D3,API,NLP,GS app
    class MD,ND data
    class CL ai
```

## Environment Configuration

### Docker Environment
- **Networking**: Bridge network for container communication
- **Volumes**: Persistent storage for Neo4j data and file uploads
- **Port Mapping**: 
  - Frontend: 3000
  - Backend: 5000
  - Neo4j Browser: 7474
  - Neo4j Bolt: 7687

### Railway Environment
- **Build**: Nixpacks automatic detection
- **Scaling**: Auto-scaling based on traffic
- **SSL**: Automatic HTTPS provisioning
- **Domain**: Custom domain support

## Key Features

1. **Microservices Architecture**: Separated frontend, backend, and database services
2. **Cloud-Native**: Designed for cloud deployment with external service integration
3. **Scalable**: Horizontal scaling support through Railway
4. **Secure**: Environment variable management for sensitive data
5. **CI/CD Ready**: GitHub integration for automatic deployments

## Deployment Commands

### Docker Deployment
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Railway Deployment
```bash
# Login to Railway
railway login

# Initialize project
railway init

# Deploy
railway up

# Set environment variables
railway variables --set "KEY=value"
```

## Author
**Raghav Vasappanavara**

## License
MIT