# CHECKLIST DEPLOYMENT VPS HOSTINGER

**Dokumen:** Deployment Production  
**Proyek:** PhillyoGo  
**Infrastruktur:** Ubuntu 24.04 LTS, Docker, Docker Compose, MySQL 8, Node.js, Caddy/Nginx, Cloudflare DNS, Cloudflare Pages  
**Versi:** 1.0  
**Status:** Siap digunakan  

---

## A. Informasi Produksi

### A1. Inventaris

- [ ] Nama aplikasi: PhillyoGo
- [ ] Nama domain utama ditentukan
- [ ] Nama subdomain frontend ditentukan
- [ ] Nama subdomain backend ditentukan
- [ ] Contoh domain frontend: `________________`
- [ ] Contoh domain backend: `api.________________`
- [ ] IP IPv4 VPS dicatat
- [ ] IPv6 VPS dicatat atau dinonaktifkan
- [ ] Lokasi data center VPS ditentukan
- [ ] Provider VPS: Hostinger
- [ ] OS: Ubuntu Server 24.04 LTS
- [ ] Spesifikasi CPU dicatat
- [ ] Spesifikasi RAM dicatat
- [ ] Kapasitas disk dicatat
- [ ] Kapasitas bandwidth dicatat
- [ ] Network port speed dicatat
- [ ] Tanggal masa aktif VPS dicatat
- [ ] Tanggal masa aktif domain dicatat
- [ ] Tanggal perpanjangan sertifikat dicatat
- [ ] Resource owner ditentukan
- [ ] Technical owner ditentukan
- [ ] Backup owner ditentukan
- [ ] Security owner ditentukan
- [ ] Deployment owner ditentukan
- [ ] Incident owner ditentukan
- [ ] Emergency contact ditentukan

### A2. Kapasitas Awal

- [ ] Estimasi pengguna aktif ditentukan
- [ ] Estimasi jumlah sekolah ditentukan
- [ ] Estimasi jumlah guru ditentukan
- [ ] Estimasi jumlah siswa ditentukan
- [ ] Estimasi jumlah room aktif ditentukan
- [ ] Estimasi jumlah game session aktif ditentukan
- [ ] Estimasi peserta per sesi ditentukan
- [ ] Estimasi peserta bersamaan ditentukan
- [ ] Estimasi ukuran database awal ditentukan
- [ ] Estimasi pertumbuhan bulanan ditentukan
- [ ] Batas RAM minimum ditentukan
- [ ] Batas disk minimum ditentukan
- [ ] Batas CPU minimum ditentukan
- [ ] Batas connection MySQL ditentukan
- [ ] Batas connection pool ditentukan
- [ ] Ambang scale-up CPU ditentukan
- [ ] Ambang scale-up RAM ditentukan
- [ ] Ambang scale-up disk ditentukan
- [ ] Ambang scale-up bandwidth ditentukan
- [ ] RTO ditentukan
- [ ] RPO ditentukan
- [ ] Maintenance window ditentukan

---

## B. Akun dan Keamanan Identitas

### B1. Hostinger

- [ ] Akun Hostinger dibuat
- [ ] Nama pengguna administrator dicatat
- [ ] Email pemulihan dicatat
- [ ] Nomor pemulihan dicatat
- [ ] Password kuat dibentuk
- [ ] Two-factor authentication aktif
- [ ] Recovery code disimpan aman
- [ ] Device trusted ditinjau
- [ ] Riwayat login ditinjau
- [ ] Notifikasi login aktif
- [ ] Billing aktif
- [ ] Auto-renew domain aktif
- [ ] Auto-renew VPS aktif
- [ ] Invoice tersedia
- [ ] Snapshot VPS tersedia
- [ ] Console recovery Hostinger tersedia
- [ ] Firewall panel Hostinger tersedia
- [ ] Monitoring panel Hostinger tersedia

### B2. Cloudflare

- [ ] Akun Cloudflare dibuat
- [ ] Email organisasi dicatat
- [ ] Password kuat dibentuk
- [ ] Two-factor authentication aktif
- [ ] Recovery code disimpan aman
- [ ] API token deployment dibuat
- [ ] API token dibatasi pada resource yang diperlukan
- [ ] API token dibatasi pada izin yang diperlukan
- [ ] API token memiliki masa berlaku
- [ ] API token tidak disimpan di repository
- [ ] API token tidak ditampilkan pada frontend
- [ ] Audit log Cloudflare tersedia

### B3. GitHub

- [ ] Repository source ditetapkan
- [ ] Two-factor authentication aktif
- [ ] Branch production ditetapkan
- [ ] Branch protection aktif
- [ ] Pull request review aktif
- [ ] Tag release tersedia
- [ ] Deploy key dibatasi
- [ ] Personal access token dibatasi
- [ ] GitHub Actions secret tersedia jika digunakan
- [ ] Secret tidak tersimpan pada source
- [ ] Secret tidak muncul pada Git history
- [ ] Secret yang bocor dicabut

---

## C. Pembuatan VPS

- [ ] VPS Hostinger dibuat
- [ ] OS Ubuntu Server 24.04 LTS dipilih
- [ ] SSH public key ditambahkan
- [ ] Password root awal diputar
- [ ] Password root disimpan pada password manager
- [ ] SSH root login dinonaktifkan
- [ ] Password SSH authentication dinonaktifkan
- [ ] Public-key authentication aktif
- [ ] User non-root dibuat
- [ ] User non-root memiliki sudo
- [ ] User deployment dibuat
- [ ] User container dibuat
- [ ] Login SSH diuji
- [ ] Console recovery diuji
- [ ] Timezone diset ke `Asia/Jakarta`
- [ ] NTP diset aktif
- [ ] Hostname VPS ditetapkan
- [ ] `/etc/hostname` diperbarui
- [ ] `/etc/hosts` diperbarui
- [ ] Locale ditinjau
- [ ] Package index diperbarui
- [ ] OS diperbarui
- [ ] OS diupgrade
- [ ] Automatic security update aktif
- [ ] Kernel reboot pending ditinjau
- [ ] Reboot awal selesai
- [ ] SSH kembali tersedia setelah reboot

---

## D. Hardening Ubuntu

