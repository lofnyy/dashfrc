# ☁️ Cloudflare Tunnel Setup (Ngrok Alternatifi)

Ngrok yerine Cloudflare Tunnel kullanın - Tamamen ücretsiz ve browser warning yok!

## 🚀 Hızlı Kurulum

### Adım 1: Cloudflared İndirin

**Vast.ai SSH'de:**

```bash
# Cloudflared indir
wget https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64
chmod +x cloudflared-linux-amd64
mv cloudflared-linux-amd64 /usr/local/bin/cloudflared
```

### Adım 2: Cloudflare Login

```bash
cloudflared tunnel login
```

**Bir URL açılacak:**
- Tarayıcıda açın
- Cloudflare hesabınızla giriş yapın (yoksa ücretsiz oluşturun)
- Domain seçin (yoksa ücretsiz subdomain alabilirsiniz)

### Adım 3: Tunnel Oluşturun

```bash
# Tunnel oluştur
cloudflared tunnel create dashfrc-ai

# Tunnel ID'yi not edin (örnek: abc123-def456-...)
```

### Adım 4: Config Dosyası Oluşturun

```bash
mkdir -p ~/.cloudflared
nano ~/.cloudflared/config.yml
```

**Config içeriği:**

```yaml
tunnel: YOUR_TUNNEL_ID
credentials-file: /root/.cloudflared/YOUR_TUNNEL_ID.json

ingress:
  - hostname: ai.your-domain.com
    service: http://localhost:11434
  - service: http_status:404
```

**ÖNEMLİ:** 
- `YOUR_TUNNEL_ID` yerine kendi tunnel ID'nizi yazın
- `ai.your-domain.com` yerine kendi subdomain'inizi yazın

### Adım 5: DNS Kayıtı Ekleyin

```bash
cloudflared tunnel route dns YOUR_TUNNEL_ID ai.your-domain.com
```

### Adım 6: Tunnel'ı Başlatın

```bash
cloudflared tunnel run dashfrc-ai
```

**Başarılı mesaj:**
```
Connection registered
```

### Adım 7: .env Dosyasını Güncelleyin

```env
VITE_AI_API_URL=https://ai.your-domain.com/api/generate
```

---

## 🎯 Avantajları:

✅ **Tamamen ücretsiz**
✅ **Browser warning yok**
✅ **Sabit URL** (değişmiyor)
✅ **Daha hızlı**
✅ **SSL otomatik**
✅ **Unlimited bandwidth**

---

## 🔄 Arka Planda Çalıştırma

### Screen ile:

```bash
# Screen başlat
screen -S cloudflared

# Tunnel başlat
cloudflared tunnel run dashfrc-ai

# Screen'den çık (Ctrl+A, sonra D)
```

### Systemd Service ile (Önerilen):

```bash
# Service dosyası oluştur
nano /etc/systemd/system/cloudflared.service
```

```ini
[Unit]
Description=Cloudflare Tunnel
After=network.target

[Service]
Type=simple
User=root
ExecStart=/usr/local/bin/cloudflared tunnel run dashfrc-ai
Restart=always
RestartSec=10

[Install]
WantedBy=multi-user.target
```

```bash
# Service'i aktif et
systemctl enable cloudflared
systemctl start cloudflared

# Status kontrol
systemctl status cloudflared
```

---

## 🆘 Sorun Giderme

### Tunnel çalışmıyor?

```bash
# Logları kontrol et
cloudflared tunnel info dashfrc-ai

# Manuel test
cloudflared tunnel --url http://localhost:11434
```

### DNS yayılmadı mı?

```bash
# DNS kontrol
nslookup ai.your-domain.com

# 5-10 dakika bekleyin
```

---

## 💡 Ücretsiz Subdomain Almak İçin:

Eğer kendi domain'iniz yoksa:

1. **Cloudflare Pages** kullanın (ücretsiz subdomain)
2. veya **FreeDNS.afraid.org** (ücretsiz subdomain)
3. veya **DuckDNS.org** (ücretsiz subdomain)

---

**Cloudflare Tunnel >> Ngrok** 🚀
