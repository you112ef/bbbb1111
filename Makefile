# Makefile for Blue Badge PWA
# Usage: make [target]

# Variables
NODE_VERSION := 18.17.0
NPM := npm
NODE := node
BROWSER := xdg-open

# Colors for output
RED := \033[0;31m
GREEN := \033[0;32m
YELLOW := \033[0;33m
BLUE := \033[0;34m
PURPLE := \033[0;35m
CYAN := \033[0;36m
WHITE := \033[0;37m
RESET := \033[0m

# Default target
.DEFAULT_GOAL := help

# Help target
.PHONY: help
help: ## Show this help message
	@echo "$(CYAN)Blue Badge PWA - Available Commands:$(RESET)"
	@echo ""
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | sort | awk 'BEGIN {FS = ":.*?## "}; {printf "  $(GREEN)%-20s$(RESET) %s\n", $$1, $$2}'
	@echo ""

# Check Node.js version
.PHONY: check-node
check-node: ## Check Node.js version
	@echo "$(BLUE)Checking Node.js version...$(RESET)"
	@if [ "$(shell node --version 2>/dev/null)" != "v$(NODE_VERSION)" ]; then \
		echo "$(RED)Node.js version $(NODE_VERSION) is required. Current: $(shell node --version 2>/dev/null || echo 'Not installed')$(RESET)"; \
		echo "$(YELLOW)Please install Node.js $(NODE_VERSION) using nvm: nvm install $(NODE_VERSION) && nvm use $(NODE_VERSION)$(RESET)"; \
		exit 1; \
	fi
	@echo "$(GREEN)✓ Node.js version check passed$(RESET)"

# Install dependencies
.PHONY: install
install: check-node ## Install npm dependencies
	@echo "$(BLUE)Installing dependencies...$(RESET)"
	@$(NPM) install
	@echo "$(GREEN)✓ Dependencies installed successfully$(RESET)"

# Install development dependencies
.PHONY: install-dev
install-dev: check-node ## Install development dependencies
	@echo "$(BLUE)Installing development dependencies...$(RESET)"
	@$(NPM) install --save-dev
	@echo "$(GREEN)✓ Development dependencies installed successfully$(RESET)"

# Clean build directory
.PHONY: clean
clean: ## Clean build directory
	@echo "$(BLUE)Cleaning build directory...$(RESET)"
	@rm -rf dist/
	@rm -rf node_modules/
	@echo "$(GREEN)✓ Build directory cleaned$(RESET)"

# Build for development
.PHONY: build-dev
build-dev: install ## Build for development
	@echo "$(BLUE)Building for development...$(RESET)"
	@$(NPM) run build:dev
	@echo "$(GREEN)✓ Development build completed$(RESET)"

# Build for production
.PHONY: build
build: install ## Build for production
	@echo "$(BLUE)Building for production...$(RESET)"
	@$(NPM) run build
	@echo "$(GREEN)✓ Production build completed$(RESET)"

# Start development server
.PHONY: dev
dev: install ## Start development server
	@echo "$(BLUE)Starting development server...$(RESET)"
	@$(NPM) run dev

# Start production server
.PHONY: start
start: build ## Start production server
	@echo "$(BLUE)Starting production server...$(RESET)"
	@$(NPM) run start

# Run tests
.PHONY: test
test: install ## Run tests
	@echo "$(BLUE)Running tests...$(RESET)"
	@$(NPM) run test

# Run linting
.PHONY: lint
lint: install ## Run ESLint
	@echo "$(BLUE)Running ESLint...$(RESET)"
	@$(NPM) run lint

# Fix linting issues
.PHONY: lint-fix
lint-fix: install ## Fix ESLint issues automatically
	@echo "$(BLUE)Fixing ESLint issues...$(RESET)"
	@$(NPM) run lint:fix

# Format code
.PHONY: format
format: install ## Format code with Prettier
	@echo "$(BLUE)Formatting code...$(RESET)"
	@$(NPM) run format

# Check code quality
.PHONY: quality
quality: lint test ## Run all quality checks
	@echo "$(BLUE)Running quality checks...$(RESET)"
	@echo "$(GREEN)✓ All quality checks passed$(RESET)"

# Build and deploy to Cloudflare Pages
.PHONY: deploy
deploy: build ## Deploy to Cloudflare Pages
	@echo "$(BLUE)Deploying to Cloudflare Pages...$(RESET)"
	@$(NPM) run deploy
	@echo "$(GREEN)✓ Deployment completed$(RESET)"

# Preview deployment
.PHONY: preview
preview: build ## Preview deployment locally
	@echo "$(BLUE)Starting preview server...$(RESET)"
	@$(NPM) run preview

# Update dependencies
.PHONY: update
update: ## Update dependencies
	@echo "$(BLUE)Updating dependencies...$(RESET)"
	@$(NPM) update
	@echo "$(GREEN)✓ Dependencies updated$(RESET)"

# Audit dependencies
.PHONY: audit
audit: ## Audit dependencies for security issues
	@echo "$(BLUE)Auditing dependencies...$(RESET)"
	@$(NPM) audit
	@echo "$(GREEN)✓ Security audit completed$(RESET)"

# Fix security issues
.PHONY: audit-fix
audit-fix: ## Fix security issues automatically
	@echo "$(BLUE)Fixing security issues...$(RESET)"
	@$(NPM) audit fix
	@echo "$(GREEN)✓ Security issues fixed$(RESET)"

# Generate PWA assets
.PHONY: pwa-assets
pwa-assets: ## Generate PWA assets (icons, screenshots)
	@echo "$(BLUE)Generating PWA assets...$(RESET)"
	@$(NPM) run pwa:assets
	@echo "$(GREEN)✓ PWA assets generated$(RESET)"

# Validate PWA
.PHONY: pwa-validate
pwa-validate: ## Validate PWA configuration
	@echo "$(BLUE)Validating PWA configuration...$(RESET)"
	@$(NPM) run pwa:validate
	@echo "$(GREEN)✓ PWA validation completed$(RESET)"

# Lighthouse audit
.PHONY: lighthouse
lighthouse: ## Run Lighthouse audit
	@echo "$(BLUE)Running Lighthouse audit...$(RESET)"
	@$(NPM) run lighthouse
	@echo "$(GREEN)✓ Lighthouse audit completed$(RESET)"

# Full development setup
.PHONY: setup
setup: clean install install-dev ## Complete development setup
	@echo "$(BLUE)Setting up development environment...$(RESET)"
	@echo "$(GREEN)✓ Development environment ready$(RESET)"
	@echo "$(YELLOW)Run 'make dev' to start development server$(RESET)"

# Production deployment setup
.PHONY: setup-prod
setup-prod: clean install build ## Complete production setup
	@echo "$(BLUE)Setting up production environment...$(RESET)"
	@echo "$(GREEN)✓ Production environment ready$(RESET)"
	@echo "$(YELLOW)Run 'make start' to start production server$(RESET)"

# Show project status
.PHONY: status
status: ## Show project status
	@echo "$(CYAN)Blue Badge PWA - Project Status:$(RESET)"
	@echo ""
	@echo "  Node.js: $(shell node --version 2>/dev/null || echo 'Not installed')"
	@echo "  npm: $(shell npm --version 2>/dev/null || echo 'Not installed')"
	@echo "  Dependencies: $(shell if [ -d 'node_modules' ]; then echo 'Installed'; else echo 'Not installed'; fi)"
	@echo "  Build: $(shell if [ -d 'dist' ]; then echo 'Built'; else echo 'Not built'; fi)"
	@echo "  Git: $(shell git status --porcelain 2>/dev/null | wc -l | tr -d ' ') files modified"
	@echo ""

# Backup project
.PHONY: backup
backup: ## Create project backup
	@echo "$(BLUE)Creating project backup...$(RESET)"
	@tar -czf "blue-badge-pwa-backup-$(shell date +%Y%m%d-%H%M%S).tar.gz" \
		--exclude=node_modules \
		--exclude=dist \
		--exclude=.git \
		--exclude=*.tar.gz \
		.
	@echo "$(GREEN)✓ Backup created successfully$(RESET)"

# Restore project from backup
.PHONY: restore
restore: ## Restore project from backup (usage: make restore BACKUP_FILE=filename.tar.gz)
	@if [ -z "$(BACKUP_FILE)" ]; then \
		echo "$(RED)Please specify backup file: make restore BACKUP_FILE=filename.tar.gz$(RESET)"; \
		exit 1; \
	fi
	@echo "$(BLUE)Restoring project from backup...$(RESET)"
	@tar -xzf "$(BACKUP_FILE)"
	@echo "$(GREEN)✓ Project restored successfully$(RESET)"

# Show environment info
.PHONY: env
env: ## Show environment information
	@echo "$(CYAN)Environment Information:$(RESET)"
	@echo ""
	@echo "  OS: $(shell uname -s)"
	@echo "  Architecture: $(shell uname -m)"
	@echo "  Node.js: $(shell node --version 2>/dev/null || echo 'Not installed')"
	@echo "  npm: $(shell npm --version 2>/dev/null || echo 'Not installed')"
	@echo "  Git: $(shell git --version 2>/dev/null || echo 'Not installed')"
	@echo "  Python: $(shell python3 --version 2>/dev/null || echo 'Not installed')"
	@echo "  Current directory: $(shell pwd)"
	@echo "  Available disk space: $(shell df -h . | tail -1 | awk '{print $$4}')"
	@echo ""

# Quick start for new developers
.PHONY: quickstart
quickstart: ## Quick start guide for new developers
	@echo "$(CYAN)Quick Start Guide for Blue Badge PWA:$(RESET)"
	@echo ""
	@echo "  1. Install Node.js $(NODE_VERSION):"
	@echo "     nvm install $(NODE_VERSION) && nvm use $(NODE_VERSION)"
	@echo ""
	@echo "  2. Clone the repository:"
	@echo "     git clone <repository-url>"
	@echo "     cd blue-badge-pwa"
	@echo ""
	@echo "  3. Setup development environment:"
	@echo "     make setup"
	@echo ""
	@echo "  4. Start development server:"
	@echo "     make dev"
	@echo ""
	@echo "  5. Open browser:"
	@echo "     http://localhost:3000"
	@echo ""
	@echo "  $(GREEN)Happy coding! 🚀$(RESET)"

# Show all available commands
.PHONY: commands
commands: ## Show all available commands
	@echo "$(CYAN)All Available Commands:$(RESET)"
	@echo ""
	@awk 'BEGIN {FS = ":.*?## "} /^[a-zA-Z_-]+:.*?## / {printf "  $(GREEN)%-20s$(RESET) %s\n", $$1, $$2}' $(MAKEFILE_LIST) | sort
	@echo ""
	@echo "$(YELLOW)Use 'make help' for detailed help$(RESET)"