- [ ] Login root tidak tersedia
- [ ] SSH key hanya milik administrator
- [ ] `PermitRootLogin no`
- [ ] `PasswordAuthentication no`
- [ ] `PubkeyAuthentication yes`
- [ ] Port SSH ditinjau
- [ ] SSH idle timeout ditinjau
- [ ] SSH login banner dikonfigurasi
- [ ] SSH MaxAuthTries dibatasi
- [ ] SSH AllowUsers dibatasi
- [ ] Fail2ban terpasang
- [ ] Fail2ban jail SSH aktif
- [ ] Fail2ban ban time ditentukan
- [ ] Fail2ban find time ditentukan
- [ ] Fail2ban max retry ditentukan
- [ ] UFW terpasang
- [ ] UFW aktif
- [ ] Default incoming policy `deny`
- [ ] Default outgoing policy `allow`
- [ ] Port 22/tcp terbuka
- [ ] Port 80/tcp terbuka
- [ ] Port 443/tcp terbuka
- [ ] Port 3306/tcp tertutup
- [ ] Port 33060/tcp tertutup
- [ ] Port Docker management tertutup
- [ ] Port SSH dibatasi panel Hostinger
- [ ] Port SSH dibatasi IP jika memungkinkan
- [ ] Hostinger firewall sinkron dengan UFW
- [ ] IPv6 firewall dikonfigurasi
- [ ] `sudo` digunakan untuk perubahan system
- [ ] User service tidak memiliki shell login
- [ ] Aplikasi tidak berjalan sebagai root
- [ ] Audit log autentikasi aktif
- [ ] Audit log sudo aktif

---

## E. Domain dan DNS Cloudflare

- [ ] Domain terdaftar aktif
- [ ] Domain menggunakan nameserver Cloudflare
- [ ] Nameserver Hostinger tidak lagi digunakan
- [ ] Zona DNS Cloudflare terverifikasi
- [ ] A record frontend dibuat
- [ ] CNAME frontend ke Cloudflare Pages dibuat
- [ ] A record backend dibuat
- [ ] A record backend mengarah ke IPv4 VPS
- [ ] Subdomain backend tidak mengarah ke MySQL
- [ ] Proxy status backend ditentukan
- [ ] Proxy status frontend ditentukan
- [ ] DNS TTL ditentukan
- [ ] Record lama dicatat
- [ ] Record lama diuji
- [ ] Record rollback disiapkan
- [ ] A record root domain dibuat
- [ ] CNAME `www` dibuat
- [ ] Redirect root ke `www` dibuat
- [ ] Redirect `www` ke root dibuat
- [ ] Redirect HTTP ke HTTPS dibuat
- [ ] SSL/TLS mode `Full (Strict)` aktif
- [ ] Always Use HTTPS aktif
- [ ] Automatic HTTPS Rewrites aktif
- [ ] Minimum TLS ditetapkan minimal TLS 1.2
- [ ] HSTS aktif setelah HTTPS stabil
- [ ] WAF aktif
- [ ] Bot Fight Mode ditinjau
- [ ] Managed rules aktif
- [ ] Firewall rule backend ditinjau
- [ ] Rate limiting API dipertimbangkan
- [ ] Rate limiting login dipertimbangkan
- [ ] Cloudflare Origin Rule ditinjau
- [ ] Cloudflare Access tidak menghalangi API publik bila diperlukan
- [ ] DNS-only mode dicoba saat setup sertifikat
- [ ] Proxy mode kembali aktif setelah HTTPS stabil
- [ ] DNS resolution diuji dari beberapa lokasi
- [ ] Origin IP tidak dibocorkan melalui record lama
- [ ] Origin IP tidak dibocorkan melalui mail atau staging record

---

## F. Cloudflare Pages Frontend

- [ ] Project Cloudflare Pages dibuat
- [ ] Repository GitHub terhubung
- [ ] Branch production ditetapkan
- [ ] Framework preset `Vite` dipilih
- [ ] Build command `npm run build` ditetapkan
- [ ] Build output `dist` ditetapkan
- [ ] Root directory frontend ditetapkan
- [ ] Node.js version production ditetapkan
- [ ] Dependency install berhasil
- [ ] Build production berhasil
- [ ] `VITE_API_URL` diset
- [ ] `VITE_SOCKET_URL` diset
- [ ] Variabel Preview diset
- [ ] Variabel Production diset
- [ ] Custom domain frontend ditambahkan
- [ ] Custom domain frontend aktif
- [ ] HTTPS frontend aktif
- [ ] Deployment terbaru berhasil
- [ ] Preview deployment tersedia
- [ ] Deployment rollback tersedia
- [ ] Deployment change log tersedia
- [ ] Static asset cache berjalan
- [ ] SPA routing dikonfigurasi
- [ ] `_redirects` dikonfigurasi jika diperlukan
- [ ] `_headers` dikonfigurasi jika diperlukan
- [ ] Header security dikonfigurasi
- [ ] Secret tidak dimasukkan ke variabel `VITE_*`

---

## G. Docker Engine

- [ ] Docker Engine terpasang
- [ ] Docker Compose plugin terpasang
- [ ] Versi Docker dicatat
- [ ] Versi Docker Compose dicatat
- [ ] Docker daemon aktif
- [ ] Docker daemon aktif saat boot
- [ ] Docker storage driver ditinjau
- [ ] Docker log driver ditinjau
- [ ] Docker log rotation aktif
- [ ] Docker group dibatasi
- [ ] User VPS memiliki akses Docker jika diperlukan
- [ ] Docker socket permission ditinjau
- [ ] Docker network bridge ditinjau
- [ ] Docker network production dibuat
- [ ] Docker network MySQL dibuat
- [ ] Container dapat berkomunikasi melalui network
- [ ] Container tidak publish MySQL ke host
- [ ] Container tidak publish Docker socket
- [ ] Resource limit CPU ditinjau
- [ ] Resource limit memory ditinjau
- [ ] Restart policy `unless-stopped` ditinjau
- [ ] Docker health check aktif
- [ ] Docker disk usage dipantau
- [ ] Docker prune dijadwalkan
- [ ] Docker prune tidak menghapus volume
- [ ] Docker image tidak memakai tag `latest`
- [ ] Versi Node.js pin ditentukan
- [ ] Versi MySQL pin ditentukan
- [ ] Versi reverse proxy pin ditentukan
- [ ] Compose production tersimpan aman

---

## H. Docker Compose

- [ ] `docker-compose.yml` production dibuat
- [ ] Service `mysql` ditambahkan
- [ ] Service `backend` ditambahkan
- [ ] Service `reverse-proxy` ditambahkan jika diperlukan
- [ ] Network internal dibuat
- [ ] MySQL volume dibuat
- [ ] Backend bind ke `127.0.0.1:3000`
- [ ] MySQL tidak bind ke `0.0.0.0`
- [ ] MySQL tidak bind ke port host
- [ ] Backend dependensi terhadap MySQL ditentukan
- [ ] Health condition MySQL ditentukan
- [ ] Restart policy setiap service ditentukan
- [ ] Environment file backend ditentukan
- [ ] Environment file MySQL ditentukan
- [ ] Secret tidak ditulis langsung dalam Compose
- [ ] Volume data MySQL disiapkan
- [ ] Volume backup disiapkan
- [ ] Volume config reverse proxy disiapkan
- [ ] Volume config tidak dipublish
- [ ] Compose version tidak menggunakan deprecated field
- [ ] `docker compose config` berhasil
- [ ] `docker compose build` berhasil
- [ ] `docker compose up -d` berhasil
- [ ] `docker compose ps` berhasil
- [ ] Container sehat
- [ ] Container restart tidak terus-menerus
- [ ] Compose dapat ditarik dari repository aman

