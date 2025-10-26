#!/bin/bash

# FRC AI VPS Deployment Setup Script
# Run this on your VPS to set up everything automatically

set -e

echo "🚀 FRC AI VPS Deployment Setup"
echo "================================"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Check if running as root
if [ "$EUID" -ne 0 ]; then 
    echo -e "${RED}Please run as root (use sudo)${NC}"
    exit 1
fi

# Update system
echo -e "${GREEN}[1/8] Updating system...${NC}"
apt update && apt upgrade -y

# Install Docker
echo -e "${GREEN}[2/8] Installing Docker...${NC}"
if ! command -v docker &> /dev/null; then
    curl -fsSL https://get.docker.com -o get-docker.sh
    sh get-docker.sh
    rm get-docker.sh
    systemctl enable docker
    systemctl start docker
else
    echo "Docker already installed"
fi

# Install Docker Compose
echo -e "${GREEN}[3/8] Installing Docker Compose...${NC}"
if ! command -v docker-compose &> /dev/null; then
    curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
    chmod +x /usr/local/bin/docker-compose
else
    echo "Docker Compose already installed"
fi

# Install NVIDIA Docker (for GPU support)
echo -e "${GREEN}[4/8] Installing NVIDIA Docker...${NC}"
if command -v nvidia-smi &> /dev/null; then
    distribution=$(. /etc/os-release;echo $ID$VERSION_ID)
    curl -s -L https://nvidia.github.io/nvidia-docker/gpgkey | apt-key add -
    curl -s -L https://nvidia.github.io/nvidia-docker/$distribution/nvidia-docker.list | tee /etc/apt/sources.list.d/nvidia-docker.list
    apt update
    apt install -y nvidia-docker2
    systemctl restart docker
else
    echo -e "${YELLOW}NVIDIA GPU not detected, skipping NVIDIA Docker${NC}"
fi

# Create directories
echo -e "${GREEN}[5/8] Creating directories...${NC}"
mkdir -p /opt/frc-ai/{nginx/ssl,nginx/logs,models,prometheus,grafana/dashboards}
cd /opt/frc-ai

# Copy configuration files
echo -e "${GREEN}[6/8] Setting up configuration...${NC}"
if [ ! -f .env ]; then
    cp .env.example .env
    echo -e "${YELLOW}Please edit .env file with your settings${NC}"
fi

# Generate SSL certificate (Let's Encrypt)
echo -e "${GREEN}[7/8] Setting up SSL...${NC}"
read -p "Do you want to generate SSL certificate with Let's Encrypt? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    apt install -y certbot
    read -p "Enter your domain: " DOMAIN
    read -p "Enter your email: " EMAIL
    
    certbot certonly --standalone -d $DOMAIN --email $EMAIL --agree-tos --non-interactive
    
    # Copy certificates
    cp /etc/letsencrypt/live/$DOMAIN/fullchain.pem nginx/ssl/
    cp /etc/letsencrypt/live/$DOMAIN/privkey.pem nginx/ssl/
    
    # Set up auto-renewal
    echo "0 0 * * 0 certbot renew --quiet && cp /etc/letsencrypt/live/$DOMAIN/*.pem /opt/frc-ai/nginx/ssl/ && docker-compose restart nginx" | crontab -
else
    echo -e "${YELLOW}Skipping SSL setup. You can set it up manually later.${NC}"
fi

# Start services
echo -e "${GREEN}[8/8] Starting services...${NC}"
docker-compose up -d

# Wait for services to start
echo "Waiting for services to start..."
sleep 10

# Check service status
echo -e "\n${GREEN}Service Status:${NC}"
docker-compose ps

# Pull Ollama model
echo -e "\n${GREEN}Pulling Ollama model...${NC}"
docker exec frc-ollama ollama pull llama3.1

echo -e "\n${GREEN}✅ Setup complete!${NC}"
echo -e "\n${YELLOW}Next steps:${NC}"
echo "1. Edit .env file: nano /opt/frc-ai/.env"
echo "2. Update nginx.conf with your domain"
echo "3. Restart services: docker-compose restart"
echo "4. Test API: curl https://your-domain.com/health"
echo "5. View logs: docker-compose logs -f"
echo ""
echo -e "${GREEN}Monitoring URLs:${NC}"
echo "- Prometheus: http://your-vps-ip:9090"
echo "- Grafana: http://your-vps-ip:3000 (admin/password from .env)"
echo ""
echo -e "${GREEN}API Endpoint:${NC}"
echo "https://your-domain.com/api/generate"
echo ""
echo -e "${YELLOW}Don't forget to update your DashFRC .env file!${NC}"
