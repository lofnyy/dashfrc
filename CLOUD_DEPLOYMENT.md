# ☁️ Cloud'da Ucuz AI Model Hosting

## 💰 Fiyat Karşılaştırması

| Platform | Fiyat | GPU | Önerilen |
|----------|-------|-----|----------|
| **Vast.ai** | $0.10-0.40/saat | RTX 3060-4090 | ⭐⭐⭐⭐⭐ En Ucuz |
| **RunPod** | $0.20-0.70/saat | RTX 3060-4090 | ⭐⭐⭐⭐⭐ Kolay |
| **Modal** | $0.00015/saniye | A10G, A100 | ⭐⭐⭐⭐ Serverless |
| **Lambda Labs** | $0.50-1.10/saat | A10, A100 | ⭐⭐⭐ Güçlü |
| **Paperspace** | $0.45/saat | RTX 4000 | ⭐⭐⭐ Kolay |

---

## 🚀 Yöntem 1: RunPod (Önerilen - Kolay Kurulum)

### Adım 1: Hesap Oluştur
```
1. https://runpod.io → Sign Up
2. $10 kredi ekle (kredi kartı gerekli)
3. "Deploy" → "GPU Pods"
```

### Adım 2: Pod Seç
```
Template: "RunPod Pytorch" veya "Ollama"
GPU: RTX 3060 (12GB) - $0.29/saat ⭐ Önerilen
Disk: 50GB
```

### Adım 3: SSH Bağlan
```bash
# RunPod'dan SSH bilgilerini kopyalayın
ssh root@your-pod-ip -p 12345

# Ollama kur
curl -fsSL https://ollama.com/install.sh | sh

# Model yükle
ollama pull llama3.1

# veya kendi modelinizi yükleyin
# Local'den upload:
scp -P 12345 ./model.gguf root@your-pod-ip:/root/.ollama/models/
```

### Adım 4: API'yi Aç
```bash
# Ollama'yı public olarak başlat
OLLAMA_HOST=0.0.0.0:11434 ollama serve &

# Arka planda çalışsın
nohup ollama serve > ollama.log 2>&1 &
```

### Adım 5: Proxy URL Al
```
RunPod Dashboard → Pod → "Connect" → "HTTP Ports"
Port 11434'ü expose edin
URL: https://your-pod-id-11434.proxy.runpod.net
```

### Adım 6: DashFRC .env
```env
VITE_AI_API_URL=https://your-pod-id-11434.proxy.runpod.net/api/generate
VITE_AI_MODEL_NAME=llama3.1
```

### 💡 Maliyet Optimizasyonu
```bash
# Kullanmadığınızda pod'u durdurun
# RunPod Dashboard → "Stop Pod"
# Sadece çalıştığında ödeme yaparsınız!

# Otomatik stop (5 dakika boşta kalırsa)
# Pod Settings → "Idle Timeout" → 5 minutes
```

---

## 🌟 Yöntem 2: Vast.ai (En Ucuz!)

### Adım 1: Makine Kirala
```
1. https://vast.ai → Sign Up
2. "Search Offers" → GPU seç
3. RTX 3060 (12GB) - $0.15/saat
4. "Rent" → SSH bilgilerini al
```

### Adım 2: Kurulum
```bash
# SSH bağlan
ssh root@vast-ip -p port

# Ollama kur
curl -fsSL https://ollama.com/install.sh | sh

# Model yükle
ollama pull llama3.1

# API başlat
OLLAMA_HOST=0.0.0.0:11434 ollama serve &
```

### Adım 3: Tunnel Oluştur (Public IP için)
```bash
# Ngrok ile (ücretsiz)
wget https://bin.equinox.io/c/bNyj1mQVY4c/ngrok-v3-stable-linux-amd64.tgz
tar xvzf ngrok-*.tgz
./ngrok authtoken YOUR_TOKEN
./ngrok http 11434

# URL: https://abc123.ngrok.io
```

### DashFRC .env
```env
VITE_AI_API_URL=https://abc123.ngrok.io/api/generate
VITE_AI_MODEL_NAME=llama3.1
```

---

## ⚡ Yöntem 3: Modal (Serverless - Sadece Kullanımda Öde)

### Avantajlar:
- ✅ Sadece kullanıldığında ödeme
- ✅ Otomatik scaling
- ✅ Cold start ~10 saniye
- ✅ Aylık $30 ücretsiz kredi

### Kurulum:
```bash
# Modal CLI kur
pip install modal

# Login
modal token new

# Deploy
modal deploy modal_deploy.py
```

