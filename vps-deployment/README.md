# 🚀 VPS Deployment Package

Production-ready AI deployment için hazır paket.

## 📦 İçerik

```
vps-deployment/
├── docker-compose.yml          # Docker services
├── .env.example               # Environment variables
├── setup.sh                   # Otomatik kurulum script
├── VPS_DEPLOYMENT.md          # Detaylı dokümantasyon
├── nginx/
│   └── nginx.conf            # Nginx reverse proxy config
├── prometheus/
│   └── prometheus.yml        # Monitoring config
└── README.md                 # Bu dosya
```

## ⚡ Hızlı Başlangıç

### 1. VPS'e Yükle
```bash
scp -r vps-deployment root@your-vps-ip:/opt/frc-ai
```

### 2. Kurulumu Çalıştır
```bash
ssh root@your-vps-ip
cd /opt/frc-ai
chmod +x setup.sh
sudo ./setup.sh
```

### 3. .env Dosyasını Düzenle
```bash
nano .env
```

### 4. Başlat
```bash
docker-compose up -d
```

## 🎯 Özellikler

✅ **Docker Compose** - Kolay deployment
✅ **Nginx Reverse Proxy** - SSL + Rate limiting
✅ **Redis Cache** - Hızlı response
✅ **Prometheus + Grafana** - Monitoring
✅ **Auto SSL** - Let's Encrypt
✅ **GPU Support** - NVIDIA Docker
✅ **Health Checks** - Otomatik restart
✅ **Security** - API key + Firewall

## 📊 Servisler

- **Ollama:** Port 11434 (internal)
- **Nginx:** Port 80, 443 (public)
- **Redis:** Port 6379 (internal)
- **Prometheus:** Port 9090
- **Grafana:** Port 3000

## 🔒 Güvenlik

- SSL/TLS encryption
- API key authentication
- Rate limiting (10 req/s)
- Firewall rules
- Fail2ban protection

## 📝 DashFRC .env

```env
VITE_AI_API_URL=https://your-domain.com/api/generate
VITE_AI_MODEL_NAME=llama3.1
VITE_AI_API_KEY=your-api-key-from-vps-env
```

## 🆘 Sorun mu var?

VPS_DEPLOYMENT.md dosyasına bakın!

## 💡 İpuçları

1. **GPU yoksa:** docker-compose.yml'den GPU kısmını kaldırın
2. **SSL istemiyorsanız:** nginx.conf'u HTTP için düzenleyin
3. **Monitoring istemiyorsanız:** Prometheus ve Grafana'yı kaldırın

---

**Başarılar! 🎉**
