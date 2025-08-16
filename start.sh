#!/bin/bash

echo "Starting Knowledge Graph Builder..."

# Check if Neo4j is running locally or use Docker
if ! nc -z localhost 7687 2>/dev/null; then
    echo "Neo4j not detected. Starting Neo4j with Docker..."
    docker run -d \
        --name neo4j-knowledge-graph \
        -p 7474:7474 -p 7687:7687 \
        -e NEO4J_AUTH=neo4j/password123 \
        neo4j:latest
    
    echo "Waiting for Neo4j to start..."
    sleep 10
fi

# Install dependencies
echo "Installing backend dependencies..."
cd backend
npm install

echo "Installing frontend dependencies..."
cd ../frontend
npm install

# Start backend
echo "Starting backend server..."
cd ../backend
npm start &
BACKEND_PID=$!

# Wait for backend to start
sleep 5

# Start frontend
echo "Starting frontend application..."
cd ../frontend
npm start &
FRONTEND_PID=$!

echo ""
echo "=================================="
echo "Knowledge Graph Builder is running!"
echo "=================================="
echo "Frontend: http://localhost:3000"
echo "Backend API: http://localhost:5000"
echo "Neo4j Browser: http://localhost:7474"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID; docker stop neo4j-knowledge-graph; exit" INT
wait