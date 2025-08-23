#!/bin/bash

# Blue Badge PWA Setup Script
# Usage: ./scripts/setup.sh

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

echo -e "${CYAN}🚀 Blue Badge PWA Setup Script${RESET}"
echo -e "${BLUE}Setting up development environment...${RESET}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${RESET}"
    exit 1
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

# Check Node.js
echo -e "${CYAN}🔍 Checking Node.js...${RESET}"
if ! command_exists "node"; then
    echo -e "${RED}❌ Node.js is not installed${RESET}"
    echo -e "${YELLOW}Please install Node.js 18.17.0 or later${RESET}"
    echo -e "${YELLOW}Visit: https://nodejs.org/${RESET}"
    exit 1
fi

NODE_VERSION=$(node --version)
echo -e "${GREEN}✅ Node.js ${NODE_VERSION} found${RESET}"

# Check npm
if ! command_exists "npm"; then
    echo -e "${RED}❌ npm is not installed${RESET}"
    exit 1
fi

NPM_VERSION=$(npm --version)
echo -e "${GREEN}✅ npm ${NPM_VERSION} found${RESET}"

# Check Git
if ! command_exists "git"; then
    echo -e "${YELLOW}⚠️  Git is not installed. Some features may not work.${RESET}"
else
    GIT_VERSION=$(git --version)
    echo -e "${GREEN}✅ ${GIT_VERSION} found${RESET}"
fi

echo ""

# Install dependencies
echo -e "${CYAN}📦 Installing dependencies...${RESET}"
run_command "npm install" "Installing npm dependencies"

# Install development dependencies
echo -e "${CYAN}🔧 Installing development dependencies...${RESET}"
run_command "npm install --save-dev" "Installing development dependencies"

# Check if build works
echo -e "${CYAN}🏗️  Testing build...${RESET}"
run_command "npm run build" "Testing build process"

# Clean up build artifacts
echo -e "${CYAN}🧹 Cleaning up...${RESET}"
run_command "rm -rf dist" "Cleaning build directory"

# Install global tools
echo -e "${CYAN}🌐 Installing global tools...${RESET}"

# Install Wrangler for Cloudflare
if ! command_exists "wrangler"; then
    echo -e "${BLUE}Installing Wrangler CLI...${RESET}"
    npm install -g wrangler
    echo -e "${GREEN}✅ Wrangler CLI installed${RESET}"
else
    echo -e "${GREEN}✅ Wrangler CLI already installed${RESET}"
fi

# Install Vercel CLI
if ! command_exists "vercel"; then
    echo -e "${BLUE}Installing Vercel CLI...${RESET}"
    npm install -g vercel
    echo -e "${GREEN}✅ Vercel CLI installed${RESET}"
else
    echo -e "${GREEN}✅ Vercel CLI already installed${RESET}"
fi

# Install Netlify CLI
if ! command_exists "netlify"; then
    echo -e "${BLUE}Installing Netlify CLI...${RESET}"
    npm install -g netlify-cli
    echo -e "${GREEN}✅ Netlify CLI installed${RESET}"
else
    echo -e "${GREEN}✅ Netlify CLI already installed${RESET}"
fi

echo ""

# Setup Git hooks (if Git is available)
if command_exists "git"; then
    echo -e "${CYAN}🔗 Setting up Git hooks...${RESET}"
    
    # Create .git/hooks directory if it doesn't exist
    mkdir -p .git/hooks
    
    # Pre-commit hook
    cat > .git/hooks/pre-commit << 'EOF'
#!/bin/bash
echo "Running pre-commit checks..."

# Run linting
npm run lint

# Run tests
npm run test

# Check build
npm run build

echo "Pre-commit checks passed!"
EOF

    # Make hook executable
    chmod +x .git/hooks/pre-commit
    echo -e "${GREEN}✅ Git hooks configured${RESET}"
fi

# Create environment files
echo -e "${CYAN}📝 Creating environment files...${RESET}"

# .env.example
cat > .env.example << 'EOF'
# Blue Badge PWA Environment Variables
# Copy this file to .env and fill in your values

# App Configuration
NODE_ENV=development
PORT=3000

# PWA Configuration
PWA_NAME=Blue Badge App
PWA_DESCRIPTION=Progressive Web App for Business Management
PWA_THEME_COLOR=#1e3c72
PWA_BACKGROUND_COLOR=#ffffff

# API Configuration
API_BASE_URL=https://api.your-domain.com
API_TIMEOUT=10000

# Cloudflare Configuration
CLOUDFLARE_ACCOUNT_ID=your_account_id
CLOUDFLARE_API_TOKEN=your_api_token

# Vercel Configuration
VERCEL_TOKEN=your_vercel_token
VERCEL_TEAM_ID=your_team_id

# Netlify Configuration
NETLIFY_TOKEN=your_netlify_token
NETLIFY_SITE_ID=your_site_id

