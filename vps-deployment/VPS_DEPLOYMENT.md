# 🖥️ Kendi VPS'inizde Production Deployment

## 📋 Gereksinimler

- **VPS:** Ubuntu 22.04 LTS (önerilen)
- **RAM:** 16GB minimum (32GB önerilen)
- **GPU:** NVIDIA GPU (opsiyonel ama önerilen)
- **Disk:** 100GB+ SSD
- **Domain:** SSL için (opsiyonel)

---

## 🚀 Otomatik Kurulum (Önerilen)

### Adım 1: Dosyaları VPS'e Yükle
```bash
# Local'den VPS'e yükle
scp -r vps-deployment root@your-vps-ip:/opt/frc-ai

# veya Git ile
ssh root@your-vps-ip
cd /opt
git clone https://github.com/your-username/dashfrc.git
cd dashfrc/vps-deployment
```

### Adım 2: Setup Script'i Çalıştır
```bash
chmod +x setup.sh
sudo ./setup.sh
```

Script otomatik olarak:
- ✅ Docker kurulumu
- ✅ Docker Compose kurulumu
- ✅ NVIDIA Docker (GPU varsa)
- ✅ SSL sertifikası (Let's Encrypt)
- ✅ Servisleri başlatma
- ✅ Ollama model indirme

### Adım 3: .env Dosyasını Düzenle
```bash
nano /opt/frc-ai/.env
```

```env
API_KEY=your-super-secret-api-key-change-this
REDIS_PASSWORD=strong-redis-password
GRAFANA_PASSWORD=strong-grafana-password
DOMAIN=ai.your-domain.com
OLLAMA_MODEL=llama3.1:latest
LETSENCRYPT_EMAIL=your-email@example.com
```

### Adım 4: Servisleri Başlat
```bash
cd /opt/frc-ai
docker-compose up -d
```

### Adım 5: Test Et
```bash
# Health check
curl https://your-domain.com/health

# API test
curl https://your-domain.com/api/generate \
  -H "Authorization: Bearer your-api-key" \
  -H "Content-Type: application/json" \
  -d '{
    "model": "llama3.1",
    "prompt": "FRC robotunda motor kontrolü nasıl yapılır?",
    "stream": false
  }'
```

---

## 🔧 Manuel Kurulum

### 1. Docker Kurulumu
```bash
# Docker
curl -fsSL https://get.docker.com -o get-docker.sh
sudo sh get-docker.sh

# Docker Compose
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" -o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose
```

### 2. NVIDIA Docker (GPU için)
```bash
distribution=$(. /etc/os-release;echo $ID$VERSION_ID)
curl -s -L https://nvidia.github.io/nvidia-docker/gpgkey | sudo apt-key add -
curl -s -L https://nvidia.github.io/nvidia-docker/$distribution/nvidia-docker.list | sudo tee /etc/apt/sources.list.d/nvidia-docker.list

sudo apt update
sudo apt install -y nvidia-docker2
sudo systemctl restart docker
```

### 3. Dizinleri Oluştur
```bash
mkdir -p /opt/frc-ai/{nginx/ssl,nginx/logs,models,prometheus,grafana}
cd /opt/frc-ai
```

### 4. SSL Sertifikası (Let's Encrypt)
```bash
sudo apt install certbot
sudo certbot certonly --standalone -d your-domain.com

# Sertifikaları kopyala
sudo cp /etc/letsencrypt/live/your-domain.com/fullchain.pem nginx/ssl/
sudo cp /etc/letsencrypt/live/your-domain.com/privkey.pem nginx/ssl/
```

### 5. Servisleri Başlat
```bash
docker-compose up -d
```

---

## 📊 Monitoring & Logging

### Prometheus
```
URL: http://your-vps-ip:9090
```

### Grafana
```
URL: http://your-vps-ip:3000
Username: admin
Password: (from .env file)
```

### Logs
```bash
# Tüm servisler
docker-compose logs -f

# Sadece Ollama
docker-compose logs -f ollama

# Sadece Nginx
docker-compose logs -f nginx

# Son 100 satır
docker-compose logs --tail=100 ollama
```

---

## 🔄 Güncelleme & Bakım

### Model Güncelleme
```bash
# Yeni model pull
docker exec frc-ollama ollama pull llama3.1

# Kendi modelinizi yükle
docker cp ./your-model.gguf frc-ollama:/root/.ollama/models/
docker exec frc-ollama ollama create my-model -f Modelfile
```

### SSL Sertifikası Yenileme
```bash
# Manuel yenileme
sudo certbot renew

# Otomatik yenileme (cron)
echo "0 0 * * 0 certbot renew --quiet && cp /etc/letsencrypt/live/your-domain.com/*.pem /opt/frc-ai/nginx/ssl/ && docker-compose restart nginx" | sudo crontab -
```

### Backup
```bash
# Model backup
docker exec frc-ollama tar czf /tmp/models.tar.gz /root/.ollama/models
docker cp frc-ollama:/tmp/models.tar.gz ./backup/

# Database backup (Redis)
docker exec frc-redis redis-cli --rdb /data/dump.rdb
docker cp frc-redis:/data/dump.rdb ./backup/
```

### Restore
```bash
# Model restore
docker cp ./backup/models.tar.gz frc-ollama:/tmp/
docker exec frc-ollama tar xzf /tmp/models.tar.gz -C /

# Redis restore
docker cp ./backup/dump.rdb frc-redis:/data/
docker-compose restart redis
```

---

## 🔒 Güvenlik

### Firewall (UFW)
```bash
# UFW aktif et
sudo ufw enable

# Gerekli portları aç
sudo ufw allow 22/tcp    # SSH
sudo ufw allow 80/tcp    # HTTP
sudo ufw allow 443/tcp   # HTTPS

# Monitoring (sadece internal)
sudo ufw allow from 10.0.0.0/8 to any port 9090  # Prometheus
sudo ufw allow from 10.0.0.0/8 to any port 3000  # Grafana
```

### Fail2ban (Brute Force Koruması)
```bash
sudo apt install fail2ban

# Config
sudo nano /etc/fail2ban/jail.local
```

```ini
[nginx-limit-req]
enabled = true
filter = nginx-limit-req
logpath = /opt/frc-ai/nginx/logs/error.log
maxretry = 5
bantime = 3600
```

### API Rate Limiting
Nginx config'de zaten var:
- 10 request/second normal
- 50 request/second burst

---

## 📈 Performance Optimization

### GPU Memory Optimization
```yaml
# docker-compose.yml
environment:
  - OLLAMA_NUM_GPU=1
  - OLLAMA_GPU_MEMORY=8192  # MB
```

### Model Quantization
```bash
# 4-bit quantized model (daha hızlı)
docker exec frc-ollama ollama pull llama3.1:4bit
```

### Redis Caching
```javascript
// src/aiService.js
const cacheKey = `ai:${hash(message)}`
const cached = await redis.get(cacheKey)
if (cached) return cached

const response = await aiService.chat(message)
await redis.set(cacheKey, response, 'EX', 3600) // 1 saat cache
```

---

## 🆘 Sorun Giderme

### Ollama Başlamıyor
```bash
# Logları kontrol et
docker-compose logs ollama

# Container'ı yeniden başlat
docker-compose restart ollama

# GPU kontrolü
docker exec frc-ollama nvidia-smi
```

### Nginx 502 Bad Gateway
```bash
# Ollama çalışıyor mu?
docker-compose ps

# Upstream kontrolü
docker exec frc-nginx curl http://ollama:11434/api/tags
```

### SSL Hatası
```bash
# Sertifika kontrolü
openssl x509 -in nginx/ssl/fullchain.pem -text -noout

# Sertifika yenileme
sudo certbot renew --force-renewal
```

### Yüksek Memory Kullanımı
```bash
# Model'i unload et
docker exec frc-ollama ollama stop

# Daha küçük model kullan
docker exec frc-ollama ollama pull llama3.1:7b
```

---

## 💰 Maliyet Optimizasyonu

### VPS Önerileri

| Provider | Specs | Fiyat/Ay | GPU |
|----------|-------|----------|-----|
| **Hetzner** | 32GB RAM, 8 vCPU | €40 | ❌ |
| **OVH** | 32GB RAM, 8 vCPU | €50 | ❌ |
| **Lambda Labs** | 32GB RAM, A10 GPU | $110 | ✅ |
| **Paperspace** | 30GB RAM, RTX 4000 | $130 | ✅ |

### Otomatik Shutdown (Gece)
```bash
# Crontab
crontab -e

# Her gece 00:00'da durdur, sabah 08:00'de başlat
0 0 * * * cd /opt/frc-ai && docker-compose stop
0 8 * * * cd /opt/frc-ai && docker-compose start
```

---

## 🎯 Production Checklist

- [ ] SSL sertifikası kuruldu
- [ ] API key güçlü ve güvenli
- [ ] Firewall yapılandırıldı
- [ ] Fail2ban aktif
- [ ] Monitoring kuruldu (Prometheus + Grafana)
- [ ] Backup stratejisi oluşturuldu
- [ ] Auto-renewal (SSL) ayarlandı
- [ ] Rate limiting test edildi
- [ ] Health check endpoint çalışıyor
- [ ] Logs düzenli kontrol ediliyor

---

## 📞 Destek

- **GitHub Issues:** https://github.com/your-repo/issues
- **Discord:** Your Discord Server
- **Email:** support@your-domain.com

---

## 📚 Kaynaklar

- **Docker Docs:** https://docs.docker.com
- **Nginx Docs:** https://nginx.org/en/docs/
- **Ollama Docs:** https://github.com/ollama/ollama
- **Prometheus Docs:** https://prometheus.io/docs/
- **Grafana Docs:** https://grafana.com/docs/

---

**Başarılar! 🎉**

Production-ready AI deployment hazır!
