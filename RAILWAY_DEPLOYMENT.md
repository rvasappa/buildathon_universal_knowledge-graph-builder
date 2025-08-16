# Railway Deployment Guide

## Prerequisites

1. Railway account: https://railway.app
2. MongoDB Atlas account (or other MongoDB hosting)
3. Neo4j Aura account (or other Neo4j hosting)
4. Anthropic API key

## Environment Variables

Set these in Railway dashboard (Settings → Variables):

```env
# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
NEO4J_URI=neo4j+s://xxxxx.databases.neo4j.io
NEO4J_USER=neo4j
NEO4J_PASSWORD=your-neo4j-password

# API Keys
ANTHROPIC_API_KEY=sk-ant-xxxxx

# Server Configuration
PORT=5000
NODE_ENV=production
```

## Deployment Steps

### Method 1: GitHub Integration (Recommended)

1. Push code to GitHub repository
2. In Railway dashboard:
   - Create new project
   - Choose "Deploy from GitHub repo"
   - Select your repository
   - Railway will auto-detect configuration

### Method 2: Railway CLI

1. Install Railway CLI:
```bash
npm install -g @railway/cli
```

2. Login to Railway:
```bash
railway login
```

3. Initialize project:
```bash
railway init
```

4. Deploy:
```bash
railway up
```

### Method 3: Direct Deploy

1. Use the provided deploy script:
```bash
./deploy-railway.sh
```

## Post-Deployment Configuration

1. **Neo4j Setup**:
   - Use Neo4j Aura for production
   - Create free instance at https://neo4j.com/cloud/aura/
   - Update NEO4J_URI with connection string

2. **MongoDB Setup**:
   - Use MongoDB Atlas for production
   - Create cluster at https://cloud.mongodb.com
   - Update MONGODB_URI with connection string

3. **Domain Configuration**:
   - Railway provides subdomain: yourapp.railway.app
   - Configure custom domain in Settings → Domains

## Monitoring

- View logs: Railway dashboard → Deployments → Logs
- Monitor metrics: Railway dashboard → Metrics
- Set up alerts for errors

## Troubleshooting

1. **Build Failures**:
   - Check railway.json configuration
   - Verify all dependencies in package.json

2. **Runtime Errors**:
   - Check environment variables are set
   - Verify database connections
   - Review deployment logs

3. **Performance Issues**:
   - Scale replicas in railway.json
   - Optimize database queries
   - Enable caching if needed

## Cost Optimization

- Railway free tier: $5/month credit
- Neo4j Aura free tier: 1 database
- MongoDB Atlas free tier: 512MB storage
- Monitor usage in Railway dashboard