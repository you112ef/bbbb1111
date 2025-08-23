#!/bin/bash

# Blue Badge PWA Health Check Script
# Usage: ./scripts/health-check.sh

set -e

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[0;33m'
BLUE='\033[0;34m'
CYAN='\033[0;36m'
RESET='\033[0m'

echo -e "${CYAN}🔍 Blue Badge PWA - Health Check${RESET}"
echo -e "${BLUE}Checking project health and dependencies...${RESET}"
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo -e "${RED}❌ Error: package.json not found. Please run this script from the project root.${RESET}"
    exit 1
fi

# Function to check command
check_command() {
    local cmd="$1"
    local name="$2"
    
    if command -v "$cmd" >/dev/null 2>&1; then
        local version=$($cmd --version 2>/dev/null || echo "Unknown version")
        echo -e "${GREEN}✅ $name: $version${RESET}"
        return 0
    else
        echo -e "${RED}❌ $name: Not installed${RESET}"
        return 1
    fi
}

# Function to check file
check_file() {
    local file="$1"
    local name="$2"
    
    if [ -f "$file" ]; then
        echo -e "${GREEN}✅ $name: Found${RESET}"
        return 0
    else
        echo -e "${RED}❌ $name: Not found${RESET}"
        return 1
    fi
}

# Function to check directory
check_directory() {
    local dir="$1"
    local name="$2"
    
    if [ -d "$dir" ]; then
        echo -e "${GREEN}✅ $name: Found${RESET}"
        return 0
    else
        echo -e "${RED}❌ $name: Not found${RESET}"
        return 1
    fi
}

# Function to run test
run_test() {
    local test_name="$1"
    local test_cmd="$2"
    
    echo -e "${BLUE}🧪 Running: $test_name${RESET}"
    if eval "$test_cmd" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ $test_name: PASSED${RESET}"
        return 0
    else
        echo -e "${RED}❌ $test_name: FAILED${RESET}"
        return 1
    fi
}

# Initialize counters
TOTAL_CHECKS=0
PASSED_CHECKS=0
FAILED_CHECKS=0

# System checks
echo -e "${CYAN}💻 System Information${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_command "node" "Node.js"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_command "npm" "npm"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_command "git" "Git"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    echo -e "${YELLOW}⚠️ Git: Not installed (optional)${RESET}"
fi

echo ""

# Project structure checks
echo -e "${CYAN}📁 Project Structure${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "package.json" "package.json"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "index.html" "index.html"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "manifest.json" "manifest.json"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "sw.js" "Service Worker"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_directory "js" "JavaScript files"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_directory "styles" "CSS files"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_directory "images" "Images"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_directory "scripts" "Scripts"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

echo ""

# Dependencies checks
echo -e "${CYAN}📦 Dependencies${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_directory "node_modules" "node_modules"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    DEPENDENCY_COUNT=$(ls node_modules | wc -l)
    echo -e "${BLUE}  📊 Package count: $DEPENDENCY_COUNT${RESET}"
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
    echo -e "${YELLOW}⚠️ Installing dependencies...${RESET}"
    npm install
    if [ -d "node_modules" ]; then
        PASSED_CHECKS=$((PASSED_CHECKS + 1))
        FAILED_CHECKS=$((FAILED_CHECKS - 1))
        echo -e "${GREEN}✅ Dependencies installed successfully${RESET}"
    fi
fi

echo ""

# Build checks
echo -e "${CYAN}🏗️ Build Process${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if run_test "Build Test" "npm run build"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    if [ -d "dist" ]; then
        BUILD_SIZE=$(du -sh dist | cut -f1)
        echo -e "${BLUE}  📊 Build size: $BUILD_SIZE${RESET}"
    fi
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

# Clean up build artifacts
if [ -d "dist" ]; then
    echo -e "${BLUE}🧹 Cleaning build artifacts...${RESET}"
    rm -rf dist
fi

echo ""

# Code quality checks
echo -e "${CYAN}🔍 Code Quality${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if run_test "Linting Test" "npm run lint"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if run_test "Format Test" "npm run format"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

echo ""

# PWA specific checks
echo -e "${CYAN}📱 PWA Validation${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "manifest.json" "Web App Manifest"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    # Basic manifest validation
    if node -e "try { JSON.parse(require('fs').readFileSync('manifest.json')); console.log('Valid JSON'); } catch(e) { process.exit(1); }" >/dev/null 2>&1; then
        echo -e "${GREEN}✅ Manifest: Valid JSON${RESET}"
    else
        echo -e "${RED}❌ Manifest: Invalid JSON${RESET}"
        FAILED_CHECKS=$((FAILED_CHECKS + 1))
    fi
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "sw.js" "Service Worker"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    # Basic service worker validation
    if grep -q "serviceWorker" sw.js || grep -q "ServiceWorker" sw.js; then
        echo -e "${GREEN}✅ Service Worker: Contains service worker code${RESET}"
    else
        echo -e "${YELLOW}⚠️ Service Worker: May not contain service worker code${RESET}"
    fi
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

echo ""

# Security checks
echo -e "${CYAN}🛡️ Security${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if run_test "Security Audit" "npm audit --audit-level=moderate"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
else
    echo -e "${YELLOW}⚠️ Security: Some vulnerabilities found (check with 'npm audit')${RESET}"
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

echo ""

# Performance checks
echo -e "${CYAN}⚡ Performance${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "webpack.config.js" "Webpack config"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    echo -e "${GREEN}✅ Webpack: Configured for optimization${RESET}"
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file ".babelrc" "Babel config"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    echo -e "${GREEN}✅ Babel: Configured for transpilation${RESET}"
else
    FAILED_CHECKS=$((FAILED_CHECKS + 1))
fi

echo ""

# Deployment checks
echo -e "${CYAN}🚀 Deployment${RESET}"
TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "wrangler.toml" "Cloudflare Pages"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    echo -e "${GREEN}✅ Cloudflare Pages: Configured${RESET}"
else
    echo -e "${YELLOW}⚠️ Cloudflare Pages: Not configured${RESET}"
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "vercel.json" "Vercel"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    echo -e "${GREEN}✅ Vercel: Configured${RESET}"
else
    echo -e "${YELLOW}⚠️ Vercel: Not configured${RESET}"
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "netlify.toml" "Netlify"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    echo -e "${GREEN}✅ Netlify: Configured${RESET}"
else
    echo -e "${YELLOW}⚠️ Netlify: Not configured${RESET}"
fi

TOTAL_CHECKS=$((TOTAL_CHECKS + 1))
if check_file "docker-compose.yml" "Docker"; then
    PASSED_CHECKS=$((PASSED_CHECKS + 1))
    echo -e "${GREEN}✅ Docker: Configured${RESET}"
else
    echo -e "${YELLOW}⚠️ Docker: Not configured${RESET}"
fi

echo ""

# Summary
echo -e "${CYAN}📊 Health Check Summary${RESET}"
echo -e "${BLUE}Total Checks:${RESET} $TOTAL_CHECKS"
echo -e "${GREEN}Passed:${RESET} $PASSED_CHECKS"
echo -e "${RED}Failed:${RESET} $FAILED_CHECKS"

# Calculate percentage
if [ $TOTAL_CHECKS -gt 0 ]; then
    PERCENTAGE=$((PASSED_CHECKS * 100 / TOTAL_CHECKS))
    echo -e "${BLUE}Success Rate:${RESET} $PERCENTAGE%"
fi

echo ""

# Recommendations
if [ $FAILED_CHECKS -eq 0 ]; then
    echo -e "${GREEN}🎉 All checks passed! Your project is healthy.${RESET}"
    echo ""
    echo -e "${CYAN}🚀 Next steps:${RESET}"
    echo -e "  ${GREEN}npm run dev${RESET} - Start development"
    echo -e "  ${GREEN}npm run build${RESET} - Build for production"
    echo -e "  ${GREEN}./scripts/deploy.sh cloudflare${RESET} - Deploy to Cloudflare"
else
    echo -e "${YELLOW}⚠️ Some checks failed. Please review the issues above.${RESET}"
    echo ""
    echo -e "${CYAN}🔧 Common fixes:${RESET}"
    echo -e "  ${BLUE}npm install${RESET} - Install dependencies"
    echo -e "  ${BLUE}npm audit fix${RESET} - Fix security issues"
    echo -e "  ${BLUE}npm run lint:fix${RESET} - Fix linting issues"
    echo -e "  ${BLUE}./scripts/setup.sh${RESET} - Run complete setup"
fi

echo ""
echo -e "${GREEN}Health check completed! 🎊${RESET}"

# Exit with appropriate code
if [ $FAILED_CHECKS -eq 0 ]; then
    exit 0
else
    exit 1
fi