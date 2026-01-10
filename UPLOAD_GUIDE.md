# DashFRC Frontend Upload Rehberi

## 📁 Build Tamamlandı!

Build başarılı, dosyalar `d:\dashfrc\dist` klasöründe hazır.

## 🚀 Sunucuya Yükleme Yöntemleri

### ✅ Yöntem 1: WinSCP (EN KOLAY - ÖNERİLEN)

1. **WinSCP'yi İndirin**: https://winscp.net/eng/download.php

2. **Bağlantı Ayarları**:
   - File protokol: `SFTP`
   - Host name: `193.35.154.138`
   - Port number: `22`
   - User name: `root` (veya sunucunuzun kullanıcı adı)
   - Password: (sunucu şifreniz)

3. **Bağlan** ve sol tarafta:
   ```
d:\dashfrc\dist
   ```

4. **Sağ tarafta** (sunucuda) şu klasörü oluşturun:
   ```
   /var/www/dashfrc/
   ```

5. **dist klasörünün içindeki tüm dosyaları** sürükleyip `/var/www/dashfrc/dist/` içine atın

---

### Yöntem 2: PowerShell ile SCP (Hızlı)

PowerShell'de (d:\dashfrc klasöründe):

```powershell
# Sunucuya yükle (şifre soracak)
scp -r dist root@193.35.154.138:/tmp/

# SSH ile bağlan
ssh root@193.35.154.138

# Sunucuda taşı
sudo mkdir -p /var/www/dashfrc
sudo rm -rf /var/www/dashfrc/dist
sudo mv /tmp/dist /var/www/dashfrc/
sudo chown -R www-data:www-data /var/www/dashfrc
exit
```

---

### Yöntem 3: SSH + wget (Sunucu tarafında)

1. GitHub'a push edin
2. SSH ile sunucuya bağlanın:
   ```bash
   cd /var/www
   git clone https://github.com/USERNAME/dashfrc.git
   cd dashfrc
   npm install
   npm run build
   ```

---

## ✅ Yükleme Sonrası Kontrol

SSH'da:
```bash
# Dosyaları kontrol et
ls -la /var/www/dashfrc/dist/

# İzinleri düzelt
sudo chown -R www-data:www-data /var/www/dashfrc
```

**index.html görmeli + assets klasörü olmalı!**

---

**Hangi yöntemi tercih edersiniz?** WinSCP en kolay yöntem!
