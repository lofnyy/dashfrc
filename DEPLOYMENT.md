# 🚀 DashFRC Production Deployment Guide

Bu döküman, DashFRC uygulamasını **dasfrc.com** domain'i ile production'a deploy etme adımlarını içerir.

## 📋 Gereksinimler

### Sunucu
- VPS/Cloud Server (DigitalOcean, Hetzner, AWS, vb.)
- Ubuntu 22.04 LTS
- 2 GB RAM (minimum)
- 20 GB SSD
- Root veya sudo erişimi

### Domain
- ✅ dasfrc.com (satın alınmış)
- DNS A kaydı sunucu IP'sine yönlendirilmiş

## 🔧 Sunucu Kurulumu

### 1. Temel Paketler

```bash
# Sunucuya SSH ile bağlan
ssh root@your-server-ip

# Sistem güncellemesi
sudo apt update && sudo apt upgrade -y

# Gerekli paketler
sudo apt install -y nginx certbot python3-certbot-nginx unzip wget
```

### 2. PocketBase Kurulumu

```bash
# PocketBase indir (en güncel versiyonu kontrol edin: https://github.com/pocketbase/pocketbase/releases)
cd /tmp
wget https://github.com/pocketbase/pocketbase/releases/download/v0.21.1/pocketbase_0.21.1_linux_amd64.zip
unzip pocketbase_0.21.1_linux_amd64.zip

# Dosyayı taşı
sudo mkdir -p /var/www/pocketbase
sudo mv pocketbase /var/www/pocketbase/
sudo chmod +x /var/www/pocketbase/pocketbase

# Sahiplik ayarla
sudo chown -R www-data:www-data /var/www/pocketbase
```

### 3. İlk PocketBase Admin Oluştur

```bash
cd /var/www/pocketbase
sudo -u www-data ./pocketbase serve

# Tarayıcıda: http://your-server-ip:8090/_/
# Admin hesabı oluştur, sonra Ctrl+C ile durdur
```

### 4. Systemd Service Oluştur

```bash
sudo nano /etc/systemd/system/pocketbase.service
```

İçeriği:

```ini
[Unit]
Description=PocketBase Service
After=network.target

[Service]
Type=simple
User=www-data
Group=www-data
WorkingDirectory=/var/www/pocketbase
ExecStart=/var/www/pocketbase/pocketbase serve --http=127.0.0.1:8090
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
```

Servisi başlat:

```bash
sudo systemctl daemon-reload
sudo systemctl enable pocketbase
sudo systemctl start pocketbase
sudo systemctl status pocketbase
```

### 5. Nginx Yapılandırması

```bash
sudo nano /etc/nginx/sites-available/dasfrc.com
```

İçeriği:

```nginx
server {
    listen 80;
    server_name dasfrc.com www.dasfrc.com;
    
    # Güvenlik headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
    
    # PocketBase API
    location /api/ {
        proxy_pass http://127.0.0.1:8090/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
        client_max_body_size 10M;
    }
    
    # PocketBase Admin Panel
    location /_/ {
        proxy_pass http://127.0.0.1:8090/_/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        
        # Admin panel güvenliği (opsiyonel: IP whitelist)
        # allow YOUR_IP_ADDRESS;
        # deny all;
    }
    
    # Frontend (React SPA)
    location / {
        root /var/www/dashfrc/dist;
        try_files $uri $uri/ /index.html;
        
        # Cache static assets
        location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
            expires 1y;
            add_header Cache-Control "public, immutable";
        }
    }
}
```

Aktivasyon:

```bash
sudo ln -s /etc/nginx/sites-available/dasfrc.com /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

### 6. SSL Sertifikası (Let's Encrypt)

```bash
sudo certbot --nginx -d dasfrc.com -d www.dasfrc.com
```

Sertifika otomatik yenilenecek. Test için:

```bash
sudo certbot renew --dry-run
```

## 📦 Frontend Deployment

### Local'de Build

```bash
# Proje dizinine git
cd d:\dashfrc

# Production build
npm run build

