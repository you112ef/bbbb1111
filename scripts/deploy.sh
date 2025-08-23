#!/bin/bash

# Blue Badge PWA Deployment Script
# Usage: ./scripts/deploy.sh [platform]

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
PURPLE='\033[0;35m'
CYAN='\033[0;36m'
WHITE='\033[0;37m'
RESET='\033[0m'

# Default platform
PLATFORM=${1:-"cloudflare"}

# Project information
PROJECT_NAME="blue-badge-pwa"
VERSION=$(node -p "require('./package.json').version")

echo -e "${CYAN}🚀 Blue Badge PWA Deployment Script${RESET}"
echo -e "${BLUE}Project: ${PROJECT_NAME}${RESET}"
echo -e "${BLUE}Version: ${VERSION}${RESET}"
echo -e "${BLUE}Platform: ${PLATFORM}${RESET}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${RESET}"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node --version)
REQUIRED_VERSION="v18.17.0"
if [ "$NODE_VERSION" != "$REQUIRED_VERSION" ]; then
    echo -e "${YELLOW}⚠️  Warning: Node.js version mismatch. Required: ${REQUIRED_VERSION}, Current: ${NODE_VERSION}${RESET}"
    echo -e "${YELLOW}   Continuing anyway, but issues may occur...${RESET}"
    echo ""
fi

# Function to run commands with error handling
run_command() {
    local cmd="$1"
    local description="$2"
    
    echo -e "${BLUE}${description}...${RESET}"
    if eval "$cmd"; then
        echo -e "${GREEN}✅ ${description} completed successfully${RESET}"
    else
        echo -e "${RED}❌ ${description} failed${RESET}"
        exit 1
    fi
    echo ""
}

# Function to check if command exists
command_exists() {
    command -v "$1" >/dev/null 2>&1
}

# Pre-deployment checks
echo -e "${CYAN}🔍 Pre-deployment checks...${RESET}"

# Check dependencies
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${RESET}"
    run_command "npm install" "Installing dependencies"
else
    echo -e "${GREEN}✅ Dependencies already installed${RESET}"
fi

# Check build tools
if ! command_exists "npm"; then
    echo -e "${RED}❌ npm is not installed${RESET}"
    exit 1
fi

echo -e "${GREEN}✅ Pre-deployment checks passed${RESET}"
echo ""

# Build the project
echo -e "${CYAN}🏗️  Building project...${RESET}"
run_command "npm run build" "Building project"

# Check if build was successful
if [ ! -d "dist" ]; then
    echo -e "${RED}❌ Build failed: dist directory not found${RESET}"
    exit 1
fi

echo -e "${GREEN}✅ Build completed successfully${RESET}"
echo ""

# Platform-specific deployment
case $PLATFORM in
    "cloudflare")
        deploy_cloudflare
        ;;
    "vercel")
        deploy_vercel
        ;;
    "netlify")
        deploy_netlify
        ;;
    "docker")
        deploy_docker
        ;;
    *)
        echo -e "${RED}❌ Unknown platform: ${PLATFORM}${RESET}"
        echo -e "${YELLOW}Supported platforms: cloudflare, vercel, netlify, docker${RESET}"
        exit 1
        ;;
esac

echo -e "${GREEN}🎉 Deployment completed successfully!${RESET}"
echo -e "${CYAN}Your PWA is now live! 🚀${RESET}"

# Cloudflare deployment function
deploy_cloudflare() {
    echo -e "${CYAN}🌐 Deploying to Cloudflare Pages...${RESET}"
    
    if ! command_exists "wrangler"; then
        echo -e "${YELLOW}Installing Wrangler CLI...${RESET}"
        npm install -g wrangler
    fi
    
    # Check if wrangler.toml exists
    if [ ! -f "wrangler.toml" ]; then
        echo -e "${RED}❌ wrangler.toml not found${RESET}"
        exit 1
    fi
    
    # Deploy to Cloudflare Pages
    run_command "wrangler pages deploy dist --project-name=${PROJECT_NAME}" "Deploying to Cloudflare Pages"
    
    echo -e "${GREEN}✅ Cloudflare Pages deployment completed${RESET}"
}

# Vercel deployment function
deploy_vercel() {
    echo -e "${CYAN}🚀 Deploying to Vercel...${RESET}"
    
    if ! command_exists "vercel"; then
        echo -e "${YELLOW}Installing Vercel CLI...${RESET}"
        npm install -g vercel
    fi
    
    # Check if vercel.json exists
    if [ ! -f "vercel.json" ]; then
        echo -e "${RED}❌ vercel.json not found${RESET}"
        exit 1
    fi
    
    # Deploy to Vercel
    run_command "vercel --prod" "Deploying to Vercel"
    
    echo -e "${GREEN}✅ Vercel deployment completed${RESET}"
}

# Netlify deployment function
deploy_netlify() {
    echo -e "${CYAN}🌍 Deploying to Netlify...${RESET}"
    
    if ! command_exists "netlify"; then
        echo -e "${YELLOW}Installing Netlify CLI...${RESET}"
        npm install -g netlify-cli
    fi
    
    # Check if netlify.toml exists
    if [ ! -f "netlify.toml" ]; then
        echo -e "${RED}❌ netlify.toml not found${RESET}"
        exit 1
    fi
    
    # Deploy to Netlify
    run_command "netlify deploy --prod --dir=dist" "Deploying to Netlify"
    
    echo -e "${GREEN}✅ Netlify deployment completed${RESET}"
}

# Docker deployment function
deploy_docker() {
    echo -e "${CYAN}🐳 Deploying with Docker...${RESET}"
    
    if ! command_exists "docker"; then
        echo -e "${RED}❌ Docker is not installed${RESET}"
        exit 1
    fi
    
    if ! command_exists "docker-compose"; then
        echo -e "${RED}❌ Docker Compose is not installed${RESET}"
        exit 1
    fi
    
    # Build and start Docker containers
    run_command "docker-compose -f docker-compose.yml up -d prod" "Starting Docker containers"
    
    echo -e "${GREEN}✅ Docker deployment completed${RESET}"
    echo -e "${YELLOW}Your PWA is running at: http://localhost:8080${RESET}"
}

# Post-deployment tasks
echo ""
echo -e "${CYAN}🔧 Post-deployment tasks...${RESET}"

# Generate deployment report
echo -e "${BLUE}Generating deployment report...${RESET}"
cat > "deployment-report.txt" << EOF
Blue Badge PWA Deployment Report
================================

Project: ${PROJECT_NAME}
Version: ${VERSION}
Platform: ${PLATFORM}
Deployment Date: $(date)
Deployment Time: $(date +%T)

Build Information:
- Node.js Version: ${NODE_VERSION}
- Build Directory: dist/
- Build Size: $(du -sh dist/ | cut -f1)

Deployment Status: ✅ SUCCESS

Next Steps:
1. Test your PWA on the deployed URL
2. Verify PWA installation works
3. Check offline functionality
4. Test all features
5. Monitor performance

EOF

echo -e "${GREEN}✅ Deployment report generated${RESET}"

# Show deployment summary
echo ""
echo -e "${CYAN}📊 Deployment Summary${RESET}"
echo -e "${BLUE}Project: ${PROJECT_NAME}${RESET}"
echo -e "${BLUE}Version: ${VERSION}${RESET}"
echo -e "${BLUE}Platform: ${PLATFORM}${RESET}"
echo -e "${BLUE}Status: ✅ SUCCESS${RESET}"
echo -e "${BLUE}Report: deployment-report.txt${RESET}"

echo ""
echo -e "${GREEN}🎉 All done! Your PWA is ready to use! 🎉${RESET}"