---

## I. Dockerfile Backend

- [ ] Base image Node.js 22 ditinjau
- [ ] Alpine atau Debian ditetapkan
- [ ] Package lock dipakai
- [ ] `npm ci --omit=dev` dipakai untuk production
- [ ] `src` dicopy ke image
- [ ] `database/migrations` dicopy ke image
- [ ] Sertifikat CA dicopy hanya jika diperlukan
- [ ] `node_modules` tidak dicopy dari host
- [ ] `tests` tidak dicopy ke image
- [ ] `.env` tidak dicopy ke image
- [ ] `logs` tidak dicopy ke image
- [ ] `coverage` tidak dicopy ke image
- [ ] `.git` tidak dicopy ke image
- [ ] `working directory` ditentukan
- [ ] Port 3000 ditentukan
- [ ] Non-root user ditentukan
- [ ] Non-root user memiliki akses source
- [ ] Startup migration dipindahkan ke proses deployment
- [ ] Startup migration tidak berjalan diam-diam saat container start
- [ ] Migration gagal tidak dianggap sukses
- [ ] Backend berhenti jika migration wajib gagal
- [ ] Healthcheck ditambahkan
- [ ] Graceful shutdown ditinjau
- [ ] Image build berhasil
- [ ] Image tidak berisi secret
- [ ] Image tidak berisi environment production
- [ ] Docker image dicatat
- [ ] Docker image digest dicatat

---

## J. Reverse Proxy

- [ ] Caddy atau Nginx dipilih
- [ ] Reverse proxy terpasang
- [ ] Reverse proxy menjalankan service produksi
- [ ] Reverse proxy aktif saat boot
- [ ] Domain API ditentukan
- [ ] Domain API mengarah ke VPS
- [ ] Reverse proxy mengarah ke backend
- [ ] Backend bind internal `127.0.0.1:3000`
- [ ] HTTP redirect ke HTTPS aktif
- [ ] TLS certificate origin tersedia
- [ ] ACME atau DNS challenge tersedia
- [ ] Auto-renew sertifikat aktif
- [ ] Renew log tersedia
- [ ] TLS expiry dipantau
- [ ] TLS minimum 1.2
- [ ] TLS 1.3 tersedia
- [ ] HSTS dikonfigurasi
- [ ] Security header dikonfigurasi
- [ ] Server version disembunyikan
- [ ] Request size dibatasi
- [ ] Upload size dibatasi
- [ ] Timeout backend ditentukan
- [ ] Timeout Socket.IO ditentukan
- [ ] WebSocket upgrade aktif
- [ ] Proxy header WebSocket aktif
- [ ] Forwarded IP dikonfigurasi
- [ ] Cloudflare real IP trust dikonfigurasi
- [ ] Caddy/Nginx access log aktif
- [ ] Caddy/Nginx error log aktif
- [ ] Log rotation aktif
- [ ] Gzip atau Brotli aktif
- [ ] Buffer size ditinjau
- [ ] Health endpoint dapat diakses
- [ ] Health endpoint tidak mengungkap secret
- [ ] HTTP health check berhasil
- [ ] HTTPS health check berhasil
- [ ] Socket.IO health check berhasil
- [ ] Reverse proxy dapat restart tanpa data hilang

---

## K. Environment Backend

### K1. Penyimpanan Secret

- [ ] Direktori `/etc/phillyogo` dibuat
- [ ] File `/etc/phillyogo/backend.env` dibuat
- [ ] File env permission `600`
- [ ] File env owner `root:root` atau service owner
- [ ] File env tidak dapat dibaca user lain
- [ ] File env tidak masuk Git
- [ ] File env tidak masuk Docker image
- [ ] File env tidak masuk build logs
- [ ] Backup file env terenkripsi
- [ ] Backup file env terpisah dari database
- [ ] Password manager organisasi tersedia

### K2. Variabel Runtime

- [ ] `NODE_ENV=production`
- [ ] `PORT=3000`
- [ ] `API_PREFIX=/api/v1`
- [ ] `REFRESH_COOKIE_NAME=phillyogo_refresh`
- [ ] `RETENTION_DAYS=30`
- [ ] `FRONTEND_URL` ditentukan
- [ ] `FRONTEND_URLS=https://piscall.com` (production origin saja)
- [ ] `JWT_ACCESS_EXPIRES_IN=2h`
- [ ] `JWT_REFRESH_EXPIRES_IN=30d`
- [ ] `DB_HOST=mysql`
- [ ] `DB_PORT=3306`
- [ ] `DB_NAME=phillyogo`
- [ ] `DB_USER=phillyogo`
- [ ] `DB_PASSWORD` kuat
- [ ] `DB_SSL=false`
- [ ] `DB_CONNECTION_LIMIT=5`
- [ ] `DB_SLOW_QUERY_MS=500`
- [ ] `JWT_ACCESS_SECRET` kuat
- [ ] `JWT_REFRESH_SECRET` kuat
- [ ] `ROOM_SESSION_TTL_HOURS` ditinjau
- [ ] Tidak ada variabel `SEED_*` pada environment production

### K3. Pembuatan Secret

- [ ] Secret JWT dibuat dengan `openssl rand -hex 48`
- [ ] Access secret berbeda dari refresh secret
- [ ] Secret tidak menggunakan nilai repository
- [ ] Secret tidak menggunakan nama organisasi
- [ ] Secret tidak menggunakan tanggal lahir
- [ ] Secret tidak menggunakan kalimat umum
- [ ] Database password berbeda dari password VPS
- [ ] Database password berbeda dari password JWT
- [ ] Seed password berbeda dari password admin produksi
- [ ] Secret diputar setelah provisioning
- [ ] Jadwal rotasi secret ditentukan

---

## L. MySQL 8

### L1. Container dan Storage

- [ ] Image MySQL 8 dipilih
- [ ] Versi MySQL 8 pin ditentukan
- [ ] Architecture image sesuai VPS
- [ ] Volume MySQL dibuat
- [ ] Volume MySQL berada pada storage produksi
- [ ] Free disk untuk MySQL diperiksa
- [ ] Inodes disk diperiksa
- [ ] MySQL data directory ditentukan
- [ ] Backup directory ditentukan
- [ ] Container restart policy aktif
- [ ] Container health check aktif
- [ ] Container tidak expose port host
- [ ] Container hanya terhubung ke internal network
- [ ] Container tidak dapat diakses internet
- [ ] UFW MySQL port tertutup
- [ ] MySQL resource limit ditentukan
- [ ] MySQL memory limit ditentukan
- [ ] MySQL CPU limit ditentukan
- [ ] Disk I/O limit ditinjau

