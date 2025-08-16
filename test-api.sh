#!/bin/bash

echo "Testing Knowledge Graph Builder API..."
echo ""

BASE_URL="http://localhost:5000/api"

# Test health endpoint
echo "1. Testing health endpoint..."
curl -s "$BASE_URL/health" | python3 -m json.tool
echo ""

# Test document list
echo "2. Testing document list..."
curl -s "$BASE_URL/documents" | python3 -m json.tool | head -20
echo ""

# Test graph stats
echo "3. Testing graph statistics..."
curl -s "$BASE_URL/graph/stats" | python3 -m json.tool
echo ""

echo "✅ API tests completed!"