# Monitoring Configuration
ENABLE_MONITORING=true
MONITORING_INTERVAL=5000
EOF

echo -e "${GREEN}✅ Environment files created${RESET}"

# Create development scripts
echo -e "${CYAN}📜 Creating development scripts...${RESET}"

# Quick start script
cat > scripts/quick-start.sh << 'EOF'
#!/bin/bash
echo "🚀 Starting Blue Badge PWA..."
echo "📱 Opening in browser..."
npm run dev &
sleep 3
xdg-open http://localhost:3000 || open http://localhost:3000 || start http://localhost:3000
EOF

chmod +x scripts/quick-start.sh

# Health check script
cat > scripts/health-check.sh << 'EOF'
#!/bin/bash
echo "🔍 Health Check for Blue Badge PWA..."

# Check Node.js
echo "Node.js: $(node --version)"

# Check npm
echo "npm: $(npm --version)"

# Check dependencies
echo "Dependencies: $(ls node_modules | wc -l) packages"

# Check build
if npm run build > /dev/null 2>&1; then
    echo "Build: ✅ SUCCESS"
    rm -rf dist
else
    echo "Build: ❌ FAILED"
fi

# Check linting
if npm run lint > /dev/null 2>&1; then
    echo "Linting: ✅ PASSED"
else
    echo "Linting: ❌ FAILED"
fi

echo "Health check completed!"
EOF

chmod +x scripts/health-check.sh

echo -e "${GREEN}✅ Development scripts created${RESET}"

# Create documentation
echo -e "${CYAN}📚 Creating documentation...${RESET}"

# Quick reference
cat > QUICK_REFERENCE.md << 'EOF'
# 🚀 Blue Badge PWA - Quick Reference

## 🏃‍♂️ Quick Start
```bash
# Setup environment
./scripts/setup.sh

# Start development
npm run dev

# Quick start (with browser)
./scripts/quick-start.sh

# Health check
./scripts/health-check.sh
```

## 📱 Available Commands
- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run test` - Run tests
- `npm run lint` - Check code quality
- `npm run format` - Format code

## 🚀 Deployment
```bash
# Cloudflare Pages
./scripts/deploy.sh cloudflare

# Vercel
./scripts/deploy.sh vercel

# Netlify
./scripts/deploy.sh netlify

# Docker
./scripts/deploy.sh docker
```

## 🔧 Development
- **Port**: 3000 (dev), 8080 (prod)
- **Build Output**: `dist/` directory
- **Hot Reload**: Enabled in development
- **PWA**: Service Worker + Manifest

## 📁 Project Structure
```
blue-badge-pwa/
├── js/                    # JavaScript files
├── styles/                # CSS files
├── images/                # Images and icons
├── scripts/               # Build and deployment scripts
├── .github/               # GitHub workflows
└── dist/                  # Build output (generated)
```

## 🌐 PWA Features
- ✅ Installable
- ✅ Offline support
- ✅ Service Worker
- ✅ Web App Manifest
- ✅ Responsive design
- ✅ Fast loading

## 🎯 Next Steps
1. Customize your PWA
2. Add your business logic
3. Deploy to your preferred platform
4. Test on different devices
5. Monitor performance

Happy coding! 🎉
EOF

echo -e "${GREEN}✅ Documentation created${RESET}"

# Final setup
echo -e "${CYAN}🎯 Final setup...${RESET}"

# Make scripts executable
chmod +x scripts/*.sh

# Create .env file if it doesn't exist
if [ ! -f ".env" ]; then
    echo -e "${BLUE}Creating .env file...${RESET}"
    cp .env.example .env
    echo -e "${YELLOW}⚠️  Please edit .env file with your configuration${RESET}"
fi

echo ""

# Setup summary
echo -e "${CYAN}📊 Setup Summary${RESET}"
echo -e "${BLUE}✅ Node.js and npm configured${RESET}"
echo -e "${BLUE}✅ Dependencies installed${RESET}"
echo -e "${BLUE}✅ Build process tested${RESET}"
echo -e "${BLUE}✅ Global tools installed${RESET}"
echo -e "${BLUE}✅ Git hooks configured${RESET}"
echo -e "${BLUE}✅ Environment files created${RESET}"
echo -e "${BLUE}✅ Development scripts created${RESET}"
echo -e "${BLUE}✅ Documentation created${RESET}"

echo ""
echo -e "${GREEN}🎉 Setup completed successfully!${RESET}"
echo ""
echo -e "${CYAN}🚀 Next steps:${RESET}"
echo -e "${BLUE}1. Edit .env file with your configuration${RESET}"
echo -e "${BLUE}2. Start development: npm run dev${RESET}"
echo -e "${BLUE}3. Or use quick start: ./scripts/quick-start.sh${RESET}"
echo -e "${BLUE}4. Check health: ./scripts/health-check.sh${RESET}"
echo ""
echo -e "${GREEN}Happy coding! 🎉${RESET}"