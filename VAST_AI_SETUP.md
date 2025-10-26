# 🚀 Vast.ai Hızlı Kurulum Rehberi

## ⚡ 5 Dakikada Başlat

### Adım 1: Vast.ai Hesabı
```
1. https://vast.ai → Sign Up
2. $10 kredi yükle (kredi kartı)
3. "Search Offers" → GPU ara
```

### Adım 2: Makine Seç
```
Filtreler:
- GPU: RTX 3060 (12GB) veya RTX 4070
- RAM: 16GB+
- Disk: 50GB+
- DLPerf: >50
- Reliability: >95%

Sırala: "$/hr" (En ucuzdan pahalıya)

Önerilen: RTX 3060 - $0.15-0.25/saat
```

### Adım 3: Kirala
```
1. "Rent" butonuna tıkla
2. Image: "pytorch/pytorch:latest" veya "ubuntu:22.04"
3. "Create & Start Instance"
```

### Adım 4: SSH Bağlan
```bash
# Vast.ai'dan SSH komutunu kopyala
ssh -p 12345 root@ssh.vast.ai -L 11434:localhost:11434

# veya
ssh root@direct-ip -p port
```

### Adım 5: Ollama Kurulumu
```bash
# Sistem güncellemesi
apt update && apt upgrade -y

# Ollama kur
curl -fsSL https://ollama.com/install.sh | sh

# Model yükle
ollama pull llama3.1

# veya kendi fine-tuned modelinizi yükleyin
# Local'den upload:
# scp -P port ./model.gguf root@vast-ip:/root/.ollama/models/
```

### Adım 6: Ollama'yı Başlat
```bash
# Public olarak başlat
OLLAMA_HOST=0.0.0.0:11434 ollama serve &

# Arka planda çalışsın
nohup ollama serve > /var/log/ollama.log 2>&1 &

# Log'u kontrol et
tail -f /var/log/ollama.log
```

### Adım 7: Ngrok ile Public URL (Ücretsiz)
```bash
# Ngrok indir
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-*.tgz

# Ngrok hesabı aç: https://dashboard.ngrok.com/signup
# Auth token al
./ngrok authtoken YOUR_AUTH_TOKEN

# Tunnel başlat
./ngrok http 11434

# URL'i kopyala: https://abc123.ngrok.io
```

### Adım 8: DashFRC .env
```env
VITE_AI_API_URL=https://abc123.ngrok.io/api/generate
VITE_AI_MODEL_NAME=llama3.1
```

### Adım 9: Test Et!
```bash
# Vast.ai makinesinde test
curl http://localhost:11434/api/generate -d '{
  "model": "llama3.1",
  "prompt": "FRC robotunda motor kontrolü nasıl yapılır?",
  "stream": false
}'

# DashFRC'de test
npm run dev
# "AI Asistanı" butonuna tıkla
```

---

## 💰 Maliyet Optimizasyonu

### Otomatik Stop Script
```bash
# /root/auto_stop.sh
#!/bin/bash

# 30 dakika boşta kalırsa instance'ı durdur
IDLE_TIME=1800

while true; do
  LAST_REQUEST=$(stat -c %Y /var/log/ollama.log)
  CURRENT_TIME=$(date +%s)
  IDLE=$((CURRENT_TIME - LAST_REQUEST))
  
  if [ $IDLE -gt $IDLE_TIME ]; then
    echo "Idle for $IDLE seconds. Stopping instance..."
    # Vast.ai CLI ile durdur
    vastai stop instance $INSTANCE_ID
  fi
  
  sleep 300  # 5 dakikada bir kontrol
done
```

### Cron ile Otomatik Başlat
```bash
# Crontab ekle
crontab -e

# Her gün 08:00'de başlat, 22:00'de durdur
0 8 * * * vastai start instance $INSTANCE_ID
0 22 * * * vastai stop instance $INSTANCE_ID
```

---

## 🔒 Güvenlik

### API Key Ekle (Nginx)
```bash
# Nginx kur
apt install nginx -y

# Config oluştur
nano /etc/nginx/sites-available/ollama
```

```nginx
server {
    listen 80;
    
    location /api/ {
        # API key kontrolü
        if ($http_authorization != "Bearer your-secret-key-here") {
            return 401;
        }
        
        # Rate limiting
        limit_req_zone $binary_remote_addr zone=api:10m rate=10r/s;
        limit_req zone=api burst=20;
        
        proxy_pass http://localhost:11434/;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

```bash
# Aktif et
ln -s /etc/nginx/sites-available/ollama /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

---

## 📊 Monitoring

### Ollama Stats
```bash
# GPU kullanımı
nvidia-smi

# Ollama logları
tail -f /var/log/ollama.log

# Sistem kaynakları
htop
```

### Prometheus + Grafana (Opsiyonel)
```bash
# Prometheus exporter
pip install prometheus-client

# Metrics endpoint
python3 /root/ollama_exporter.py
```

---

## 🔄 Yedekleme

### Model Backup
```bash
# Model'i local'e indir
scp -P port root@vast-ip:/root/.ollama/models/* ./backup/

# S3'e yükle (opsiyonel)
aws s3 sync /root/.ollama/models/ s3://your-bucket/models/
```

---

## 🆘 Sorun Giderme

### Ollama Başlamıyor
```bash
# Logları kontrol et
journalctl -u ollama -f

# Manuel başlat
ollama serve

# Port kullanımda mı?
netstat -tulpn | grep 11434
```

### GPU Tanınmıyor
```bash
# CUDA kontrol
nvidia-smi

# Ollama GPU kullanımı
OLLAMA_DEBUG=1 ollama serve
```

### Ngrok Bağlantı Hatası
```bash
# Ngrok'u yeniden başlat
pkill ngrok
./ngrok http 11434

# Alternatif: Cloudflare Tunnel
cloudflared tunnel --url http://localhost:11434
```

---

## 💡 Pro İpuçları

1. **Spot Instances Kullan** - %70 daha ucuz (kesinti riski var)
2. **Model Quantization** - 4-bit model daha hızlı
3. **Batch Requests** - Birden fazla soruyu birlikte gönder
4. **Caching** - Redis ile sık sorulan soruları cache'le
5. **Auto-scaling** - Yoğunluğa göre instance sayısını artır

---

## 📞 Destek

- **Vast.ai Discord:** https://discord.gg/vast
- **Vast.ai Docs:** https://vast.ai/docs
- **Email:** support@vast.ai

---

**Başarılar! 🎉**

Aylık maliyet: ~$30-40 (günde 8 saat kullanım)
