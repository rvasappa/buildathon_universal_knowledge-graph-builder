#!/bin/bash

echo "Deploying Knowledge Graph Builder to Railway..."

# Check if Railway CLI is installed
if ! command -v railway &> /dev/null; then
    echo "Railway CLI is not installed. Please install it first:"
    echo "npm install -g @railway/cli"
    exit 1
fi

# Environment variables required for Railway deployment
echo "Setting up Railway environment variables..."
echo ""
echo "Make sure you have set the following environment variables in Railway:"
echo "1. MONGODB_URI - Your MongoDB connection string"
echo "2. NEO4J_URI - Neo4j connection URI (use cloud service for production)"
echo "3. NEO4J_USER - Neo4j username"
echo "4. NEO4J_PASSWORD - Neo4j password"
echo "5. ANTHROPIC_API_KEY - Your Anthropic API key"
echo ""

# Deploy to Railway
echo "Deploying to Railway..."
railway up

echo "Deployment complete!"
echo "Visit your Railway dashboard to view the deployment status."