### L2. Database

- [ ] Database `phillyogo` dibuat
- [ ] Character set `utf8mb4`
- [ ] Collation ditentukan
- [ ] Engine table `InnoDB`
- [ ] Foreign key aktif
- [ ] SQL mode ditentukan
- [ ] Timezone set
- [ ] Default timezone diset `Asia/Jakarta` bila sesuai aplikasi
- [ ] User `phillyogo` dibuat
- [ ] User backend bukan root
- [ ] User backend dibatasi pada database
- [ ] Password backend kuat
- [ ] Root password kuat
- [ ] Root remote login dinonaktifkan
- [ ] Root hanya localhost/container lokal
- [ ] Anonymous user MySQL dihapus
- [ ] Test database dihapus
- [ ] User backup terpisah dibuat
- [ ] User backup hanya memiliki hak dump
- [ ] Connection limit database ditinjau
- [ ] Max packet size ditinjau
- [ ] Lock timeout ditinjau
- [ ] Slow query log aktif
- [ ] Slow query threshold ditinjau
- [ ] General query log dimatikan
- [ ] Binary log ditinjau
- [ ] Binary log retention ditinjau
- [ ] MySQL audit log ditinjau bila diperlukan

### L3. Migration

- [ ] Migration `001_initial_schema.sql`
- [ ] Migration `002_student_enrollment_model.sql`
- [ ] Migration `003_class_uniqueness.sql`
- [ ] Migration `004_participant_student.sql`
- [ ] Migration `005_unique_active_student_year.sql`
- [ ] Migration `006_allow_class_identity_across_years.sql`
- [ ] Migration `007_teacher_nip.sql`
- [ ] Migration `008_group_leader.sql`
- [ ] Migration `009_backfill_group_leaders.sql`
- [ ] Migration `010_performance_indexes.sql`
- [ ] Tabel `schema_migrations` tersedia
- [ ] Nama migration tercatat
- [ ] Urutan migration valid
- [ ] Migration berhasil pada database kosong
- [ ] Migration berhasil pada database staging
- [ ] Migration berhasil pada database production
- [ ] Migration dapat dijalankan berulang
- [ ] Migration rollback disiapkan
- [ ] Backup sebelum migration tersedia
- [ ] Migration tidak dijalankan dua kali
- [ ] Startup container tidak mengulang migration
- [ ] Migration track tidak rusak
- [ ] Constraint production tersedia
- [ ] Index production tersedia
- [ ] Schema final dibandingkan dengan ERD

---

## M. Migrasi dari Aiven

- [ ] Aiven instance lama ditinjau
- [ ] Versi MySQL Aiven dicatat
- [ ] Kredensial Aiven disimpan aman
- [ ] SSL CA Aiven tersedia untuk backup
- [ ] Backup logical database dibuat
- [ ] Backup dump disimpan terenkripsi
- [ ] Backup dump disimpan terpisah dari VPS
- [ ] Jumlah table sebelum migration dicatat
- [ ] Jumlah row table sebelum migration dicatat
- [ ] Schema sebelum migration dicatat
- [ ] Migration version sebelum migration dicatat
- [ ] Database staging dibentuk
- [ ] Dump diimport ke database staging
- [ ] Character set staging divalidasi
- [ ] Foreign key staging divalidasi
- [ ] Index staging divalidasi
- [ ] Data staging diperiksa
- [ ] Application staging berhasil
- [ ] Database production dibentuk
- [ ] Dump production diimport
- [ ] Migration production dijalankan
- [ ] Jumlah table staging dan production dibandingkan
- [ ] Jumlah row staging dan production dibandingkan
- [ ] Data admin kritis dibandingkan
- [ ] Data sekolah kritis dibandingkan
- [ ] Data siswa kritis dibandingkan
- [ ] Data game session kritis dibandingkan
- [ ] Data group kritis dibandingkan
- [ ] Data turn kritis dibandingkan
- [ ] Integrity foreign key diperiksa
- [ ] Integrity unique constraint diperiksa
- [ ] Backup production tersedia sebelum cutover
- [ ] Rollback ke Aiven tersedia
- [ ] DNS tidak dialihkan sebelum validasi
- [ ] Backend tidak dialihkan sebelum validasi
- [ ] Password Aiven dicabut setelah cutover
- [ ] Billing Aiven dihentikan setelah periode stabil
- [ ] Aiven lama dihapus setelah retention policy

---

## N. Migrasi dari Back4App

- [ ] Deployment Back4App dicatat
- [ ] Environment Back4App dicatat
- [ ] Endpoint Back4App lama dicatat
- [ ] Secret Back4App dicatat aman
- [ ] Deployment lama tetap hidup untuk rollback
- [ ] VPS backend diuji
- [ ] VPS backend lewat HTTPS diuji
- [ ] VPS backend lewat domain API diuji
- [ ] VPS backend tidak tergantung Back4App
- [ ] JWT diuji pada VPS
- [ ] Refresh token diuji pada VPS
- [ ] Socket.IO diuji pada VPS
- [ ] CORS diuji pada VPS
- [ ] Frontend dialihkan bertahap
- [ ] Cache browser lama diuji
- [ ] Local storage endpoint lama dikosongkan bila diperlukan
- [ ] Endpoint lama dapat dikembalikan
- [ ] Cutover berhasil
- [ ] Backend lama dihentikan
- [ ] Deployment Back4App lama dihapus
- [ ] Billing Back4App dihentikan
- [ ] Secret Back4App lama dicabut
- [ ] Back4App tidak digunakan sebagai fallback permanen

---

## O. Konfigurasi Frontend

- [ ] `VITE_API_URL=https://api.domainmu.com/api/v1`
- [ ] `VITE_SOCKET_URL=https://api.domainmu.com/game`
- [ ] Tidak ada `VITE_*` berisi database password
- [ ] Tidak ada `VITE_*` berisi JWT secret
- [ ] Tidak ada `VITE_*` berisi seed password
- [ ] API URL tidak memiliki slash ganda
- [ ] Socket URL tidak memiliki slash ganda
- [ ] Production environment sudah diset
- [ ] Preview environment sudah diset
- [ ] Build production berhasil
- [ ] Frontend production membuka domain resmi
- [ ] Frontend production terhubung ke backend produksi
- [ ] Login production berhasil
- [ ] Refresh token production berhasil
- [ ] Logout production berhasil
- [ ] Socket production berhasil
- [ ] Mixed content tidak ada
- [ ] HTTPS resource tidak ada yang HTTP
- [ ] Browser mobile berhasil
- [ ] Browser desktop berhasil
- [ ] Chrome berhasil
- [ ] Firefox berhasil
- [ ] Edge berhasil
- [ ] Safari berhasil jika tersedia

---

## P. Backend Application