### URL Al:
```bash
modal app list
# URL: https://your-username--frc-llama-assistant-generate.modal.run
```

### DashFRC Entegrasyonu:
`src/aiService.js` dosyasını güncelleyin:

```javascript
const AI_API_URL = 'https://your-username--frc-llama-assistant-generate.modal.run'

export const aiService = {
  chat: async (message, conversationHistory = []) => {
    const response = await fetch(AI_API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        prompt: message,
        context: conversationHistory
      })
    })
    
    const data = await response.json()
    return data.response
  }
}
```

---

## 🐳 Yöntem 4: Docker ile Deploy (Herhangi bir VPS'de)

### Dockerfile:
```dockerfile
FROM ollama/ollama:latest

# Modelinizi kopyalayın
COPY ./model /root/.ollama/models/

# Port aç
EXPOSE 11434

# Ollama başlat
CMD ["ollama", "serve"]
```

### Docker Compose:
```yaml
version: '3.8'
services:
  ollama:
    build: .
    ports:
      - "11434:11434"
    environment:
      - OLLAMA_HOST=0.0.0.0:11434
    restart: always
```

### Deploy:
```bash
# Herhangi bir VPS'de (Hetzner, DigitalOcean, etc.)
docker-compose up -d

# URL: http://your-vps-ip:11434
```

---

## 📊 Maliyet Hesaplama

### Örnek Kullanım:
- **Günde 8 saat aktif kullanım**
- **RTX 3060 GPU**

| Platform | Saat Başı | Günlük | Aylık |
|----------|-----------|--------|-------|
| Vast.ai | $0.15 | $1.20 | $36 |
| RunPod | $0.29 | $2.32 | $70 |
| Modal | $0.54/saat* | $4.32 | $130 |
| Lambda | $0.50 | $4.00 | $120 |

*Modal: Sadece inference sırasında, idle'da $0

### 💡 En Ucuz Seçenek:
**Vast.ai + Otomatik Stop = ~$20-40/ay**

---

## 🔒 Güvenlik (Önemli!)

### API Key Ekleyin:
```javascript
// src/aiService.js
const AI_API_KEY = import.meta.env.VITE_AI_API_KEY

const response = await fetch(AI_API_URL, {
  headers: {
    'Authorization': `Bearer ${AI_API_KEY}`,
    'Content-Type': 'application/json',
  },
  // ...
})
```

### Nginx ile Reverse Proxy:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location /api/ {
        # Rate limiting
        limit_req zone=api burst=10;
        
        # API key check
        if ($http_authorization != "Bearer your-secret-key") {
            return 401;
        }

        proxy_pass http://localhost:11434/;
    }
}
```

---

## 🎯 Önerilen Kurulum (Başlangıç)

### 1. İlk Ay: RunPod
- Kolay kurulum
- Güvenilir
- İyi dokümantasyon
- ~$50-70/ay

### 2. Uzun Vadede: Vast.ai
- En ucuz
- Biraz daha teknik
- ~$30-40/ay

### 3. Yüksek Trafik: Modal
- Otomatik scaling
- Sadece kullanımda ödeme
- Değişken maliyet

---

## 🚀 Hızlı Başlangıç (5 Dakika)

```bash
# 1. RunPod hesabı aç
# 2. RTX 3060 pod kirala ($0.29/saat)
# 3. SSH bağlan

ssh root@pod-ip -p port

# 4. Ollama kur ve başlat
curl -fsSL https://ollama.com/install.sh | sh
ollama pull llama3.1
OLLAMA_HOST=0.0.0.0:11434 nohup ollama serve &

# 5. Proxy URL'i al (RunPod dashboard)
# 6. DashFRC .env'e ekle

VITE_AI_API_URL=https://your-pod-11434.proxy.runpod.net/api/generate
VITE_AI_MODEL_NAME=llama3.1

# 7. Test et!
npm run dev
```

---

## 📞 Destek

- **RunPod Discord:** https://discord.gg/runpod
- **Vast.ai Support:** support@vast.ai
- **Modal Discord:** https://discord.gg/modal

---

## 💡 Pro İpuçları

1. **Otomatik Stop Kullanın** - Gece pod'u durdurun
2. **Spot Instances** - %70 daha ucuz (kesinti riski var)
3. **Model Quantization** - 4-bit model daha hızlı ve ucuz
4. **Caching** - Sık sorulan sorular için cache kullanın
5. **Rate Limiting** - API'yi kötüye kullanımdan koruyun

---

**Başarılar! 🎉**

En ucuz: Vast.ai
En kolay: RunPod
En esnek: Modal
