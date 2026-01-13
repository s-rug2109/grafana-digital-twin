#!/bin/bash

# AWS Grafana Digital Twin Platform Deployment Script

echo "🚀 Starting AWS Grafana Digital Twin Platform deployment..."

# Phase 1: Install dependencies
echo "📦 Installing dependencies..."
npm install

# Phase 2: Build Lambda function
echo "🔧 Building Lambda function..."
cd lambda && npm install && cd ..

# Phase 3: Deploy AWS infrastructure
echo "☁️ Deploying AWS infrastructure..."
npm run bootstrap
npm run deploy

# Phase 4: Build Grafana plugin
echo "🎨 Building Grafana plugin..."
cd grafana-plugin && npm install && npm run build && cd ..

echo "✅ Deployment completed!"
echo ""
echo "Next steps:"
echo "1. Set up Amazon Managed Grafana workspace"
echo "2. Install the TwinMaker panel plugin"
echo "3. Configure data sources (Timestream, TwinMaker)"
echo "4. Create dashboards with 3D panels"
echo ""
echo "📚 Check README.md for detailed setup instructions"