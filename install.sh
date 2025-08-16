#!/bin/bash

echo "================================================"
echo "Knowledge Graph Builder - Installation Script"
echo "================================================"
echo ""

# Check for Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 16+ first."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js detected: $(node -v)"

# Check for npm
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed."
    exit 1
fi

echo "✅ npm detected: $(npm -v)"

# Backend setup
echo ""
echo "📦 Installing backend dependencies..."
cd backend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install backend dependencies"
    exit 1
fi

echo "✅ Backend dependencies installed"

# Create uploads directory
mkdir -p uploads
echo "✅ Created uploads directory"

# Frontend setup
echo ""
echo "📦 Installing frontend dependencies..."
cd ../frontend
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install frontend dependencies"
    exit 1
fi

echo "✅ Frontend dependencies installed"

# Check .env file
cd ../backend
if [ ! -f .env ]; then
    echo ""
    echo "⚠️  No .env file found. Creating from template..."
    cat > .env << EOL
MONGODB_URI=mongodb+srv://raghuram002:popquiz30@cluster0.3is06x1.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
NEO4J_URI=neo4j://localhost:7687
NEO4J_USER=neo4j
NEO4J_PASSWORD=password123
ANTHROPIC_API_KEY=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
PORT=5000
EOL
    echo "✅ Created .env file with defaults"
fi

echo ""
echo "================================================"
echo "✅ Installation Complete!"
echo "================================================"
echo ""
echo "⚠️  IMPORTANT: Neo4j Setup Required"
echo "   Please follow the instructions in setup-neo4j.md"
echo "   to configure your Neo4j database."
echo ""
echo "To start the application:"
echo "  1. Set up Neo4j (see setup-neo4j.md)"
echo "  2. Update backend/.env with Neo4j credentials"
echo "  3. Run: ./start.sh"
echo ""
echo "Or start manually:"
echo "  Backend:  cd backend && npm start"
echo "  Frontend: cd frontend && npm start"
echo ""