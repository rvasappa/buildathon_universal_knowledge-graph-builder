# Neo4j Setup Guide

## Option 1: Neo4j Aura (Free Cloud Instance) - RECOMMENDED

1. Visit [Neo4j Aura](https://neo4j.com/cloud/aura-free/)
2. Click "Start Free"
3. Sign up or log in
4. Create a new database:
   - Choose "AuraDB Free"
   - Select your region
   - Database will be created automatically

5. Save your credentials:
   - **Connection URI**: Will look like `neo4j+s://xxxxx.databases.neo4j.io`
   - **Username**: Usually `neo4j`
   - **Password**: Auto-generated (save this!)

6. Update `/backend/.env`:
```env
NEO4J_URI=neo4j+s://your-instance.databases.neo4j.io
NEO4J_USER=neo4j
NEO4J_PASSWORD=your-password-here
```

## Option 2: Local Neo4j with Docker

Run this command:
```bash
docker run -d \
  --name neo4j-local \
  -p 7474:7474 -p 7687:7687 \
  -e NEO4J_AUTH=neo4j/password123 \
  neo4j:latest
```

Then update `/backend/.env`:
```env
NEO4J_URI=neo4j://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password123
```

## Option 3: Neo4j Desktop

1. Download from [neo4j.com/download](https://neo4j.com/download/)
2. Install and create a new project
3. Create a new database
4. Start the database
5. Update `/backend/.env` with local connection details

## Verify Connection

After setup, test your connection:
```bash
cd backend
npm install
npm start
```

Visit http://localhost:5000/api/health to verify the API is running.