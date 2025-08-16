#!/bin/bash

echo "================================================"
echo "Push to GitHub - Authentication & Upload"
echo "================================================"
echo ""
echo "Author: Raghav Vasappanavara"
echo "Repository: buildathon_universal_knowledge-graph-builder"
echo ""

# Check if already authenticated
if gh auth status &>/dev/null; then
    echo "✅ Already authenticated with GitHub"
else
    echo "📝 You need to authenticate with GitHub."
    echo ""
    echo "When prompted:"
    echo "1. Choose: GitHub.com"
    echo "2. Choose: HTTPS"
    echo "3. Authenticate with: Login with a web browser"
    echo "4. Copy the one-time code and press Enter"
    echo "5. Authorize in your browser"
    echo ""
    echo "Press Enter to start authentication..."
    read
    
    gh auth login
fi

echo ""
echo "🚀 Pushing code to GitHub..."
echo ""

# Push to GitHub
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "================================================"
    echo "✅ SUCCESS! Code pushed to GitHub"
    echo "================================================"
    echo ""
    echo "🌐 View your repository at:"
    echo "   https://github.com/rvasappa/buildathon_universal_knowledge-graph-builder"
    echo ""
    echo "📊 Repository includes:"
    echo "   - Complete Knowledge Graph Builder application"
    echo "   - Docker configuration"
    echo "   - Detailed documentation with Mermaid diagrams"
    echo "   - Sample data for testing"
    echo ""
else
    echo ""
    echo "❌ Push failed. Please check your authentication and try again."
fi