#!/bin/bash

# Blue Badge PWA Quick Start Script
# Usage: ./scripts/quick-start.sh

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
RESET='\033[0m'

echo -e "${CYAN}🚀 Blue Badge PWA - Quick Start${RESET}"
echo -e "${BLUE}Starting development server and opening browser...${RESET}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${RESET}"
    exit 1
fi

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}⚠️ Dependencies not installed. Installing now...${RESET}"
    npm install
    echo ""
fi

# Function to open browser
open_browser() {
    local url="$1"
    
    # Try different commands for different operating systems
    if command -v xdg-open >/dev/null 2>&1; then
        # Linux
        xdg-open "$url" >/dev/null 2>&1 &
    elif command -v open >/dev/null 2>&1; then
        # macOS
        open "$url" >/dev/null 2>&1 &
    elif command -v start >/dev/null 2>&1; then
        # Windows
        start "$url" >/dev/null 2>&1 &
    else
        echo -e "${YELLOW}⚠️ Could not automatically open browser. Please open: ${url}${RESET}"
        return 1
    fi
    
    return 0
}

# Start development server in background
echo -e "${BLUE}🚀 Starting development server...${RESET}"
npm run dev &
DEV_PID=$!

# Wait a bit for server to start
echo -e "${BLUE}⏳ Waiting for server to start...${RESET}"
sleep 5

# Check if server is running
if ! curl -s http://localhost:3000 >/dev/null 2>&1; then
    echo -e "${YELLOW}⚠️ Server not ready yet, waiting a bit more...${RESET}"
    sleep 5
fi

# Try to open browser
echo -e "${BLUE}🌐 Opening browser...${RESET}"
if open_browser "http://localhost:3000"; then
    echo -e "${GREEN}✅ Browser opened successfully${RESET}"
else
    echo -e "${YELLOW}⚠️ Please manually open: http://localhost:3000${RESET}"
fi

echo ""
echo -e "${GREEN}🎉 Quick start completed!${RESET}"
echo -e "${BLUE}Your PWA is running at: http://localhost:3000${RESET}"
echo ""
echo -e "${CYAN}📱 PWA Features:${RESET}"
echo -e "  ✅ Installable on desktop/mobile"
echo -e "  ✅ Works offline"
echo -e "  ✅ Responsive design"
echo -e "  ✅ Fast loading"
echo ""
echo -e "${CYAN}🔧 Available Commands:${RESET}"
echo -e "  ${GREEN}npm run dev${RESET} - Start development server"
echo -e "  ${GREEN}npm run build${RESET} - Build for production"
echo -e "  ${GREEN}npm run start${RESET} - Start production server"
echo -e "  ${GREEN}./scripts/health-check.sh${RESET} - Check project health"
echo ""
echo -e "${CYAN}🚀 Deployment:${RESET}"
echo -e "  ${GREEN}./scripts/deploy.sh cloudflare${RESET} - Deploy to Cloudflare Pages"
echo -e "  ${GREEN}./scripts/deploy.sh vercel${RESET} - Deploy to Vercel"
echo -e "  ${GREEN}./scripts/deploy.sh netlify${RESET} - Deploy to Netlify"
echo ""
echo -e "${GREEN}Happy coding! 🎊${RESET}"

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Stopping development server...${RESET}"
    if kill -0 $DEV_PID 2>/dev/null; then
        kill $DEV_PID
        echo -e "${GREEN}✅ Development server stopped${RESET}"
    fi
    exit 0
}

# Set trap to cleanup on script exit
trap cleanup EXIT INT TERM

# Keep script running
echo -e "${BLUE}🔄 Development server is running. Press Ctrl+C to stop.${RESET}"
echo ""

# Wait for user to stop
wait $DEV_PID