### P1. Dependency dan Build

- [ ] Node.js 22 production aktif
- [ ] `npm ci` berhasil
- [ ] `package-lock.json` commit
- [ ] Dependency vulnerability diperiksa
- [ ] Dependency obsolete diperiksa
- [ ] License dependency diperiksa
- [ ] Build backend berhasil
- [ ] Start backend berhasil
- [ ] Migration script tersedia
- [ ] Seed script tersedia
- [ ] Cleanup script tersedia
- [ ] API test script tersedia
- [ ] Socket test script tersedia

### P2. Runtime

- [ ] Express aktif
- [ ] Socket.IO aktif
- [ ] Helmet aktif
- [ ] CORS aktif
- [ ] Cookie parser aktif
- [ ] Multer aktif jika diperlukan
- [ ] Zod validation aktif
- [ ] JWT access aktif
- [ ] JWT refresh aktif
- [ ] MySQL pool aktif
- [ ] Graceful shutdown aktif
- [ ] Database connection ditutup saat shutdown
- [ ] Socket server ditutup saat shutdown
- [ ] HTTP server ditutup saat shutdown
- [ ] SIGTERM ditangani
- [ ] SIGINT ditangani
- [ ] `PORT` production benar
- [ ] `API_PREFIX` production benar
- [ ] Trust proxy dikonfigurasi
- [ ] Cloudflare IP dikenali sebagai proxy
- [ ] IP asli tersedia pada aplikasi
- [ ] Rate limiter aktif
- [ ] Request payload limit aktif
- [ ] URL encoded payload limit aktif
- [ ] Request timeout aktif
- [ ] Database timeout aktif
- [ ] Socket timeout aktif
- [ ] Error stack tidak ditampilkan
- [ ] Database detail tidak ditampilkan
- [ ] Secret tidak ditampilkan
- [ ] Health endpoint aktif

### P3. Data and Access

- [ ] Login Super Admin berhasil
- [ ] Login Admin berhasil
- [ ] Login Guru berhasil
- [ ] Login Peserta berhasil
- [ ] Logout berhasil
- [ ] Refresh token berhasil
- [ ] Access expiry berhasil
- [ ] Refresh expiry berhasil
- [ ] Password hash aktif
- [ ] bcrypt rounds production ditinjau
- [ ] Role authorization aktif
- [ ] Object authorization aktif
- [ ] School isolation aktif
- [ ] Class isolation aktif
- [ ] Room isolation aktif
- [ ] Session isolation aktif
- [ ] Group isolation aktif
- [ ] Cross-school access diblokir
- [ ] Cross-class access diblokir
- [ ] Cross-room access diblokir
- [ ] Cross-session access diblokir
- [ ] Cross-group access diblokir
- [ ] Login brute force dibatasi
- [ ] Password reset dibatasi
- [ ] Participant registration dibatasi
- [ ] Room join dibatasi
- [ ] Group join dibatasi
- [ ] Public submit dibatasi
- [ ] Admin route dibatasi
- [ ] Super Admin route dibatasi

---

## Q. Pengujian API

- [ ] Base URL production ditentukan
- [ ] Test user production atau staging ditentukan
- [ ] Test school dibuat
- [ ] Test admin dibuat
- [ ] Test teacher dibuat
- [ ] Test student dibuat
- [ ] Test class dibuat
- [ ] Test topic dibuat
- [ ] Test room dibuat
- [ ] Test game session dibuat
- [ ] Test participant dibuat
- [ ] Test group dibuat
- [ ] Test turn dibuat
- [ ] Authentication berhasil
- [ ] Super Admin dashboard berhasil
- [ ] Admin dashboard berhasil
- [ ] Teacher dashboard berhasil
- [ ] CRUD school berhasil
- [ ] CRUD class berhasil
- [ ] CRUD teacher berhasil
- [ ] CRUD student berhasil
- [ ] CRUD topic berhasil
- [ ] CRUD room berhasil
- [ ] CRUD game session berhasil
- [ ] Participant registration berhasil
- [ ] Room join berhasil
- [ ] Game start berhasil
- [ ] Group assignment berhasil
- [ ] Leader assignment berhasil
- [ ] Turn reveal berhasil
- [ ] Turn complete berhasil
- [ ] Game pause berhasil
- [ ] Game resume berhasil
- [ ] Game finish berhasil
- [ ] Teacher history berhasil
- [ ] Session history berhasil
- [ ] Retention cleanup berhasil
- [ ] Operational cleanup berhasil
- [ ] Invalid request ditolak
- [ ] Unauthorized request ditolak
- [ ] Forbidden request ditolak
- [ ] Missing parameter ditolak
- [ ] Invalid ID ditolak
- [ ] Duplicate submit ditolak
- [ ] Duplicate participant dicegah
- [ ] Database parameterized query aktif
- [ ] SQL injection test berhasil
- [ ] XSS test berhasil
- [ ] CSRF test berhasil
- [ ] Broken authorization test berhasil
- [ ] Upload type test berhasil
- [ ] Upload size test berhasil
- [ ] Upload filename test berhasil
- [ ] Upload cleanup test berhasil
- [ ] Rate limit test berhasil
- [ ] CORS test berhasil

---

## R. Pengujian Socket.IO

- [ ] Socket namespace `/game` aktif
- [ ] Socket connection berhasil
- [ ] Socket authentication berhasil
- [ ] Socket invalid token ditolak
- [ ] Teacher join room berhasil
- [ ] Participant join room berhasil
- [ ] Group join room berhasil
- [ ] State snapshot berhasil
- [ ] State version berhasil
- [ ] Realtime broadcast berhasil
- [ ] Realtime state update berhasil
- [ ] Realtime turn update berhasil
- [ ] Realtime group update berhasil
- [ ] Realtime leader update berhasil
- [ ] Reconnect berhasil
- [ ] Duplicate reconnect ditangani
- [ ] Socket disconnect ditangani
- [ ] Invalid payload ditangani
- [ ] Unauthorized event ditolak
- [ ] Cross-session event diblokir
- [ ] Cross-group event diblokir
- [ ] WebSocket proxy aktif
- [ ] Long polling fallback aktif jika digunakan
- [ ] Socket origin dapat diakses production
- [ ] Socket HTTPS berhasil
- [ ] Socket latency dicatat
- [ ] Socket rate limit ditinjau
- [ ] Socket memory leak diuji

---

## S. Pengujian Database

