# Panduan Deploy Web App LSP SV IPB (Docker & PostgreSQL)

Panduan ini menjelaskan langkah-langkah untuk melakukan deploy aplikasi web **LSP SV IPB** di server mandiri (Virtual Private Server / Dedicated Server) yang memiliki IP Publik menggunakan **Docker** dan **Docker Compose** dengan database **PostgreSQL**.

---

## 📋 Prasyarat Sistem

Sebelum memulai, pastikan server Anda telah terinstall:
1. **Docker Engine** (Versi 20.10+)
2. **Docker Compose v2** (Sudah termasuk dalam paket instalasi Docker modern)
3. Port **3000** (atau Port **80** / **443** jika ingin mengarahkan langsung ke web publik) telah dibuka di firewall server Anda (UFW / AWS Security Group / GCP Firewall).

---

## 📂 Struktur File Deploy

Proyek ini telah dilengkapi dengan file berikut untuk mempermudah deployment:
* **`Dockerfile`**: Mengonfigurasi container Node.js, melakukan build front-end (Vite) dan back-end bundle (esbuild).
* **`docker-compose.yml`**: Orkestrasi container untuk database PostgreSQL (`db`) dan server web NodeJS (`web`).
* **`entrypoint.sh`**: Script otomatis yang menunggu database siap, melakukan singkronisasi skema tabel lewat Drizzle ORM, lalu menyalakan server produksi.

---

## 🚀 Langkah-Langkah Deployment

### 1. Salin File Proyek ke Server Anda
Kompres file proyek ini menjadi ZIP, atau salin semua folder proyek ke server Anda menggunakan SCP/SFTP:
```bash
# Contoh menggunakan scp
scp -r /path/ke/proyek user@IP_PUBLIK_SERVER:/var/www/lsp-sv-ipb
```

### 2. Hubungkan ke Server Lewat SSH
Masuk ke terminal server Anda:
```bash
ssh user@IP_PUBLIK_SERVER
cd /var/www/lsp-sv-ipb
```

### 3. Sesuaikan Konfigurasi di `docker-compose.yml`
Buka file `docker-compose.yml` menggunakan editor teks (seperti `nano` atau `vim`) untuk menyesuaikan konfigurasi produksi:
```bash
nano docker-compose.yml
```

Beberapa hal penting yang perlu disesuaikan:
* **`POSTGRES_PASSWORD`** & **`SQL_PASSWORD`**: Ganti `mysecurepassword` dengan kata sandi acak yang aman.
* **`ports` pada web**: 
  * Defaultnya `"3000:3000"`.
  * Jika ingin langsung diakses oleh publik tanpa mengetikkan port `:3000` di browser, ubah menjadi `"80:3000"`.
* **`APP_URL`**: Ubah `http://your_public_ip_or_domain` menjadi IP Publik server Anda atau domain yang mengarah ke server Anda (contoh: `http://103.12.34.56` atau `https://lsp.sv.ipb.ac.id`).
* **`GEMINI_API_KEY`**: Masukkan API Key Gemini jika Anda menggunakan fitur AI Studio di server ini.

Simpan perubahan (`Ctrl+O` lalu `Enter`, kemudian keluar dengan `Ctrl+X` pada nano).

### 4. Jalankan Docker Compose
Jalankan perintah berikut untuk mengunduh image, membuild container, dan menyalakannya di latar belakang (*detached mode*):
```bash
docker compose up --build -d
```

### 5. Verifikasi Deployment
Anda dapat memantau proses migrasi database dan penyalaan server dengan membaca logs container:
```bash
docker compose logs -f
```

Jika berhasil, Anda akan melihat output log seperti ini:
```text
lsp_web  | Menunggu database PostgreSQL di db:5432...
lsp_web  | Database siap! Menjalankan migrasi skema...
lsp_web  | Skema database berhasil disinkronkan!
lsp_web  | Memulai server Node.js dalam mode produksi...
lsp_web  | Server running on port 3000 (http://localhost:3000)
```

Sekarang, buka browser Anda dan akses:
`http://IP_PUBLIK_SERVER` (jika menggunakan port 80) atau `http://IP_PUBLIK_SERVER:3000`.

---

## 🛠️ Perintah Administratif Bermanfaat

### Menghentikan Aplikasi
```bash
docker compose down
```

### Mematikan Aplikasi Sekaligus Menghapus Data Database (Hati-hati!)
```bash
docker compose down -v
```

### Melihat Status Container yang Sedang Berjalan
```bash
docker compose ps
```

### Masuk ke Dalam Shell Container Database PostgreSQL
Jika Anda ingin memeriksa tabel langsung melalui CLI Postgres (`psql`):
```bash
docker compose exec db psql -U lsp_user -d lsp_sv_ipb
```
Di dalam psql, Anda bisa melihat tabel dengan mengetik `\dt`.
