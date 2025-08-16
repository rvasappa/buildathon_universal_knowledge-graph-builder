#!/bin/bash

echo "Setting Railway environment variables..."

# Wait for service to be created
sleep 10

# Set environment variables
railway variables --set "ANTHROPIC_API_KEY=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" \
  --set "MONGODB_URI=mongodb+srv://raghuram002:popquiz30@cluster0.3is06x1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0" \
  --set "NEO4J_URI=neo4j://localhost:7687" \
  --set "NEO4J_USER=neo4j" \
  --set "NEO4J_PASSWORD=password123" \
  --set "NODE_ENV=production" \
  --set "PORT=5000" \
  --skip-deploys

echo "Environment variables set successfully!"
echo ""
echo "Your deployment is in progress at:"
echo "https://railway.com/project/976a3d63-6091-48ca-a284-857b272b7e75"
echo ""
echo "IMPORTANT: Since Neo4j needs to run alongside your app, you have two options:"
echo ""
echo "Option 1: Use Neo4j Aura (Recommended for Railway)"
echo "1. Go to https://neo4j.com/cloud/aura/"
echo "2. Create a free instance"
echo "3. Update NEO4J_URI in Railway dashboard with the connection string"
echo ""
echo "Option 2: Deploy Neo4j as a separate Railway service"
echo "1. Go to Railway dashboard"
echo "2. Add New Service > Database > Deploy Neo4j template"
echo "3. Update NEO4J_URI to point to the Railway Neo4j service"