- [ ] Database read berhasil
- [ ] Database write berhasil
- [ ] Database update berhasil
- [ ] Database delete berhasil
- [ ] Transaction commit berhasil
- [ ] Transaction rollback berhasil
- [ ] Concurrent read berhasil
- [ ] Concurrent write berhasil
- [ ] Duplicate insert dicegah
- [ ] Duplicate unique index dicegah
- [ ] Foreign key enforcement aktif
- [ ] Cascade delete ditinjau
- [ ] Restrict delete ditinjau
- [ ] Lock timeout berhasil
- [ ] Deadlock recovery berhasil
- [ ] Connection pool limit berhasil
- [ ] Connection pool release berhasil
- [ ] Slow query diperiksa
- [ ] Missing index diperiksa
- [ ] Schema mismatch diperiksa
- [ ] Migration mismatch diperiksa
- [ ] Database outage ditangani
- [ ] Backend retry ditinjau
- [ ] Backend tidak kehilangan transaksi
- [ ] Data invalid tidak tersimpan
- [ ] Null behavior ditinjau
- [ ] UTF-8 data berhasil
- [ ] Emoji data berhasil
- [ ] Character apostrophe berhasil
- [ ] Character Indonesian berhasil

---

## T. Pengujian Resilience

- [ ] Backend restart berhasil
- [ ] MySQL restart berhasil
- [ ] Reverse proxy restart berhasil
- [ ] Docker Compose restart berhasil
- [ ] VPS reboot berhasil
- [ ] SSH tersedia setelah reboot
- [ ] Docker container aktif setelah reboot
- [ ] MySQL volume tetap tersedia
- [ ] Backend tidak kehilangan environment
- [ ] Backend dapat menjangkau MySQL setelah reboot
- [ ] Frontend tetap aktif saat backend mati
- [ ] Backend outage menghasilkan error yang aman
- [ ] Database outage menghasilkan error yang aman
- [ ] Health check gagal dikenali
- [ ] Circuit breaker atau retry ditinjau
- [ ] Disk penuh ditangani
- [ ] RAM penuh ditangani
- [ ] CPU penuh ditangani
- [ ] Connection exhaustion ditangani
- [ ] DNS failure ditangani
- [ ] Cloudflare outage procedure tersedia
- [ ] Hostinger outage procedure tersedia
- [ ] Rollback deployment tersedia
- [ ] Rollback database tersedia
- [ ] Rollback DNS tersedia
- [ ] Rollback frontend tersedia
- [ ] Rollback backend tersedia

---

## U. Backup Database

- [ ] MySQL dump tool tersedia
- [ ] Backup user tersedia
- [ ] Backup script tersedia
- [ ] Backup script cron tersedia
- [ ] Backup harian dijadwalkan
- [ ] Backup mingguan dijadwalkan
- [ ] Backup bulanan dijadwalkan
- [ ] Backup sebelum migration dijadwalkan
- [ ] Backup sebelum deploy besar dijadwalkan
- [ ] Backup sebelum data cleanup dijadwalkan
- [ ] Backup lokasi luar VPS tersedia
- [ ] Backup object storage tersedia jika digunakan
- [ ] Backup terenkripsi
- [ ] Backup file permission aman
- [ ] Backup filename tidak berisi secret
- [ ] Backup tidak dapat diakses publik
- [ ] Backup tidak dapat dihapus oleh user backend
- [ ] Backup retention 7 harian
- [ ] Backup retention 4 mingguan
- [ ] Backup retention 12 bulanan
- [ ] Backup rotation otomatis aktif
- [ ] Backup success alert aktif
- [ ] Backup failure alert aktif
- [ ] Backup integrity check aktif
- [ ] Backup size dipantau
- [ ] Backup age dipantau
- [ ] Backup dapat diunduh
- [ ] Backup dapat diupload ulang
- [ ] Restore runbook tersedia
- [ ] Restore staging diuji
- [ ] Restore production diuji
- [ ] Restore bulanan dijadwalkan
- [ ] Restore tidak menghapus data rollback
- [ ] Restore data personil dipastikan
- [ ] Backup snapshot retention ditinjau

---

## V. Snapshot VPS

- [ ] Snapshot VPS mingguan aktif
- [ ] Snapshot sebelum major upgrade aktif
- [ ] Snapshot sebelum deployment besar aktif
- [ ] Snapshot sebelum migration aktif
- [ ] Snapshot sebelum OS patch besar aktif
- [ ] Snapshot terletak di penyimpanan terpisah
- [ ] Snapshot dapat direstore
- [ ] Snapshot restore diuji
- [ ] Snapshot tidak menggantikan database backup
- [ ] Snapshot retention ditinjau
- [ ] Snapshot billing ditinjau
- [ ] Snapshot owner ditentukan

---

## W. Monitoring dan Logging

### W1. Uptime

- [ ] Uptime frontend aktif
- [ ] Uptime backend aktif
- [ ] Uptime API aktif
- [ ] Uptime Socket.IO aktif
- [ ] Uptime database aktif
- [ ] Uptime DNS aktif
- [ ] Uptime monitoring interval ditentukan
- [ ] Uptime monitor tidak menggunakan shared IP yang diblokir
- [ ] Uptime monitor mengirim Telegram jika diperlukan
- [ ] Uptime monitor mengirim email jika diperlukan
- [ ] Uptime monitor memiliki channel cadangan

### W2. Resource

- [ ] CPU usage dipantau
- [ ] RAM usage dipantau
- [ ] Disk usage dipantau
- [ ] Disk inodes dipantau
- [ ] Network usage dipantau
- [ ] Docker container status dipantau
- [ ] Container restart dipantau
- [ ] Container memory dipantau
- [ ] Container CPU dipantau
- [ ] MySQL connection dipantau
- [ ] MySQL query time dipantau
- [ ] MySQL slow query dipantau
- [ ] MySQL disk growth dipantau
- [ ] API latency dipantau
- [ ] Socket latency dipantau
- [ ] DNS latency dipantau
- [ ] HTTP 5xx dipantau
- [ ] HTTP 4xx anomaly dipantau
- [ ] Login failure dipantau
- [ ] TLS expiry dipantau
- [ ] Domain expiry dipantau
- [ ] Certificate expiry dipantau

### W3. Alert

- [ ] CPU alert aktif
- [ ] RAM alert aktif
- [ ] Disk alert aktif
- [ ] Inodes alert aktif
- [ ] Container crash alert aktif
- [ ] Backend crash alert aktif
- [ ] MySQL crash alert aktif
- [ ] Reverse proxy crash alert aktif
- [ ] Database connection alert aktif
- [ ] Slow query alert aktif
- [ ] HTTP 5xx alert aktif
- [ ] Login brute force alert aktif
- [ ] WAF anomaly alert aktif
- [ ] Backup failure alert aktif
- [ ] Snapshot failure alert aktif
- [ ] TLS expiry alert aktif
- [ ] Domain expiry alert aktif
- [ ] Alert threshold ditentukan
- [ ] Alert owner ditentukan
- [ ] Alert acknowledgement tersedia
- [ ] Alert escalation tersedia

### W4. Logs

