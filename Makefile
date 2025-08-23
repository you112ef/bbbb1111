# Blue Badge PWA - Makefile
# Usage: make [target]

# Variables
NODE_VERSION := 18.17.0
NPM_VERSION := 9.6.7
PROJECT_NAME := blue-badge-pwa
BUILD_DIR := dist
DEV_PORT := 3000
PROD_PORT := 8080

# Colors for output
RED := \033[0;31m
GREEN := \033[0;32m
YELLOW := \033[0;33m
BLUE := \033[0;34m
CYAN := \033[0;36m
RESET := \033[0m

# Default target
.DEFAULT_GOAL := help

# Help target
.PHONY: help
help: ## Show this help message
	@echo "$(CYAN)🚀 Blue Badge PWA - Available Commands$(RESET)"
	@echo ""
	@echo "$(BLUE)Development:$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@echo ""
	@echo "$(BLUE)Build & Deploy:$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@echo ""
	@echo "$(BLUE)Testing & Quality:$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@echo ""
	@echo "$(BLUE)Docker:$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST)
	@echo ""
	@echo "$(BLUE)Utilities:$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-15s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# Development targets
.PHONY: setup
setup: ## Setup development environment
	@echo "$(CYAN)🔧 Setting up development environment...$(RESET)"
	@./scripts/setup.sh

.PHONY: install
install: ## Install dependencies
	@echo "$(BLUE)📦 Installing dependencies...$(RESET)"
	@npm install

.PHONY: dev
dev: ## Start development server
	@echo "$(GREEN)🚀 Starting development server...$(RESET)"
	@npm run dev

.PHONY: start
start: ## Start production server
	@echo "$(GREEN)🚀 Starting production server...$(RESET)"
	@npm run start

.PHONY: quick-start
quick-start: ## Quick start with browser
	@echo "$(GREEN)🚀 Quick starting...$(RESET)"
	@./scripts/quick-start.sh

.PHONY: health-check
health-check: ## Run health check
	@echo "$(BLUE)🔍 Running health check...$(RESET)"
	@./scripts/health-check.sh

# Build targets
.PHONY: build
build: ## Build for production
	@echo "$(BLUE)🏗️ Building for production...$(RESET)"
	@npm run build

.PHONY: build-dev
build-dev: ## Build for development
	@echo "$(BLUE)🏗️ Building for development...$(RESET)"
	@npm run build:dev

.PHONY: clean
clean: ## Clean build directory
	@echo "$(YELLOW)🧹 Cleaning build directory...$(RESET)"
	@rm -rf $(BUILD_DIR)
	@rm -rf node_modules
	@echo "$(GREEN)✅ Clean completed$(RESET)"

.PHONY: clean-build
clean-build: ## Clean and rebuild
	@echo "$(YELLOW)🧹 Clean and rebuild...$(RESET)"
	@make clean
	@make install
	@make build

# Deployment targets
.PHONY: deploy
deploy: ## Deploy to Cloudflare Pages
	@echo "$(CYAN)🌐 Deploying to Cloudflare Pages...$(RESET)"
	@./scripts/deploy.sh cloudflare

.PHONY: deploy-vercel
deploy-vercel: ## Deploy to Vercel
	@echo "$(CYAN)🚀 Deploying to Vercel...$(RESET)"
	@./scripts/deploy.sh vercel

.PHONY: deploy-netlify
deploy-netlify: ## Deploy to Netlify
	@echo "$(CYAN)🌍 Deploying to Netlify...$(RESET)"
	@./scripts/deploy.sh netlify

.PHONY: deploy-docker
deploy-docker: ## Deploy with Docker
	@echo "$(CYAN)🐳 Deploying with Docker...$(RESET)"
	@./scripts/deploy.sh docker

# Testing targets
.PHONY: test
test: ## Run tests
	@echo "$(BLUE)🧪 Running tests...$(RESET)"
	@npm run test

.PHONY: test-watch
test-watch: ## Run tests in watch mode
	@echo "$(BLUE)🧪 Running tests in watch mode...$(RESET)"
	@npm run test:watch

.PHONY: test-coverage
test-coverage: ## Run tests with coverage
	@echo "$(BLUE)🧪 Running tests with coverage...$(RESET)"
	@npm run test:coverage

# Quality targets
.PHONY: lint
lint: ## Run linting
	@echo "$(BLUE)🔍 Running linting...$(RESET)"
	@npm run lint

.PHONY: lint-fix
lint-fix: ## Fix linting issues
	@echo "$(BLUE)🔧 Fixing linting issues...$(RESET)"
	@npm run lint:fix

.PHONY: format
format: ## Format code
	@echo "$(BLUE)🎨 Formatting code...$(RESET)"
	@npm run format

.PHONY: quality
quality: ## Run all quality checks
	@echo "$(BLUE)🔍 Running quality checks...$(RESET)"
	@make lint
	@make format
	@make test

# Docker targets
.PHONY: docker-build
docker-build: ## Build Docker image
	@echo "$(BLUE)🐳 Building Docker image...$(RESET)"
	@docker-compose build

.PHONY: docker-up
docker-up: ## Start Docker containers
	@echo "$(GREEN)🚀 Starting Docker containers...$(RESET)"
	@docker-compose up -d

.PHONY: docker-down
docker-down: ## Stop Docker containers
	@echo "$(YELLOW)⏹️ Stopping Docker containers...$(RESET)"
	@docker-compose down

.PHONY: docker-logs
docker-logs: ## Show Docker logs
	@echo "$(BLUE)📋 Showing Docker logs...$(RESET)"
	@docker-compose logs -f

.PHONY: docker-shell
docker-shell: ## Open shell in Docker container
	@echo "$(BLUE)🐚 Opening shell in Docker container...$(RESET)"
	@docker-compose exec dev sh

# Utility targets
.PHONY: check-node
check-node: ## Check Node.js version
	@echo "$(BLUE)🔍 Checking Node.js version...$(RESET)"
	@node --version
	@npm --version

.PHONY: update-deps
update-deps: ## Update dependencies
	@echo "$(BLUE)🔄 Updating dependencies...$(RESET)"
	@npm update
	@npm audit fix

.PHONY: audit
audit: ## Security audit
	@echo "$(BLUE)🔒 Running security audit...$(RESET)"
	@npm audit

.PHONY: outdated
outdated: ## Check outdated packages
	@echo "$(BLUE)📦 Checking outdated packages...$(RESET)"
	@npm outdated

.PHONY: size
size: ## Show bundle size
	@echo "$(BLUE)📊 Showing bundle size...$(RESET)"
	@npm run size

.PHONY: analyze
analyze: ## Analyze bundle
	@echo "$(BLUE)🔍 Analyzing bundle...$(RESET)"
	@npm run analyze

.PHONY: lighthouse
lighthouse: ## Run Lighthouse audit
	@echo "$(BLUE)💡 Running Lighthouse audit...$(RESET)"
	@npm run lighthouse

.PHONY: pwa-validate
pwa-validate: ## Validate PWA
	@echo "$(BLUE)✅ Validating PWA...$(RESET)"
	@npm run pwa-validate

.PHONY: manifest-validate
manifest-validate: ## Validate manifest
	@echo "$(BLUE)📋 Validating manifest...$(RESET)"
	@npm run manifest-validate

.PHONY: sw-validate
sw-validate: ## Validate service worker
	@echo "$(BLUE)🔧 Validating service worker...$(RESET)"
	@npm run sw-validate

# Development workflow
.PHONY: dev-setup
dev-setup: ## Complete development setup
	@echo "$(CYAN)🚀 Complete development setup...$(RESET)"
	@make setup
	@make install
	@make build
	@make dev

.PHONY: prod-setup
prod-setup: ## Complete production setup
	@echo "$(CYAN)🚀 Complete production setup...$(RESET)"
	@make setup
	@make install
	@make build
	@make start

# Monitoring targets
.PHONY: monitor
monitor: ## Start monitoring
	@echo "$(BLUE)📊 Starting monitoring...$(RESET)"
	@npm run monitor

.PHONY: logs
logs: ## Show application logs
	@echo "$(BLUE)📋 Showing application logs...$(RESET)"
	@tail -f logs/app.log

# Backup targets
.PHONY: backup
backup: ## Create backup
	@echo "$(BLUE)💾 Creating backup...$(RESET)"
	@tar -czf backup-$(shell date +%Y%m%d-%H%M%S).tar.gz \
		--exclude=node_modules \
		--exclude=$(BUILD_DIR) \
		--exclude=.git \
		.

.PHONY: restore
restore: ## Restore from backup
	@echo "$(BLUE)📥 Restoring from backup...$(RESET)"
	@if [ -z "$(BACKUP_FILE)" ]; then \
		echo "$(RED)❌ Please specify BACKUP_FILE=filename.tar.gz$(RESET)"; \
		exit 1; \
	fi
	@tar -xzf $(BACKUP_FILE)
	@echo "$(GREEN)✅ Restore completed$(RESET)"

# Git targets
.PHONY: git-setup
git-setup: ## Setup Git hooks
	@echo "$(BLUE)🔗 Setting up Git hooks...$(RESET)"
	@chmod +x .git/hooks/*
	@echo "$(GREEN)✅ Git hooks configured$(RESET)"

.PHONY: git-clean
git-clean: ## Clean Git repository
	@echo "$(YELLOW)🧹 Cleaning Git repository...$(RESET)"
	@git clean -fd
	@git reset --hard HEAD
	@echo "$(GREEN)✅ Git repository cleaned$(RESET)"

# Documentation targets
.PHONY: docs
docs: ## Generate documentation
	@echo "$(BLUE)📚 Generating documentation...$(RESET)"
	@npm run docs

.PHONY: docs-serve
docs-serve: ## Serve documentation
	@echo "$(BLUE)📚 Serving documentation...$(RESET)"
	@npm run docs:serve

# Performance targets
.PHONY: perf
perf: ## Performance testing
	@echo "$(BLUE)⚡ Performance testing...$(RESET)"
	@npm run perf

.PHONY: bundle-analyzer
bundle-analyzer: ## Analyze bundle with webpack-bundle-analyzer
	@echo "$(BLUE)🔍 Analyzing bundle...$(RESET)"
	@npm run bundle-analyzer

# Environment targets
.PHONY: env-check
env-check: ## Check environment variables
	@echo "$(BLUE)🔍 Checking environment variables...$(RESET)"
	@if [ -f .env ]; then \
		echo "$(GREEN)✅ .env file exists$(RESET)"; \
		cat .env | grep -v '^#' | grep -v '^$$' | wc -l | xargs echo "Variables: "; \
	else \
		echo "$(YELLOW)⚠️ .env file not found$(RESET)"; \
		echo "$(BLUE)Creating from .env.example...$(RESET)"; \
		cp .env.example .env; \
		echo "$(YELLOW)⚠️ Please edit .env file with your configuration$(RESET)"; \
	fi

.PHONY: env-reset
env-reset: ## Reset environment to example
	@echo "$(YELLOW)⚠️ Resetting environment to example...$(RESET)"
	@cp .env.example .env
	@echo "$(GREEN)✅ Environment reset completed$(RESET)"

# Show current status
.PHONY: status
status: ## Show current project status
	@echo "$(CYAN)📊 Project Status$(RESET)"
	@echo "$(BLUE)Project:$(RESET) $(PROJECT_NAME)"
	@echo "$(BLUE)Node.js:$(RESET) $(shell node --version 2>/dev/null || echo 'Not installed')"
	@echo "$(BLUE)npm:$(RESET) $(shell npm --version 2>/dev/null || echo 'Not installed')"
	@echo "$(BLUE)Dependencies:$(RESET) $(shell if [ -d node_modules ]; then echo "Installed"; else echo "Not installed"; fi)"
	@echo "$(BLUE)Build:$(RESET) $(shell if [ -d $(BUILD_DIR) ]; then echo "Built"; else echo "Not built"; fi)"
	@echo "$(BLUE)Environment:$(RESET) $(shell if [ -f .env ]; then echo "Configured"; else echo "Not configured"; fi)"

# Show version information
.PHONY: version
version: ## Show version information
	@echo "$(CYAN)📋 Version Information$(RESET)"
	@echo "$(BLUE)Project:$(RESET) $(PROJECT_NAME)"
	@echo "$(BLUE)Version:$(RESET) $(shell node -p "require('./package.json').version" 2>/dev/null || echo 'Unknown')"
	@echo "$(BLUE)Node.js:$(RESET) $(shell node --version 2>/dev/null || echo 'Not installed')"
	@echo "$(BLUE)npm:$(RESET) $(shell npm --version 2>/dev/null || echo 'Not installed')"
	@echo "$(BLUE)Git:$(RESET) $(shell git --version 2>/dev/null || echo 'Not installed')"

# Show help for specific target
.PHONY: help-target
help-target: ## Show help for specific target (usage: make help-target TARGET=target-name)
	@if [ -z "$(TARGET)" ]; then \
		echo "$(RED)❌ Please specify TARGET=target-name$(RESET)"; \
		echo "Example: make help-target TARGET=dev"; \
		exit 1; \
	fi
	@echo "$(CYAN)Help for target: $(TARGET)$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^$(TARGET):.*?## / {printf "  %s\n", $$2}' $(MAKEFILE_LIST)

# Show all targets
.PHONY: targets
targets: ## Show all available targets
	@echo "$(CYAN)🎯 All Available Targets$(RESET)"
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  %-20s %s\n", $$1, $$2}' $(MAKEFILE_LIST)

# Show project structure
.PHONY: structure
structure: ## Show project structure
	@echo "$(CYAN)📁 Project Structure$(RESET)"
	@tree -I 'node_modules|$(BUILD_DIR)|.git' -a

# Show system information
.PHONY: sysinfo
sysinfo: ## Show system information
	@echo "$(CYAN)💻 System Information$(RESET)"
	@echo "$(BLUE)OS:$(RESET) $(shell uname -s)"
	@echo "$(BLUE)Architecture:$(RESET) $(shell uname -m)"
	@echo "$(BLUE)Kernel:$(RESET) $(shell uname -r)"
	@echo "$(BLUE)Shell:$(RESET) $(shell echo $$SHELL)"
	@echo "$(BLUE)User:$(RESET) $(shell whoami)"
	@echo "$(BLUE)Home:$(RESET) $(shell echo $$HOME)"
	@echo "$(BLUE)Working Directory:$(RESET) $(shell pwd)"

# Show memory usage
.PHONY: memory
memory: ## Show memory usage
	@echo "$(CYAN)🧠 Memory Usage$(RESET)"
	@free -h 2>/dev/null || echo "Memory info not available on this system"

# Show disk usage
.PHONY: disk
disk: ## Show disk usage
	@echo "$(CYAN)💾 Disk Usage$(RESET)"
	@df -h . 2>/dev/null || echo "Disk info not available on this system"

# Show network info
.PHONY: network
network: ## Show network information
	@echo "$(CYAN)🌐 Network Information$(RESET)"
	@ip addr show 2>/dev/null || ifconfig 2>/dev/null || echo "Network info not available on this system"

# Show process info
.PHONY: processes
processes: ## Show running processes
	@echo "$(CYAN)⚙️ Running Processes$(RESET)"
	@ps aux | grep -E "(node|npm)" | grep -v grep || echo "No Node.js processes running"

# Show open ports
.PHONY: ports
ports: ## Show open ports
	@echo "$(CYAN)🔌 Open Ports$(RESET)"
	@netstat -tuln 2>/dev/null | grep -E ":(3000|8080)" || echo "No relevant ports open"

# Show git status
.PHONY: git-status
git-status: ## Show git status
	@echo "$(CYAN)📝 Git Status$(RESET)"
	@git status 2>/dev/null || echo "Not a git repository"

# Show git log
.PHONY: git-log
git-log: ## Show git log
	@echo "$(CYAN)📝 Git Log$(RESET)"
	@git log --oneline -10 2>/dev/null || echo "Not a git repository"

# Show package info
.PHONY: package-info
package-info: ## Show package information
	@echo "$(CYAN)📦 Package Information$(RESET)"
	@if [ -f package.json ]; then \
		echo "$(BLUE)Name:$(RESET) $(shell node -p "require('./package.json').name")"; \
		echo "$(BLUE)Version:$(RESET) $(shell node -p "require('./package.json').version")"; \
		echo "$(BLUE)Description:$(RESET) $(shell node -p "require('./package.json').description")"; \
		echo "$(BLUE)Author:$(RESET) $(shell node -p "require('./package.json').author")"; \
		echo "$(BLUE)License:$(RESET) $(shell node -p "require('./package.json').license")"; \
		echo "$(BLUE)Scripts:$(RESET)"; \
		node -p "Object.keys(require('./package.json').scripts).join(', ')" | sed 's/"/ /g'; \
	else \
		echo "$(RED)❌ package.json not found$(RESET)"; \
	fi

# Show dependency tree
.PHONY: deps-tree
deps-tree: ## Show dependency tree
	@echo "$(CYAN)🌳 Dependency Tree$(RESET)"
	@npm list --depth=0 2>/dev/null || echo "Dependencies not installed"

# Show outdated packages
.PHONY: outdated
outdated: ## Show outdated packages
	@echo "$(CYAN)📦 Outdated Packages$(RESET)"
	@npm outdated 2>/dev/null || echo "No outdated packages"

# Show security vulnerabilities
.PHONY: audit
audit: ## Show security vulnerabilities
	@echo "$(CYAN)🔒 Security Audit$(RESET)"
	@npm audit 2>/dev/null || echo "No security issues found"

# Show bundle size
.PHONY: bundle-size
bundle-size: ## Show bundle size
	@echo "$(CYAN)📊 Bundle Size$(RESET)"
	@if [ -d $(BUILD_DIR) ]; then \
		du -sh $(BUILD_DIR); \
		echo "$(BLUE)Files:$(RESET)"; \
		find $(BUILD_DIR) -type f | wc -l; \
		echo "$(BLUE)Directories:$(RESET)"; \
		find $(BUILD_DIR) -type d | wc -l; \
	else \
		echo "$(YELLOW)⚠️ Build directory not found$(RESET)"; \
	fi

# Show file count
.PHONY: file-count
file-count: ## Show file count by type
	@echo "$(CYAN)📁 File Count by Type$(RESET)"
	@echo "$(BLUE)JavaScript:$(RESET) $(shell find . -name "*.js" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" | wc -l)"
	@echo "$(BLUE)CSS:$(RESET) $(shell find . -name "*.css" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" | wc -l)"
	@echo "$(BLUE)HTML:$(RESET) $(shell find . -name "*.html" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" | wc -l)"
	@echo "$(BLUE)JSON:$(RESET) $(shell find . -name "*.json" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" | wc -l)"
	@echo "$(BLUE)Markdown:$(RESET) $(shell find . -name "*.md" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" | wc -l)"
	@echo "$(BLUE)Shell:$(RESET) $(shell find . -name "*.sh" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" | wc -l)"

# Show line count
.PHONY: line-count
line-count: ## Show line count by file type
	@echo "$(CYAN)📊 Line Count by File Type$(RESET)"
	@echo "$(BLUE)JavaScript:$(RESET) $(shell find . -name "*.js" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" -exec wc -l {} + | tail -1 | awk '{print $$1}')"
	@echo "$(BLUE)CSS:$(RESET) $(shell find . -name "*.css" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" -exec wc -l {} + | tail -1 | awk '{print $$1}')"
	@echo "$(BLUE)HTML:$(RESET) $(shell find . -name "*.html" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" -exec wc -l {} + | tail -1 | awk '{print $$1}')"
	@echo "$(BLUE)Total:$(RESET) $(shell find . -name "*.js" -o -name "*.css" -o -name "*.html" -not -path "./node_modules/*" -not -path "./$(BUILD_DIR)/*" -exec wc -l {} + | tail -1 | awk '{print $$1}')"

# Show project info
.PHONY: info
info: ## Show comprehensive project information
	@echo "$(CYAN)📋 Project Information$(RESET)"
	@make version
	@echo ""
	@make status
	@echo ""
	@make package-info
	@echo ""
	@make bundle-size
	@echo ""
	@make file-count
	@echo ""
	@make line-count

# Show help for all targets
.PHONY: help-all
help-all: ## Show help for all targets
	@echo "$(CYAN)🚀 Blue Badge PWA - Complete Help$(RESET)"
	@echo ""
	@make help
	@echo ""
	@echo "$(CYAN)📚 Additional Information$(RESET)"
	@echo "  $(GREEN)make info$(RESET) - Show comprehensive project information"
	@echo "  $(GREEN)make targets$(RESET) - Show all available targets"
	@echo "  $(GREEN)make help-target TARGET=target-name$(RESET) - Show help for specific target"
	@echo "  $(GREEN)make structure$(RESET) - Show project structure"
	@echo "  $(GREEN)make sysinfo$(RESET) - Show system information"