# dist klasörü oluşacak
```

### Sunucuya Upload

**Yöntem 1: SCP**
```bash
scp -r dist/* root@your-server-ip:/var/www/dashfrc/dist/
```

**Yöntem 2: FTP/SFTP**
FileZilla gibi bir tool kullanarak `dist` klasörünü `/var/www/dashfrc/dist/` konumuna yükleyin.

**Yöntem 3: Git**
```bash
# Sunucuda
cd /var/www/dashfrc
git pull origin main
npm install
npm run build
```

## 🔒 Güvenlik

### Firewall (UFW)

```bash
sudo ufw allow 22/tcp   # SSH
sudo ufw allow 80/tcp   # HTTP
sudo ufw allow 443/tcp  # HTTPS
sudo ufw enable
```

### PocketBase Admin Panel Güvenliği

Admin panel'i sadece belirli IP'lerden erişilebilir yapmak için Nginx config'e ekleyin:

```nginx
location /_/ {
    allow YOUR_IP_ADDRESS;
    deny all;
    
    proxy_pass http://127.0.0.1:8090/_/;
    # ... diğer ayarlar
}
```

### Database Backup

```bash
# Otomatik backup script
sudo nano /usr/local/bin/backup-pocketbase.sh
```

İçeriği:

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/pocketbase"
DATE=$(date +%Y%m%d_%H%M%S)
mkdir -p $BACKUP_DIR
cp -r /var/www/pocketbase/pb_data $BACKUP_DIR/pb_data_$DATE
find $BACKUP_DIR -name "pb_data_*" -mtime +7 -delete  # 7 günden eski backupları sil
```

Çalıştırılabilir yap ve cron ekle:

```bash
sudo chmod +x /usr/local/bin/backup-pocketbase.sh
sudo crontab -e

# Her gece 3:00'da backup
0 3 * * * /usr/local/bin/backup-pocketbase.sh
```

## 🧪 Test

```bash
# HTTP -> HTTPS redirect
curl -I http://dasfrc.com

# HTTPS çalışıyor mu?
curl -I https://dasfrc.com

# API health check
curl https://dasfrc.com/api/health

# Frontend çalışıyor mu?
# Tarayıcıda: https://dasfrc.com
```

## 🔄 Güncelleme

### Frontend Güncelleme

```bash
# Local'de
npm run build

# Upload
scp -r dist/* root@server-ip:/var/www/dashfrc/dist/
```

### PocketBase Güncelleme

```bash
# Sunucuda
cd /var/www/pocketbase
sudo systemctl stop pocketbase

# Yeni versiyon indir
wget https://github.com/pocketbase/pocketbase/releases/download/vX.X.X/pocketbase_X.X.X_linux_amd64.zip
unzip pocketbase_X.X.X_linux_amd64.zip
sudo mv pocketbase /var/www/pocketbase/pocketbase
sudo chmod +x /var/www/pocketbase/pocketbase
sudo chown www-data:www-data /var/www/pocketbase/pocketbase

# Servisi başlat
sudo systemctl start pocketbase
```

## 📊 Monitoring

### Logları İzleme

```bash
# PocketBase logs
sudo journalctl -u pocketbase -f

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### System Status

```bash
sudo systemctl status pocketbase
sudo systemctl status nginx
```

## 🆘 Troubleshooting

### PocketBase çalışmıyor

```bash
sudo systemctl status pocketbase
sudo journalctl -u pocketbase --no-pager
```

### 502 Bad Gateway

- PocketBase servisi çalışıyor mu kontrol edin
- Nginx config dosyasında syntax hatası var mı: `sudo nginx -t`

### SSL Sertifika Hatası

```bash
sudo certbot renew --force-renewal
sudo systemctl restart nginx
```

## 📝 Notlar

- Admin panel: `https://dasfrc.com/_/`
- API endpoint: `https://dasfrc.com/api/`
- Database lokasyonu: `/var/www/pocketbase/pb_data/`
- Backup lokasyonu: `/var/backups/pocketbase/`

---

**¡Başarılar!** 🎉

Sorularınız için: [GitHub Issues](https://github.com/yourusername/dashfrc/issues)