- [ ] Backend log aktif
- [ ] Socket log aktif
- [ ] Database log aktif
- [ ] Reverse proxy log aktif
- [ ] Docker log aktif
- [ ] SSH auth log aktif
- [ ] UFW log aktif
- [ ] Fail2ban log aktif
- [ ] Cloudflare log aktif
- [ ] Log tidak berisi password
- [ ] Log tidak berisi JWT
- [ ] Log tidak berisi refresh token
- [ ] Log tidak berisi cookie
- [ ] Log tidak berisi private key
- [ ] Log tidak berisi NISN berlebihan
- [ ] Log tidak berisi personal data berlebihan
- [ ] Log rotation aktif
- [ ] Log retention aktif
- [ ] Centralized logging dipertimbangkan
- [ ] Audit log admin aktif
- [ ] Audit log login aktif
- [ ] Audit log data export aktif
- [ ] Audit log data delete aktif
- [ ] Incident log tersedia

---

## X. Keamanan Aplikasi

- [ ] Password hashing aktif
- [ ] bcrypt salt rounds production ditinjau
- [ ] Access token signing kuat
- [ ] Refresh token signing kuat
- [ ] Access token expiry aktif
- [ ] Refresh token expiry aktif
- [ ] Refresh token stored safely
- [ ] Refresh token hash atau rotation ditinjau
- [ ] Logout invalidate refresh token
- [ ] Password reset flow aman
- [ ] Reset token expiry aktif
- [ ] Reset token hanya sekali pakai
- [ ] Password reset tidak mengungkap akun
- [ ] Login brute force dibatasi
- [ ] Registration brute force dibatasi
- [ ] Public submit brute force dibatasi
- [ ] Room join brute force dibatasi
- [ ] Role-based authorization aktif
- [ ] Object-level authorization aktif
- [ ] School isolation aktif
- [ ] Cross-school access diblokir
- [ ] Cross-class access diblokir
- [ ] Cross-room access diblokir
- [ ] Cross-session access diblokir
- [ ] Cross-group access diblokir
- [ ] SQL parameterized query aktif
- [ ] Dynamic SQL field dipetakan aman
- [ ] Zod request validation aktif
- [ ] Response size dibatasi
- [ ] Request body dibatasi
- [ ] Upload size dibatasi
- [ ] Upload MIME divalidasi
- [ ] Upload extension divalidasi
- [ ] Upload filename disanitasi
- [ ] Upload file tidak dapat dieksekusi
- [ ] Excel formula handling ditinjau
- [ ] CSV formula injection ditinjau
- [ ] Secure cookie enabled
- [ ] HttpOnly cookie enabled
- [ ] SameSite cookie ditinjau
- [ ] Cookie domain production benar
- [ ] Cookie path production benar
- [ ] Cookie tidak dibroadcast frontend
- [ ] CSP ditinjau
- [ ] HSTS aktif
- [ ] Frame denial aktif
- [ ] MIME sniffing prevention aktif
- [ ] Referrer policy ditinjau
- [ ] Permissions policy ditinjau
- [ ] Open redirect diblokir
- [ ] Path traversal diblokir
- [ ] SSRF exposure tidak ada
- [ ] Command injection tidak ada
- [ ] SQL injection tidak ada
- [ ] XSS tidak ada
- [ ] CSRF tidak ada
- [ ] Race condition submit ditangani
- [ ] Race condition room join ditangani
- [ ] Race condition leader change ditangani
- [ ] Race condition turn change ditangani
- [ ] Duplicate participant dicegah
- [ ] Duplicate enrollment dicegah
- [ ] Duplicate room dicegah
- [ ] Duplicate game session dicegah
- [ ] Duplicate assignment dicegah
- [ ] Data integrity transaction aktif
- [ ] Retention policy aktif
- [ ] Personal data export tersedia
- [ ] Personal data delete tersedia
- [ ] Privacy notice tersedia
- [ ] Terms of service tersedia
- [ ] Data incident procedure tersedia
- [ ] Security contact tersedia

---

## Y. Deployment dan Release

- [ ] Release checklist tersedia
- [ ] Pre-deploy backup tersedia
- [ ] Pre-deploy snapshot tersedia
- [ ] Pre-deploy migration tersedia
- [ ] Git commit production dicatat
- [ ] Docker image production dicatat
- [ ] Docker image digest dicatat
- [ ] Database migration version dicatat
- [ ] Frontend deployment version dicatat
- [ ] Environment version dicatat
- [ ] Deployment approval tersedia
- [ ] Concurrent deployment diblokir
- [ ] Deployment lock tersedia
- [ ] Deployment window ditentukan
- [ ] Maintenance mode tersedia
- [ ] Maintenance page tersedia
- [ ] Maintenance announcement tersedia
- [ ] Migration dijalankan terpisah dari startup
- [ ] Backend build dijalankan
- [ ] Backend image diuji
- [ ] Backend container dimulai
- [ ] Backend health check berhasil
- [ ] Reverse proxy reload berhasil
- [ ] DNS cutover berhasil
- [ ] Frontend cutover berhasil
- [ ] Post-deploy smoke test berhasil
- [ ] Post-deploy API test berhasil
- [ ] Post-deploy Socket test berhasil
- [ ] Post-deploy database test berhasil
- [ ] Post-deploy monitoring aktif
- [ ] Deployment log tersedia
- [ ] Deployment owner ditunjuk
- [ ] Rollback owner ditunjuk
- [ ] Rollback threshold ditentukan
- [ ] Rollback frontend tersedia
- [ ] Rollback backend tersedia
- [ ] Rollback database tersedia
- [ ] Rollback DNS tersedia
- [ ] Rollback dependency tersedia
- [ ] Rollback berhasil diuji

---

## Z. Pemeliharaan Operasional

- [ ] Jadwal update OS mingguan
- [ ] Jadwal reboot bulanan
- [ ] Jadwal update Docker
- [ ] Jadwal update image
- [ ] Jadwal update Node.js
- [ ] Jadwal update MySQL
- [ ] Jadwal update Caddy atau Nginx
- [ ] Jadwal vulnerability scan
- [ ] Jadwal dependency update
- [ ] Jadwal security audit
- [ ] Jadwal password rotation
- [ ] Jadwal JWT secret rotation
- [ ] Jadwal database secret rotation
- [ ] Jadwal SSH key rotation
- [ ] Jadwal Cloudflare token rotation
- [ ] Jadwal GitHub token rotation
- [ ] Jadwal backup test
- [ ] Jadwal restore test
- [ ] Jadwal snapshot test
- [ ] Jadwal disk cleanup
- [ ] Jadwal Docker cleanup
- [ ] Jadwal log cleanup
- [ ] Jadwal backup cleanup
- [ ] Jadwal MySQL optimization
- [ ] Jadwal index review
- [ ] Jadwal migration review
- [ ] Jadwal schema review
- [ ] Jadwal connection pool review
- [ ] Jadwal capacity review
- [ ] Jadwal cost review
- [ ] Jadwal uptime report
- [ ] Jadwal incident review
- [ ] Catatan deployment tersedia
- [ ] Catatan incident tersedia
- [ ] Catatan maintenance tersedia
- [ ] Catatan migration tersedia
- [ ] Catatan restore tersedia
- [ ] Catatan backup tersedia
- [ ] Catatan dependency tersedia
- [ ] Runbook tersedia
- [ ] Emergency contact tersedia
- [ ] Owner on-call ditentukan

