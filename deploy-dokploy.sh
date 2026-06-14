#!/usr/bin/env bash
# deploy-dokploy.sh — One-shot Dokploy deploy for portfolio-editor
# Run on VPS (Oracle Cloud Ubuntu) as root or sudo user

set -euo pipefail

# =============================================================================
# CONFIGURATION — EDIT THESE
# =============================================================================
DOMAIN="rayanakaren.duckdns.org"
GIT_REPO="https://github.com/mannowell/portfolio-editor.git"  # Your repo
BRANCH="main"                               # Branch to deploy
EMAIL="mannofama@gmail.com"                       # For Let's Encrypt
# =============================================================================

echo "🚀 Deploying portfolio-editor to Dokploy on $DOMAIN"

# 1. Install Dokploy if not present
if ! command -v dokploy &> /dev/null; then
    echo "📦 Installing Dokploy..."
    curl -sSL https://dokploy.com/install.sh | bash
    # Dokploy installs Docker, Traefik, and its own CLI
fi

# 2. Ensure we're in dokploy network
docker network create dokploy-network 2>/dev/null || true

# 3. Create project directory
PROJECT_DIR="/opt/dokploy/projects/portfolio-editor"
mkdir -p "$PROJECT_DIR"
cd "$PROJECT_DIR"

# 4. Clone or pull latest
if [ -d ".git" ]; then
    echo "🔄 Pulling latest changes..."
    git fetch origin
    git reset --hard "origin/$BRANCH"
else
    echo "📥 Cloning repository..."
    git clone -b "$BRANCH" "$GIT_REPO" .
fi

# 5. Update dokploy.yml with actual domain
sed -i "s|portfolio.seudominio.com|$DOMAIN|g" dokploy.yml
sed -i "s|www.portfolio.seudominio.com|www.$DOMAIN|g" dokploy.yml

# 6. Deploy via Dokploy CLI (or use docker compose directly)
if command -v dokploy &> /dev/null; then
    echo "🚢 Deploying via Dokploy CLI..."
    dokploy deploy --project portfolio-editor --file dokploy.yml
else
    echo "🐳 Deploying via Docker Compose (Dokploy not in PATH)..."
    docker compose -f dokploy.yml up -d --build --remove-orphans
fi

# 7. Verify
sleep 5
echo "🔍 Checking deployment..."
if curl -sf "https://$DOMAIN/health" > /dev/null; then
    echo "✅ Portfolio live at: https://$DOMAIN"
else
    echo "⚠️  Health check failed. Check logs:"
    echo "   docker logs portfolio-editor"
    echo "   dokploy logs portfolio-editor"
    exit 1
fi

echo "🎉 Done! Your portfolio is live with HTTPS (Let's Encrypt auto)."