---

## AA. Dokumentasi dan Runbook

- [ ] Arsitektur production tersedia
- [ ] Diagram topology tersedia
- [ ] Diagram Docker network tersedia
- [ ] Diagram database tersedia
- [ ] Diagram DNS tersedia
- [ ] Daftar environment variable tersedia
- [ ] Daftar port VPS tersedia
- [ ] Daftar port container tersedia
- [ ] Daftar domain tersedia
- [ ] Daftar IP VPS tersedia
- [ ] Daftar akun administrasi tersedia
- [ ] Password tidak ditulis pada dokumentasi
- [ ] Secret tidak ditulis pada dokumentasi
- [ ] Runbook deployment tersedia
- [ ] Runbook rollback tersedia
- [ ] Runbook migration tersedia
- [ ] Runbook restore database tersedia
- [ ] Runbook restore VPS tersedia
- [ ] Runbook rotate secret tersedia
- [ ] Runbook rotate SSH key tersedia
- [ ] Runbook incident VPS tersedia
- [ ] Runbook incident database tersedia
- [ ] Runbook incident backend tersedia
- [ ] Runbook incident frontend tersedia
- [ ] Runbook incident DNS tersedia
- [ ] Runbook restart service tersedia
- [ ] Runbook disk penuh tersedia
- [ ] Runbook memory penuh tersedia
- [ ] Runbook database unavailable tersedia
- [ ] Runbook backend unavailable tersedia
- [ ] Runbook frontend unavailable tersedia
- [ ] Dokumentasi owner tersedia
- [ ] Dokumentasi escalation tersedia
- [ ] Dokumentasi cost tersedia
- [ ] Dokumentasi backup tersedia
- [ ] Dokumentasi restore tersedia
- [ ] Dokumentasi security tersedia
- [ ] Dokumentasi deployment terjadwal tersedia
- [ ] Changelog production tersedia

---

## AB. Validasi Go-Live

- [ ] VPS dapat diakses melalui SSH
- [ ] Firewall hanya membuka port yang dibutuhkan
- [ ] Docker berjalan stabil
- [ ] MySQL berjalan stabil
- [ ] Backend berjalan stabil
- [ ] Reverse proxy berjalan stabil
- [ ] Domain frontend berjalan
- [ ] Domain backend berjalan
- [ ] HTTPS frontend berjalan
- [ ] HTTPS backend berjalan
- [ ] API production dapat diakses
- [ ] Socket production dapat diakses
- [ ] Database hanya dapat diakses internal
- [ ] Root MySQL remote ditolak
- [ ] Port MySQL publik ditolak
- [ ] Frontend dapat login
- [ ] Frontend dapat logout
- [ ] Frontend dapat refresh token
- [ ] Super Admin flow berhasil
- [ ] Admin flow berhasil
- [ ] Teacher flow berhasil
- [ ] Participant flow berhasil
- [ ] Game flow berhasil
- [ ] Real-time flow berhasil
- [ ] Migration production berhasil
- [ ] Seed production aman
- [ ] Backup production berhasil
- [ ] Restore staging berhasil
- [ ] Snapshot VPS berhasil
- [ ] Monitoring aktif
- [ ] Alert aktif
- [ ] Logs aktif
- [ ] Secret aman
- [ ] Password default tidak tersisa
- [ ] Billed service lama dapat dimatikan
- [ ] Aiven dapat dimatikan
- [ ] Back4App dapat dimatikan
- [ ] Cloudflare tetap aktif
- [ ] Domain tetap aktif
- [ ] DNS rollback tersedia
- [ ] Backend rollback tersedia
- [ ] Database rollback tersedia
- [ ] Frontend rollback tersedia
- [ ] Incident channel aktif
- [ ] On-call owner aktif
- [ ] RTO diuji
- [ ] RPO diuji
- [ ] Smoke test selesai
- [ ] Production approval diberikan
- [ ] Deployment go-live dicatat

---

## AC. Penutup Migrasi

- [ ] Periode stabil Aiven selesai
- [ ] Periode stabil Back4App selesai
- [ ] Backup terakhir Aiven disimpan
- [ ] Backup terakhir Back4App disimpan
- [ ] Service Back4App dihentikan
- [ ] Service Aiven dihentikan
- [ ] Billing Back4App dihentikan
- [ ] Billing Aiven dihentikan
- [ ] Access key Back4App dicabut
- [ ] Access key Aiven dicabut
- [ ] Password database lama diputar
- [ ] JWT lama diputar bila diperlukan
- [ ] DNS lama tidak lagi digunakan
- [ ] Endpoint lama tidak lagi digunakan
- [ ] Dokumentasi lama diperbarui
- [ ] Status final deployment ditutup
- [ ] Incident pasca-migrasi ditutup
- [ ] Catatan biaya baru tersedia
- [ ] Catatan owner baru tersedia

---

## AD. Ringkasan Persetujuan

| Area | Status | PIC | Tanggal | Catatan |
|---|---|---|---|---|
| VPS dan OS | Belum selesai |  |  |  |
| SSH dan firewall | Belum selesai |  |  |  |
| Cloudflare DNS | Belum selesai |  |  |  |
| Cloudflare Pages | Belum selesai |  |  |  |
| Docker | Belum selesai |  |  |  |
| Reverse proxy | Belum selesai |  |  |  |
| Environment secret | Belum selesai |  |  |  |
| MySQL | Belum selesai |  |  |  |
| Migrasi Aiven | Belum selesai |  |  |  |
| Migrasi Back4App | Belum selesai |  |  |  |
| API testing | Belum selesai |  |  |  |
| Socket testing | Belum selesai |  |  |  |
| Security validation | Belum selesai |  |  |  |
| Backup dan restore | Belum selesai |  |  |  |
| Monitoring | Belum selesai |  |  |  |
| Dokumentasi | Belum selesai |  |  |  |
| Go-live | Belum selesai |  |  |  |

---

## AE. Persetujuan Go-Live

- [ ] Technical owner menyetujui
- [ ] Security owner menyetujui
- [ ] Database owner menyetujui
- [ ] Frontend owner menyetujui
- [ ] Backend owner menyetujui
- [ ] Backup owner menyetujui
- [ ] Product owner menyetujui
- [ ] Deployment timestamp dicatat
- [ ] Deployment version dicatat
- [ ] Approval bukti tersimpan
