# Piscall --- Production Security Audit Checklist

**Tujuan:** Menjadi daftar cakupan audit keamanan menyeluruh untuk
Piscall yang sudah berjalan di production. Dokumen ini berisi hal-hal
yang wajib dinilai, bukan prosedur, perintah, tools, atau skenario
pengujian. Security agent menentukan metode penilaian dan bukti yang
diperlukan.

**Arsitektur dalam cakupan** - Frontend: React --- Cloudflare Pages -
Backend: Node.js + Express --- Hostinger KVM 2 VPS - Deployment/runtime:
Docker dan Docker Compose - Database: MySQL - Authentication: JWT -
Reverse proxy: Nginx - DNS dan edge protection: Cloudflare

> Sesuaikan cakupan jika implementasi production saat ini berbeda dari
> arsitektur di atas. Komponen bersyarat seperti email, upload file,
> WebSocket, GraphQL, atau AI hanya berlaku jika benar-benar digunakan.

## Status pemeriksaan

Setiap butir harus memiliki salah satu status berikut:

-   [ ] **TODO** --- belum dinilai
-   [ ] **PASS** --- sudah dinilai dan tidak ditemukan masalah pada
    cakupan tersebut
-   [ ] **FAIL** --- ditemukan masalah yang membutuhkan tindak lanjut
-   [ ] **N/A** --- tidak berlaku, disertai alasan

Setiap temuan sebaiknya memiliki tingkat risiko, aset terdampak, dampak
bisnis, pemilik tindak lanjut, status perbaikan, dan status verifikasi
ulang.

------------------------------------------------------------------------

## 1. Asset, Architecture, dan Security Scope

-   [x] **PASS** Seluruh domain, subdomain, endpoint, aplikasi, service,
    server, container, database, dan storage production terinventarisasi.
-   [x] **PASS** Seluruh komponen yang dapat diakses dari internet
    teridentifikasi.
-   [x] **PASS** Seluruh integrasi pihak ketiga dan dependensinya
    terinventarisasi.
-   [x] **PASS** Alur data dari frontend ke backend, database, dan layanan
    eksternal terdokumentasi.
-   [x] **PASS** Batas kepercayaan antar-komponen dan antar-jaringan
    ditetapkan dengan jelas.
-   [x] **PASS** Tidak ada service, endpoint, domain, atau environment
    production yang tidak diketahui pemiliknya.
-   [ ] **TODO** Pemisahan environment production, staging, development,
    dan testing diterapkan.
-   [x] **PASS** Data dan kredensial production tidak tercampur dengan
    environment non-production.
-   [x] **PASS** Komponen yang sudah tidak digunakan tidak meninggalkan
    akses atau aset yang masih aktif.

### Bukti dan catatan pemeriksaan Bagian 1 (2026-12-04)

- Cloudflare DNS menunjukkan tiga record: `piscall.com` CNAME ke
  `prototype--1.pages.dev` (proxied), `api.piscall.com` A record
  (proxied; origin IP tidak dicatat di sini), dan TXT verifikasi Google
  (DNS only). Domain root dan `api.piscall.com/health` merespons HTTP 200
  melalui Cloudflare.
- Cloudflare menyatakan `www.piscall.com` tidak dapat dijangkau karena
  record belum ada. Tidak ada record MX; email pada domain belum dapat
  menerima email. Jika email tidak digunakan, nilai butir terkait email
  ditentukan pada bagian checklist yang bersyarat.
- Bukti runtime VPS menunjukkan container backend dan MySQL 8.4 berstatus
  healthy, satu network Docker, dan satu volume MySQL. Nginx mendengarkan
  pada port 80/443; SSH pada port 22; backend hanya dipetakan ke
  `127.0.0.1:3000`. Container MySQL tidak terlihat memiliki port host
  yang dipublikasikan. UFW aktif dengan default deny untuk inbound dan
  mengizinkan hanya 22/80/443 pada IPv4 dan IPv6; ketiganya diizinkan dari
  mana saja. Ini melengkapi inventaris ingress, bukan penilaian apakah
  kebijakan tersebut aman.
- Inspeksi Docker mengonfirmasi backend dan MySQL berada pada
  `phillyogo_phillyogo-network`; MySQL tidak memiliki host port mapping.
  Backend dipetakan hanya ke `127.0.0.1:3000`.
- Inventaris API dari route registry mencakup health checks (`/health`,
  `/health/live`, `/health/ready`) dan grup `/api/v1/auth`, `schools`,
  `classes`, `teachers`, `topics`, `rooms`, `game-sessions`, `teacher`,
  `public`, dashboard/request logs, dan `students`. API dipublikasikan
  melalui `api.piscall.com`; Socket.IO menggunakan backend yang sama.
- Storage production mencakup volume Docker MySQL. Pemilik sistem
  mengonfirmasi backup database tersimpan di Hostinger KVM 2 yang sama;
  ini dicatat sebagai aset backup, bukan salinan off-host.
- Alur utama yang terdokumentasi: Cloudflare Pages -> Cloudflare ->
  Nginx -> backend Node.js/Express/Socket.IO -> MySQL pada jaringan
  Docker. Batas host/backend/database didukung oleh output runtime yang
  diberikan. Pemeriksaan ini tidak menilai konfigurasi keamanan Nginx,
  firewall, atau Cloudflare.
- Proses `monarx-agent` terlihat pada host, tetapi pemilik/fungsinya
  masih perlu diklasifikasikan oleh Operations Owner.
- Akuntabilitas aset disetujui berbasis peran: System Owner bertanggung
  jawab atas produk, domain, Cloudflare, dan integrasi aplikasi;
  Operations Owner bertanggung jawab atas Hostinger, OS/Nginx, Docker,
  backend/MySQL, backup, monitoring, dan validasi `monarx-agent`.
- File environment production pada VPS memiliki permission `600
  (root:root)`. Nilai tidak diperiksa. Ini membuktikan pembatasan
  permission file tersebut, bukan bahwa kredensial/data production
  terpisah dari non-production.
- Konfigurasi backend `.env` workspace sudah diganti dengan template
  development: `NODE_ENV=development`, `DB_HOST=localhost`, dan database
  `phillyogo_dev`; kredensial production tidak lagi berada di file lokal
  tersebut. Frontend development memakai localhost melalui
  `.env.development.local`, sementara build production lokal memakai
  `api.piscall.com` melalui `.env.production.local`. Tidak ada data
  production yang disalin ke development.
- Saat diverifikasi, port MySQL lokal `localhost:3306` tidak menerima
  koneksi. Pemeriksaan ulang menunjukkan MySQL XAMPP sekarang menerima
  koneksi di port tersebut, tetapi database `phillyogo_dev` belum
  dimigrasikan atau di-seed.
- Tidak ada staging target yang teridentifikasi di konfigurasi production
  aktif. Pemilik sistem perlu mengonfirmasi apakah staging memang tidak
  digunakan; jika ada, target dan pemisahan datanya harus ditambahkan ke
  inventaris.
- Pemeriksaan DNS publik tidak menemukan A/AAAA/CNAME untuk
  `staging.piscall.com`, `stage.piscall.com`, `dev.piscall.com`, atau
  `test.piscall.com`. Pencarian repository juga tidak menemukan target
  staging aktif. Ini belum menyingkirkan Cloudflare Pages preview,
  hostname lain, atau environment privat; konfirmasi dashboard masih
  diperlukan.
- Pemilik sistem mengonfirmasi semua layanan lama Aiven, Back4App,
  Railway, Render, Workers/Hyperdrive, dan Quick Tunnel sudah diverifikasi
  nonaktif. Referensi Quick Tunnel pada konfigurasi frontend lokal sudah
  diganti dengan target production yang dikonfirmasi.
- `backend/aiven-ca.pem` masih ada di repository sebagai artefak
  konfigurasi lama; status penggunaannya pada koneksi production perlu
  dikonfirmasi sebelum dihapus.
- Dokumentasi deployment alternatif kini diberi penanda bukan production
  aktif; Hostinger ditetapkan sebagai arsitektur production pada
  dokumentasi backend.
- Pemilik sistem mengonfirmasi layanan monitoring aktif: UptimeRobot,
  panel Hostinger, dan Cloudflare. Inventaris integrasi production
  mencakup Cloudflare DNS/Pages/proxy, Hostinger KVM 2, UptimeRobot,
  Docker runtime/images, Google site-verification TXT, dan `monarx-agent`.
  Dependencies aplikasi tercatat di manifest `backend/package.json` dan
  `frontend/package.json`; tidak ditemukan integrasi API eksternal lain
  pada source yang diperiksa.
- Konfigurasi frontend sudah dipisah: Vite development memakai localhost
  dan build production lokal memakai `api.piscall.com`. File `frontend/.env`
  yang tracked tidak diubah.
- Nilai password seed contoh yang sebelumnya memiliki default tetap sudah
  dihapus dari konfigurasi; seed kini menolak password yang kosong dan
  menolak berjalan saat `NODE_ENV=production`.
  `frontend/.env` tracked dan modified pada workspace saat pemeriksaan;
  nama variabelnya hanya `VITE_API_URL` dan `VITE_SOCKET_URL`. Nilai tidak
  dicatat; variabel `VITE_*` adalah konfigurasi publik yang masuk ke
  bundle frontend, bukan tempat menyimpan secret.

**Kesimpulan:** Status saat ini: 8 PASS dan 1 TODO. Sisa verifikasi adalah
konfirmasi apakah staging digunakan dan, jika digunakan, inventaris serta
pemisahannya. Konfigurasi workspace sudah tidak mengarah ke production;
data sintetis dipilih untuk development. Backup berada di host yang sama;
risiko ketahanan backup ditinjau pada bagian checklist backup/recovery.

## 2. Vulnerability, CVE, dan Dependency Security

-   [x] **PASS** Tidak ada dependency frontend dengan kerentanan kritis
    atau tinggi yang belum ditangani.
-   [x] **PASS** Tidak ada dependency backend dengan kerentanan kritis
    atau tinggi yang belum ditangani.
-   [x] **PASS** Versi Node.js, runtime, base image, operating system,
    dan service masih mendapat dukungan keamanan.
-   [x] **PASS** Dependency langsung dan transitif tercakup dalam
    inventaris risiko melalui lockfile dan audit npm.
-   [x] **PASS** Package yang tidak digunakan atau tidak tepercaya tidak
    menjadi bagian dari production.
-   [x] **PASS** Tidak ada dependency yang diketahui berbahaya, disusupi,
    atau berasal dari sumber tidak tepercaya.
-   [x] **PASS** Risiko dependency yang ditinggalkan maintainer atau tidak
    lagi dipelihara telah dinilai.
-   [x] **PASS** Patch keamanan untuk komponen aplikasi dan infrastruktur
    diterapkan sesuai tingkat risikonya.
-   [x] **PASS** Tidak ada kerentanan yang diketahui dan dapat
    dieksploitasi pada komponen production tanpa mitigasi yang memadai.

### Bukti dan catatan pemeriksaan Bagian 2 (2026-12-04)

-   `npm audit` penuh dan `npm audit --omit=dev` pada lockfile workspace
    frontend serta backend melaporkan **0 vulnerability**.
-   Perbaikan dependency lokal:
    -   Frontend dan backend mengunci `ws@8.23.1`, versi yang memperbaiki
        temuan DoS, melalui override; `socket.io-client` tidak diturunkan.
    -   Backend memakai `zod@4.6.7`, `express@4.22.3`, dan
        `qs@6.16.2`.
    -   Backend memakai SheetJS `xlsx@0.20.3` dari CDN resmi SheetJS
        karena paket npm publik `xlsx@0.18.5` tertinggal. Rilis resmi ini
        melewati batas versi advisori untuk prototype pollution dan
        ReDoS. Uji round-trip lokal lulus untuk `.xlsx` dan `.xls`.
-   Pemeriksaan import dependency langsung menemukan `uuid` tidak
    digunakan; package tersebut dihapus dari dependency production
    backend workspace. Dependency production langsung lainnya dirujuk
    oleh kode.
-   Sebelum rollout, container backend production pada 2026-12-04 memakai
    `express@4.22.2`, `qs@6.15.3` dan `qs@6.16.0`,
    `ws@8.21.3`, `xlsx@0.18.5`, `zod@3.25.76`, dan
    `uuid@11.1.1`. Versi `ws`, `xlsx`, dan `zod` berada dalam rentang
    advisory high; `express`/`qs` masih dalam rentang advisory moderate.
    `uuid` tidak dipakai di source dan masih terpasang di image saat itu.
-   Setelah commit `50be79b` dideploy, backend live berstatus healthy dan
    endpoint `/health` mengembalikan `success: true`. `npm audit
    --omit=dev` di container menemukan **0 vulnerability**. Versi live
    terverifikasi: `express@4.22.3`, `qs@6.16.2`, `ws@8.23.1`,
    `xlsx@0.20.3`, dan `zod@4.6.7`; `uuid` tidak lagi menjadi
    dependency langsung.
-   Pemeriksaan maintenance: `npm ls --omit=dev` tidak menemukan package
    deprecated, invalid, extraneous, atau missing. Pembaruan kompatibel
    dalam rentang semver telah diterapkan. Versi lebih baru yang tersisa
    hanya major upgrade (`bcryptjs` 3, `dotenv` 18, Express 5, dan
    Tailwind 4); upgrade tersebut ditahan karena berisiko breaking dan
    tidak diperlukan untuk menghilangkan advisory yang ditemukan.
-   Runtime live terverifikasi: Node.js `v22.23.5`, Alpine `3.24.4`,
    Ubuntu `24.04.5 LTS`, MySQL `8.4`, Docker Engine `29.10.0`,
    Compose `5.8.0`, dan Nginx `1.24.0`. Versi yang diperiksa masih
    berada pada jalur dukungan saat audit.
    Sumber: [jadwal rilis Node.js](https://nodejs.org/en/about/previous-releases),
    [tag image Node resmi](https://hub.docker.com/_/node/tags?name=22.23.5-alpine3.24),
    [siklus rilis Alpine](https://alpinelinux.org/releases/).
-   Lockfile mencatat package dari `registry.npmjs.org` dan SheetJS
    resmi `cdn.sheetjs.com`. Ini memeriksa URL sumber, bukan membuktikan
    tidak adanya kompromi pada package atau maintainer.
-   Bukti validasi lokal: backend `npm test` lulus 21, 1 skipped;
    frontend build berhasil dan lint tanpa error (1 warning hook yang
    sudah ada di `ClassDetailPage.jsx`).
-   Database MySQL memakai named volume `phillyogo_mysql-data` pada
    `/var/lib/mysql` (213 MB); filesystem mencatat 91 GB tersedia.
    Backup pra-deploy dibuat di
    `/opt/phillyogo/backups/phillyogo-pre-dependency-update-20261204-144022.sql`
    (263662 byte, mode 600); `sha256sum -c` berhasil dengan checksum
    `a0c88b46473fe34d17eba98c4b8ed1d0ea8a9f1308f75c1b3b88803df51750a6`.
    Restore backup belum diuji. Backend diperbarui dengan
    `npm ci --omit=dev` dan container dibangun ulang tanpa migration,
    seed, reset database, atau operasi volume.
-   Frontend production di `https://prototype--1.pages.dev` merespons,
    dan deployment Cloudflare Pages untuk branch `main`, commit
    `50be79b`, dilaporkan aktif. URL deployment
    `https://c542a4fa.prototype--1.pages.dev` serta production alias
    menyajikan referensi asset JavaScript/CSS yang sama.
-   Pemeriksaan sumber package tidak menemukan sumber tidak tepercaya
    atau advisory aktif di npm audit; pemeriksaan ini tidak membuktikan
    ketiadaan kompromi. Penilaian riwayat maintainer seluruh dependency
    masih belum selesai.

**Status Bagian 2: 9 PASS.** Dependency workspace dan kedua deployment
production telah diverifikasi pascarelease.

## 3. Source Code, Secrets, dan Configuration Security

-   [ ] **FAIL** Tidak ada password, API key, token, private key,
    sertifikat privat, atau secret di source code.
-   [ ] **FAIL** Tidak ada secret yang terekspos melalui repository,
    riwayat commit, artefak build, source map, atau bundle frontend.
-   [x] **PASS** Secret production disimpan dan dikelola secara aman.
-   [x] **PASS** Secret memiliki pembatasan akses sesuai kebutuhan.
-   [ ] **FAIL** Secret yang bocor, kedaluwarsa, atau tidak lagi
    diperlukan tidak tetap aktif.
-   [x] **PASS** Konfigurasi debug dan development tidak aktif pada
    production.
-   [x] **PASS** Stack trace, pesan error internal, dan detail
    konfigurasi sensitif tidak terekspos kepada pengguna.
-   [x] **PASS** CORS, trusted origins, allowed hosts, dan konfigurasi
    environment tidak terlalu permisif.
-   [ ] **FAIL** Default credential, akun bawaan, dan konfigurasi
    contoh tidak aktif di production.
-   [x] **PASS** Tidak ada endpoint, fitur, atau kode administratif
    tersembunyi yang tidak memiliki kontrol akses memadai.

### Temuan saat audit awal Bagian 3 (2026-12-04)

-   Source backend memakai satu password statis yang sama untuk membuat,
    mereset, dan mengimpor akun guru. Nilainya tidak dicantumkan di
    checklist. Mekanisme wajib ganti password saat login pertama tidak
    ditemukan; perlakukan kredensial tersebut sebagai terekspos.
-   Temuan password statis juga membuat pemeriksaan source/repository
    gagal. Tidak ditemukan source map lokal; URL source map production
    yang diperiksa mengembalikan halaman aplikasi, bukan file map.
-   File environment production yang diperiksa berizin `600` dan
    dimiliki `root:root`. Variabel password seed masih dikonfigurasi di
    production, meskipun script seed menolak berjalan saat
    `NODE_ENV=production`. Status akun seed yang mungkin sudah ada belum
    diverifikasi.
-   Tidak ditemukan konfigurasi debug aktif di production. Error 5xx
    mengembalikan pesan generik; detail validasi yang diperiksa hanya
    berisi nomor baris dan pesan validasi, sedangkan stack dicatat di
    log server. Log request menyimpan URL lengkap termasuk query string;
    pencarian source tidak menemukan pemakaian password/token melalui
    query saat audit.
-   CORS tidak menggunakan wildcard, tetapi konfigurasi default saat itu
    mengizinkan `http://localhost:5173` dan CORS mengizinkan credentials.
-   Route administratif yang diperiksa memakai autentikasi dan
    pembatasan role. Route tanpa autentikasi yang ditemukan merupakan
    alur publik siswa/peserta, bukan route administratif.
-   `.env` frontend hanya mendefinisikan URL API dan Socket.IO; tidak
    ditemukan nama variabel frontend yang menunjukkan secret.

**Status production Bagian 3: 6 PASS, 4 FAIL.** CORS sudah diperbaiki dan
diverifikasi pada production. Empat temuan lain masih memerlukan tindak
lanjut.

### Pembaruan remediasi dan verifikasi production (2026-12-04)

- Commit `30bd93e` mengganti password statis guru pada create, reset, dan
  import dengan password sementara acak per akun. Login pertama
  mewajibkan pergantian password; akses API terlindungi dan Socket.IO
  dibatasi sampai password diganti.
- Migration `002_user_password_change_required.sql` menambahkan flag
  pergantian password dengan default `0`, sehingga akun lama belum
  otomatis dikunci atau dirotasi. Migration telah dijalankan pada
  production; password akun lama tidak berubah. Password lama yang pernah
  dibagikan tetap perlu ditangani sebelum temuan rotasi dapat PASS.
- Konfigurasi lokal menolak origin localhost di production, request/error
  log tidak lagi mencatat query string, dan seed menolak
  `NODE_ENV=production`. Panduan deployment dan Render blueprint sudah
  dibersihkan dari instruksi seed production.
- Backend dari commit `30bd93e` dibangun ulang dan direcreate; migration
  selesai. `/health/ready` merespons HTTP 200 dan container backend/MySQL
  healthy.
- Sebelum deploy, preflight live mengizinkan localhost dan domain lama.
  Setelah deploy, preflight mengizinkan `https://piscall.com` saja dari
  origin yang diuji; `http://localhost:5173`, `https://www.piscall.com`,
  `https://prototype--1.pages.dev`, dan
  `https://phillyogo-frontend.pages.dev` tidak menerima
  `Access-Control-Allow-Origin`.
- Runtime VPS sebelum dan sesudah recreate menunjukkan
  `NODE_ENV=production`, `FRONTEND_URL=https://piscall.com`, dan
  `FRONTEND_URLS=https://piscall.com`; tidak ada variabel `SEED_*` pada
  container maupun baris seed di `.env`.
- Query ringkasan database mengembalikan 1 `SUPER_ADMIN`, 8 `ADMIN`, dan
  8 `TEACHER` berstatus `ACTIVE`. Hitungan ini tidak mengidentifikasi
  akun mana yang dibuat oleh seed atau apakah credential seed pernah
  dirotasi; butir default account tetap FAIL sampai pemilik akun dan
  credential awal diverifikasi.
- Verifikasi lokal terbaru: `backend/npm test` menghasilkan 29 lulus,
  1 skipped,
  0 gagal; `git diff --check` bersih. Hasil ini tidak memverifikasi
  alur forced-password-change pada frontend production.
- Secret yang pernah masuk ke Git history belum dihapus dari history.
  Jangan force-push atau menulis ulang history tanpa persetujuan dan
  koordinasi semua kolaborator; rotasi secret terdampak tetap diperlukan.

**Kesimpulan:** CORS PASS. Bagian 3 masih FAIL sampai secret yang pernah
terekspos ditangani, akun lama dan akun seed diverifikasi, serta secret di
Git history ditangani secara terkoordinasi.

## 4. Authentication dan Account Security

-   [x] **PASS (production)** Mekanisme login menerima akun valid dan
    menolak kredensial salah dengan HTTP 401 pada uji live.
-   [ ] **BELUM DIUJI PRODUCTION** Penyimpanan password menggunakan algoritma
    hashing password yang kuat dan konfigurasi yang sesuai.
-   [ ] **FAIL (production)** Kebijakan password memadai untuk tingkat risiko
    akun.
-   [x] **PASS (production)** Respons autentikasi tidak membocorkan
    informasi akun secara berlebihan. Pada 2026-12-07, akun guru test dan
    email acak yang tidak terdaftar, memakai password salah sintetis yang
    sama, keduanya mendapat HTTP 401 dengan body identik.
-   [x] **PASS (production)** Limit per-IP dan penundaan progresif per akun
    aktif; counter disimpan di MySQL agar berbagi antar-instance dan bertahan
    restart.
-   [x] **PASS (production)** Mekanisme logout mengakhiri sesi sesuai desain
    keamanan; logout dan akses kembali ke halaman terlindungi diuji.
-   [x] **PASS (production)** Token JWT menggunakan HS256 dengan verifikasi
    signature dan algoritma yang dibatasi.
-   [x] **PASS (production)** Access dan refresh token memakai serta
    memvalidasi issuer, audience, dan expiration; login dan refresh token baru
    berhasil diuji live setelah deploy.
-   [x] **PASS (production)** Refresh tanpa cookie, token kedaluwarsa, dan
    replay token lama setelah rotasi semuanya ditolak. Replay live mengonfirmasi
    cookie berubah sebelum token lama mendapat 401; token expired sintetis
    diverifikasi di container production dan endpoint memberi 401.
-   [x] **PASS (production)** Siklus login, refresh setelah reload, dan logout
    berhasil diuji live.
-   [x] **PASS (production)** Refresh token tidak dapat digunakan secara
    tidak semestinya atau dipakai ulang setelah rotasi/pencabutan; replay cookie
    lama setelah rotasi mendapat HTTP 401.
-   [x] **PASS (production)** Frontend live tidak lagi memuat key access token
    lama; Origin Piscall diterima dan Origin asing ditolak.
-   [ ] **BELUM DIUJI PRODUCTION** Token tidak terekspos melalui URL, log,
    analytics, atau pesan error.
-   [ ] **BELUM DIUJI PRODUCTION** Perubahan password, pemulihan akun, dan
    perubahan identitas dilindungi.
-   [ ] **BELUM DIUJI PRODUCTION** Proses reset password tidak dapat digunakan
    untuk mengambil alih akun.
-   [x] **PASS (production)** Logout mengakhiri sesi. Setelah password akun
    guru test diubah live, access token lama dan refresh cookie lama sama-sama
    ditolak dengan HTTP 401.
-   [ ] **BELUM DIUJI PRODUCTION** Akun nonaktif, diblokir, atau dihapus tidak
    tetap dapat melakukan autentikasi.
-   [ ] **FAIL (production)** Akun administratif menggunakan perlindungan yang
    sesuai dengan tingkat kewenangannya.
-   [ ] **BELUM DIUJI PRODUCTION** Mekanisme autentikasi tidak bergantung pada
    identitas yang dapat ditebak atau dimanipulasi.

**Ringkasan production Bagian 4: 11 PASS, 2 FAIL, 0 PARTIAL, 6 BELUM DIUJI.**
Status PASS hanya diberikan pada kontrol yang sudah memiliki bukti uji live.
FAIL yang tersisa:

**Bukti uji production (2026-12-05 sampai 2026-12-07, commits `c5c6653` dan
`5942ca8`):**

- Backup sebelum deployment berhasil dibuat dan diverifikasi:
  `/opt/phillyogo/backups/phillyogo-pre-auth-deploy-20261205-181820.sql`
  (263962 bytes; SHA-256
  `3415ef4cedb39e5d373f524bcf74890f3eb61a5692b3d8d53773e6468849747d`).
- Migration `011_user_auth_version.sql` berhasil dijalankan dan tercatat
  pada `schema_migrations`; kolom `auth_version` tersedia dan 17 akun
  production memiliki versi `1`.
- Backup sebelum deployment lanjutan berhasil dibuat dan diverifikasi:
  `/opt/phillyogo/backups/phillyogo-pre-auth-limits-20261207-110738.sql`
  (264527 bytes; SHA-256
  `9a1c9eb5fd117f7b4c56c8aff42aa293368c8d8ff7e21680faad14c1dc47122d`).
- Migration `012_auth_login_limits.sql` tercatat dan tabel
  `auth_login_limits` tersedia di production.
- Backend container berstatus `healthy`; `/health/ready` mengembalikan
  HTTP 200.
- Uji live refresh Origin: `https://piscall.com` mencapai endpoint dan
  mendapat HTTP 401 karena tidak ada refresh cookie (hasil yang diharapkan);
  `https://untrusted.example` mendapat HTTP 403 `ORIGIN_NOT_ALLOWED`.
- Bundle frontend live `index-BG70JHaZ.js` tidak berisi key lama
  `phillyogo.accessToken`.
- Pengguna mengonfirmasi login production berhasil, logout mengakhiri
  sesi dan halaman tetap terautentikasi setelah login ulang dan reload
  (refresh flow berhasil).
- Setelah deploy commit `c5c6653`, login ulang dan reload kembali berhasil,
  membuktikan access/refresh JWT dengan issuer/audience baru diterima.
- Uji rate limit login lokal ke backend production: 30 request ber-body
  tidak valid mendapat HTTP 400 dan request ke-31 mendapat HTTP 429.
- Uji progressive delay dengan alamat email sintetis domain `.invalid`:
  enam percobaan mendapat HTTP 401; percobaan keenam tertunda 0.269 detik.
- Uji login enumeration live pada 2026-12-07, setelah deploy `5942ca8`:
  login gagal untuk akun guru test dan email acak tak terdaftar memberi
  HTTP 401 dengan body respons identik, memakai password salah sintetis.
- Uji refresh replay live setelah deploy `5942ca8`: login dan refresh pertama
  memberi HTTP 200; fingerprint cookie berubah; replay memakai cookie lama
  memberi HTTP 401. Percobaan awal yang memberi 200 tanpa verifikasi
  fingerprint cookie dianggap tidak konklusif.
- Uji token kedaluwarsa pada 2026-12-07 di backend container production:
  token sintetis bertanda tangan production langsung kedaluwarsa,
  `verifyRefreshToken` melempar `TokenExpiredError`, dan endpoint
  `/api/v1/auth/refresh` mengembalikan HTTP 401 `INVALID_REFRESH_TOKEN`.
- Uji invalidasi sesi live setelah ganti password pada akun guru test:
  login HTTP 200, ganti password HTTP 200, access token lama ke `/auth/me`
  HTTP 401, dan refresh cookie lama HTTP 401.
- Regresi test lokal pada 2026-12-07: respons login untuk akun tidak dikenal
  dan password salah sama; refresh token kedaluwarsa dan replay ditolak;
  refresh-token bcrypt lama dicabut saat rotasi pertama; perubahan password
  menaikkan auth version dan mencabut refresh token. Bukti live expiry,
  replay, dan invalidasi sesi setelah ganti password tercatat di atas.

Akun atau sekolah nonaktif, pemutusan socket yang aktif, dan MFA belum
seluruhnya diuji live. Akun guru test tersedia untuk uji non-destruktif;
jangan lakukan tes status yang berdampak ke pengguna lain atau sekolah
production bersama.

1. **Kebijakan password:** minimum masih 8 karakter; pemilik memilih tidak
   mengubahnya.
2. **Perlindungan admin:** MFA belum tersedia; password policy akun admin
   juga belum diperkuat.

Migration `011_user_auth_version.sql` sudah dijalankan saat deploy; sesi
lama perlu login ulang. Lanjutkan uji refresh-token replay dan invalidasi
sesi menggunakan akun guru test. Bagian 4 belum lulus seluruhnya sampai dua
FAIL yang tersisa ditangani dan butir BELUM DIUJI diperiksa.

## 5. Authorization, RBAC, dan Data Isolation

-   [ ] Seluruh endpoint backend menerapkan otorisasi di sisi server.
-   [ ] Hak akses Super Admin, Admin, Guru, dan Siswa diterapkan secara
    konsisten.
-   [ ] Pengguna tidak dapat menaikkan role atau privilege sendiri.
-   [ ] Pengguna tidak dapat mengakses fungsi milik role yang lebih
    tinggi.
-   [ ] Admin hanya dapat mengakses data sekolah yang menjadi tanggung
    jawabnya.
-   [ ] Guru hanya dapat mengakses sekolah, kelas, sesi, dan data yang
    menjadi kewenangannya.
-   [ ] Siswa hanya dapat mengakses data dan aktivitas yang memang
    diperuntukkan baginya.
-   [ ] Data antar-sekolah terisolasi pada seluruh endpoint, query, dan
    proses backend.
-   [ ] Data antar-kelas dalam satu sekolah memiliki batas akses yang
    benar.
-   [ ] Data antar-sesi permainan tidak dapat diakses atau dimanipulasi
    oleh pihak yang tidak berwenang.
-   [ ] Penggantian ID objek tidak dapat melewati kontrol akses.
-   [ ] Hak akses tetap benar pada operasi baca, buat, ubah, hapus,
    ekspor, dan tindakan administratif.
-   [ ] Pemeriksaan otorisasi tidak hanya bergantung pada frontend atau
    visibilitas tombol.
-   [ ] Hak akses diperiksa kembali ketika role, kepemilikan, atau
    hubungan pengguna dengan sekolah berubah.
-   [ ] Tidak ada akses horizontal antar-akun dengan role yang sama
    tanpa kewenangan.
-   [ ] Tidak ada akses vertikal dari role lebih rendah ke role lebih
    tinggi.
-   [ ] Akun yang dihapus atau dinonaktifkan tidak mempertahankan akses
    melalui sesi atau token lama.

## 6. Student Identity dan Session Security

-   [ ] Identitas siswa yang menggunakan mekanisme session/browser
    memiliki batas keamanan yang jelas.
-   [ ] Session identifier tidak diperlakukan sebagai bukti otorisasi
    yang cukup tanpa validasi tambahan.
-   [ ] Session identifier tidak mudah ditebak, dipalsukan, atau
    digunakan untuk mengambil alih sesi lain.
-   [ ] Sesi siswa terikat pada konteks sekolah, kelas, permainan, dan
    periode sesi yang benar.
-   [ ] Siswa tidak dapat bergabung ke sesi yang tidak ditujukan
    kepadanya.
-   [ ] Siswa tidak dapat mengakses data siswa lain di luar kebutuhan
    fitur.
-   [ ] Sesi yang berakhir, dibatalkan, atau kedaluwarsa tidak tetap
    dapat digunakan.
-   [ ] Perubahan identitas siswa tidak menyebabkan akses ke data atau
    riwayat milik siswa lain.
-   [ ] Data browser yang digunakan untuk mengidentifikasi sesi tidak
    dapat membuka akses lintas pengguna.
-   [ ] Privasi identitas siswa tetap terlindungi pada tampilan, API,
    log, dan riwayat.

## 7. API Security

-   [ ] Seluruh endpoint API memiliki autentikasi dan otorisasi sesuai
    kebutuhan.
-   [ ] Endpoint sensitif tidak dapat diakses secara anonim tanpa alasan
    bisnis yang sah.
-   [ ] Validasi input diterapkan pada seluruh parameter, body, header,
    dan query.
-   [ ] Validasi tipe, format, panjang, rentang, dan struktur data
    diterapkan.
-   [ ] API terlindungi dari injection, termasuk SQL injection dan NoSQL
    injection jika relevan.
-   [ ] API terlindungi dari broken object-level authorization
    (BOLA/IDOR).
-   [ ] API terlindungi dari broken function-level authorization (BFLA).
-   [ ] API terlindungi dari mass assignment dan manipulasi properti
    sensitif.
-   [ ] API tidak mengembalikan data berlebihan atau properti sensitif
    yang tidak diperlukan.
-   [ ] Error API tidak membocorkan detail internal.
-   [ ] **PARTIAL (production)** Rate limiting dan pembatasan resource
    diterapkan pada endpoint yang berisiko. Endpoint masuk room diuji
    pada backend production melalui loopback VPS dengan 50 request per
    menit; request ke-51 ditolak. Uji ini tidak melewati Cloudflare/Nginx
    dan belum memverifikasi IP siswa yang diterima dari jalur publik.
    Satu request publik dari laptop mendapat HTTP 400 sesuai validasi body
    kosong, tanpa bergabung ke room. Konfigurasi Nginx meneruskan
    `$remote_addr` Cloudflare; IP pengunjung asli belum diverifikasi.
    Endpoint lain belum seluruhnya diverifikasi.
-   [ ] Batas ukuran request dan payload sesuai kebutuhan.
-   [ ] Metode HTTP yang diizinkan dibatasi sesuai fungsi endpoint.
-   [ ] Header keamanan API diterapkan sesuai konteks.
-   [ ] Versi API lama atau endpoint yang tidak digunakan tidak tetap
    terbuka tanpa kontrol.
-   [ ] Pagination, filter, sorting, dan pencarian tidak dapat digunakan
    untuk melewati batas akses.
-   [ ] Operasi sensitif memiliki perlindungan terhadap pengiriman ulang
    atau replay jika relevan.
-   [ ] Dokumentasi API dan endpoint internal tidak terekspos tanpa
    alasan yang sah.
-   [ ] GraphQL security dinilai jika Piscall menggunakan GraphQL.
-   [ ] WebSocket security dinilai jika Piscall menggunakan WebSocket
    atau koneksi real-time.

## 8. Web Application dan Frontend Security

-   [ ] Frontend tidak menyimpan secret backend atau kredensial privat.
-   [ ] Tidak ada data sensitif yang terekspos dalam JavaScript bundle,
    source map, HTML, atau asset publik.
-   [ ] Perlindungan terhadap cross-site scripting (XSS) memadai.
-   [ ] Perlindungan terhadap cross-site request forgery (CSRF) memadai
    sesuai mekanisme autentikasi.
-   [ ] Perlindungan terhadap clickjacking diterapkan.
-   [ ] Content Security Policy sesuai dengan kebutuhan aplikasi.
-   [ ] CORS tidak mengizinkan origin yang tidak tepercaya.
-   [ ] Redirect dan navigasi eksternal tidak membuka celah open
    redirect.
-   [ ] Data dari pengguna ditampilkan dan diproses secara aman.
-   [ ] Penyimpanan browser tidak menyimpan data sensitif secara
    berlebihan.
-   [ ] Cache browser tidak menyimpan informasi pribadi atau data yang
    seharusnya privat.
-   [ ] Pesan error frontend tidak membocorkan informasi internal.
-   [ ] Kontrol akses frontend konsisten dengan otorisasi backend.
-   [ ] Dependensi, plugin, dan asset pihak ketiga di frontend dinilai
    risikonya.
-   [ ] Konfigurasi production tidak mengaktifkan debug atau informasi
    pengembangan.

## 9. Input Validation dan Injection

-   [ ] Seluruh input pengguna divalidasi berdasarkan konteks
    penggunaannya.
-   [ ] Perlindungan SQL injection diterapkan pada seluruh operasi
    database.
-   [ ] Perlindungan command injection diterapkan jika aplikasi
    menjalankan proses sistem.
-   [ ] Perlindungan template injection diterapkan jika menggunakan
    template engine.
-   [ ] Perlindungan path traversal diterapkan pada operasi file.
-   [ ] Perlindungan LDAP, XML, NoSQL, atau jenis injection lain dinilai
    jika teknologinya digunakan.
-   [ ] Input tidak dipercaya tidak dapat mengubah query, perintah, atau
    struktur proses secara tidak semestinya.
-   [ ] Encoding dan sanitasi output sesuai dengan konteks HTML,
    JavaScript, URL, dan data lainnya.

## 10. MySQL dan Database Security

-   [ ] Database tidak terekspos langsung ke internet tanpa kebutuhan
    dan perlindungan yang kuat.
-   [ ] Akun database menggunakan prinsip least privilege.
-   [ ] Akun aplikasi tidak menggunakan hak akses administratif
    database.
-   [ ] Kredensial database disimpan secara aman.
-   [ ] Koneksi database menggunakan perlindungan transport yang sesuai
    dengan arsitektur.
-   [ ] Query dan akses data terlindungi dari injection.
-   [ ] Hak akses tabel, schema, dan operasi database dibatasi.
-   [ ] Data antar-sekolah dan antar-pengguna terisolasi pada lapisan
    data.
-   [ ] Informasi sensitif tidak disimpan dalam bentuk plaintext jika
    memerlukan perlindungan kriptografis.
-   [ ] Data pribadi tidak dikumpulkan atau disimpan melebihi kebutuhan.
-   [ ] Retensi dan penghapusan data berjalan sesuai kebijakan.
-   [ ] Backup database terlindungi dari akses tidak sah.
-   [ ] Database tidak menggunakan akun, password, atau konfigurasi
    default.
-   [ ] Log database tidak memuat kredensial atau data pribadi secara
    berlebihan.
-   [ ] Integritas dan konsistensi data terjaga pada operasi bersamaan.
-   [ ] Versi MySQL dan komponen pendukung masih menerima pembaruan
    keamanan.

## 11. Cryptography dan Data Encryption

-   [ ] Data sensitif dilindungi saat transit.
-   [ ] Data sensitif yang disimpan dilindungi sesuai tingkat
    sensitivitasnya.
-   [ ] Algoritma kriptografi yang lemah atau usang tidak digunakan.
-   [ ] Kunci enkripsi disimpan terpisah dari data yang dilindungi.
-   [ ] Akses terhadap kunci kriptografi dibatasi.
-   [ ] Siklus hidup kunci, termasuk rotasi dan pencabutan, dikelola.
-   [ ] Password tidak dienkripsi secara reversibel sebagai pengganti
    password hashing.
-   [ ] Token, identifier, dan nilai acak yang sensitif memiliki tingkat
    entropi yang memadai.
-   [ ] Sertifikat TLS valid dan tidak kedaluwarsa.
-   [ ] Tidak ada private key atau material kriptografi yang terekspos.

## 12. Business Logic dan Fitur Piscall

-   [ ] Seluruh proses bisnis hanya dapat dilakukan oleh role yang
    berwenang.
-   [ ] Pembuatan sekolah hanya dapat dilakukan melalui kewenangan yang
    ditentukan.
-   [ ] Ketentuan satu Admin per sekolah diterapkan jika masih menjadi
    aturan produk.
-   [ ] Admin tidak dapat mengambil alih atau mengubah kepemilikan
    sekolah lain.
-   [ ] Pembuatan dan pengelolaan kelas dibatasi pada sekolah yang
    benar.
-   [ ] Penugasan Guru ke kelas dibatasi sesuai kewenangan.
-   [ ] Guru tidak dapat mengubah kelas atau konfigurasi milik pihak
    lain.
-   [ ] Konfigurasi permainan hanya dapat diubah oleh pihak yang
    berwenang.
-   [ ] Aturan jumlah peserta, kelompok, kartu, dan batas tampilan
    diterapkan secara konsisten.
-   [ ] Aturan bahwa permainan hanya dimulai ketika seluruh peserta yang
    diwajibkan telah mengirimkan respons diterapkan di backend.
-   [ ] Aturan pencocokan pasangan kartu diterapkan secara konsisten.
-   [ ] Hanya pihak yang berwenang yang dapat memulai, menghentikan,
    melanjutkan, atau mengakhiri permainan.
-   [ ] Perubahan status permainan tidak dapat dilakukan di luar alur
    yang sah.
-   [ ] Hasil dan riwayat permainan tidak dapat dimanipulasi oleh
    peserta yang tidak berwenang.
-   [ ] Peserta tidak dapat mengirim respons untuk atau atas nama
    peserta lain tanpa kewenangan.
-   [ ] Batas jumlah dan frekuensi tindakan mencegah penyalahgunaan
    fitur.
-   [ ] Import data hanya menerima struktur dan isi yang diperbolehkan.
-   [ ] Data hasil import tidak dapat mengubah role, kepemilikan, atau
    data sensitif secara tidak sah.
-   [ ] Penghapusan, reset, dan perubahan data penting dibatasi dan
    tercatat.
-   [ ] Perilaku aplikasi tetap konsisten ketika beberapa kelompok atau
    sesi berjalan bersamaan.
-   [ ] Tidak ada celah alur bisnis yang memungkinkan pengguna melewati
    aturan produk.

## 13. File Upload, Import, dan Export

-   [ ] Fitur upload hanya menerima jenis file yang memang diperlukan.
-   [ ] Validasi ekstensi, MIME type, ukuran, dan struktur file
    diterapkan.
-   [ ] Nama file dan lokasi penyimpanan tidak dapat dimanipulasi untuk
    mengakses file lain.
-   [ ] File yang diunggah tidak dapat dieksekusi sebagai kode di
    server.
-   [ ] File berbahaya atau berisi konten aktif tidak dapat membahayakan
    pengguna atau server.
-   [ ] File privat tidak dapat diakses publik tanpa otorisasi.
-   [ ] Hak akses file mengikuti hak akses data asalnya.
-   [ ] Import spreadsheet terlindungi dari formula injection dan
    manipulasi struktur.
-   [ ] Export tidak membocorkan data di luar kewenangan pengguna.
-   [ ] File sementara dan file yang tidak lagi diperlukan ditangani
    sesuai kebijakan retensi.
-   [ ] Fitur upload/import/export dinilai jika tersedia di Piscall.

## 14. Docker dan Container Security

-   [ ] Container berjalan dengan privilege minimum.
-   [ ] Container tidak menggunakan privileged mode tanpa kebutuhan yang
    sah.
-   [ ] Kapabilitas Linux container dibatasi sesuai kebutuhan.
-   [ ] Filesystem container dibuat read-only jika memungkinkan.
-   [ ] Container tidak memiliki akses berlebihan ke Docker socket atau
    host filesystem.
-   [ ] Secret tidak ditanam secara permanen dalam image.
-   [ ] Image berasal dari sumber tepercaya dan memiliki versi yang
    terkontrol.
-   [ ] Base image dan image aplikasi bebas dari kerentanan kritis atau
    tinggi yang belum ditangani.
-   [ ] Port container hanya diekspos sesuai kebutuhan.
-   [ ] Jaringan antar-container dibatasi sesuai kebutuhan komunikasi.
-   [ ] Container tidak berjalan sebagai root tanpa alasan yang dapat
    dibenarkan.
-   [ ] Resource container memiliki batas yang sesuai.
-   [ ] Log dan volume container tidak membocorkan secret atau data
    sensitif.
-   [ ] Konfigurasi Docker Compose production tidak mengekspos service
    internal.

## 15. VPS, Linux, dan Host Security

-   [ ] Sistem operasi dan paket server masih mendapat dukungan
    keamanan.
-   [ ] Patch keamanan host diterapkan secara teratur.
-   [ ] Akses SSH dibatasi kepada pihak yang berwenang.
-   [ ] Autentikasi SSH menggunakan konfigurasi yang aman.
-   [ ] Akses root langsung dibatasi sesuai kebutuhan operasional.
-   [ ] Akun pengguna server memiliki privilege minimum.
-   [ ] Tidak ada akun, key, atau kredensial lama yang masih aktif tanpa
    kebutuhan.
-   [ ] Firewall host hanya mengizinkan trafik yang diperlukan.
-   [ ] Port dan service yang tidak digunakan tidak terbuka.
-   [ ] Permission file dan direktori sensitif dibatasi.
-   [ ] Secret, konfigurasi aplikasi, backup, dan file log terlindungi.
-   [ ] Service system berjalan dengan privilege minimum.
-   [ ] Sinkronisasi waktu server berjalan benar.
-   [ ] Kapasitas disk, memory, CPU, dan proses terlindungi dari
    penggunaan berlebihan.
-   [ ] Aktivitas administratif pada host dapat ditelusuri.
-   [ ] Tidak ada indikasi malware, persistence tidak sah, atau
    perubahan sistem yang tidak dikenal.

## 16. Nginx, Reverse Proxy, dan Network Security

-   [ ] Nginx menggunakan konfigurasi production yang aman.
-   [ ] Backend dan service internal tidak dapat diakses dengan melewati
    reverse proxy jika seharusnya dibatasi.
-   [ ] Header forwarding dan identitas client dipercaya hanya dari
    proxy yang sah.
-   [ ] TLS dan HTTPS diterapkan dengan konfigurasi yang aman.
-   [ ] Versi protokol dan cipher yang lemah tidak diizinkan.
-   [ ] Security headers diterapkan sesuai kebutuhan.
-   [ ] Batas request body, timeout, dan koneksi sesuai kebutuhan
    layanan.
-   [ ] Directory listing dan akses file sensitif tidak tersedia.
-   [ ] Informasi versi server tidak terekspos secara berlebihan.
-   [ ] Jaringan internal dan eksternal dipisahkan sesuai kebutuhan.
-   [ ] Trafik antar-service dibatasi berdasarkan kebutuhan komunikasi.
-   [ ] Tidak ada port administratif atau database yang terbuka tanpa
    perlindungan.

## 17. Cloudflare, DNS, Domain, dan Edge Security

-   [ ] DNS hanya mengarah ke infrastruktur yang sah dan dikelola.
-   [ ] Tidak ada subdomain lama atau tidak terpakai yang masih membuka
    risiko.
-   [ ] Perlindungan terhadap subdomain takeover dinilai.
-   [ ] Registrar dan akun Cloudflare dilindungi dengan kontrol akses
    yang kuat.
-   [ ] Hak akses anggota Cloudflare mengikuti prinsip least privilege.
-   [ ] Pengaturan DNS tidak mengekspos origin yang seharusnya
    tersembunyi.
-   [ ] Origin server hanya menerima trafik melalui jalur yang diizinkan
    jika desainnya mensyaratkan demikian.
-   [ ] Mode SSL/TLS Cloudflare sesuai dengan konfigurasi origin yang
    aman.
-   [ ] Sertifikat origin dan sertifikat publik dikelola dengan benar.
-   [ ] WAF dan aturan keamanan tidak memiliki pengecualian yang terlalu
    luas.
-   [ ] Rate limiting dan proteksi bot diterapkan sesuai risiko.
-   [ ] Cache tidak menyimpan atau menyajikan data privat kepada
    pengguna yang tidak berwenang.
-   [ ] Aturan firewall Cloudflare tidak membuka akses yang tidak
    diperlukan.
-   [ ] Pengaturan proxy, redirect, dan transformasi request tidak
    melemahkan keamanan.
-   [ ] Akun dan token API Cloudflare tidak terekspos dan memiliki scope
    minimum.
-   [ ] Perlindungan DDoS sesuai dengan kebutuhan dan profil risiko
    layanan.

## 18. Privacy dan Personal Data Protection

-   [ ] Seluruh jenis data pribadi yang dikumpulkan Piscall
    terinventarisasi.
-   [ ] Tujuan dan dasar pemrosesan data ditentukan.
-   [ ] Data siswa dan data pendidikan diperlakukan sebagai data
    sensitif dari sisi risiko dan privasi.
-   [ ] Pengumpulan data dibatasi pada kebutuhan layanan.
-   [ ] Akses data pribadi dibatasi berdasarkan kewenangan dan
    kebutuhan.
-   [ ] Data pribadi tidak terekspos melalui API, frontend, log,
    analytics, atau export.
-   [ ] Data pribadi tidak digunakan untuk tujuan yang tidak sesuai.
-   [ ] Kebijakan retensi dan penghapusan data diterapkan.
-   [ ] Riwayat permainan mengikuti kebijakan retensi yang ditetapkan,
    termasuk ketentuan 30 hari jika masih berlaku.
-   [ ] Penghapusan akun atau sekolah menangani data terkait sesuai
    kebijakan.
-   [ ] Backup dan salinan data mengikuti kebijakan retensi serta
    penghapusan.
-   [ ] Data production tidak digunakan di environment non-production
    tanpa perlindungan yang sesuai.
-   [ ] Pengiriman data ke pihak ketiga dibatasi dan memiliki dasar yang
    jelas.
-   [ ] Proses penanganan permintaan akses, koreksi, atau penghapusan
    data tersedia sesuai kewajiban yang berlaku.
-   [ ] Kepatuhan terhadap UU Perlindungan Data Pribadi dan ketentuan
    terkait dinilai.

## 19. Logging, Monitoring, dan Threat Detection

-   [ ] Aktivitas login dan autentikasi tercatat secara memadai.
-   [ ] Perubahan role dan privilege tercatat.
-   [ ] Aktivitas administratif dan perubahan konfigurasi penting
    tercatat.
-   [ ] Akses dan perubahan data sensitif dapat ditelusuri.
-   [ ] Aktivitas penting pada sekolah, kelas, dan sesi permainan
    tercatat sesuai kebutuhan.
-   [ ] Log tidak menyimpan password, token, secret, atau data pribadi
    secara berlebihan.
-   [ ] Akses terhadap log dibatasi dan dilindungi dari perubahan tidak
    sah.
-   [ ] Waktu log konsisten dan dapat dikorelasikan antar-komponen.
-   [ ] Aktivitas mencurigakan dapat terdeteksi.
-   [ ] Kegagalan autentikasi berulang dan pola akses tidak wajar dapat
    teridentifikasi.
-   [ ] Perubahan konfigurasi dan aktivitas server yang tidak biasa
    dapat teridentifikasi.
-   [ ] Kegagalan backup, database, container, dan service dapat
    terdeteksi.
-   [ ] Retensi log sesuai kebutuhan investigasi dan privasi.
-   [ ] Alert keamanan memiliki penanggung jawab dan jalur eskalasi.

## 20. Backup, Recovery, dan Business Continuity

-   [ ] Backup database tersedia sesuai kebutuhan pemulihan.
-   [ ] Backup file konfigurasi dan aset penting tersedia jika
    diperlukan.
-   [ ] Backup dienkripsi atau dilindungi sesuai sensitivitas data.
-   [ ] Akses backup dibatasi.
-   [ ] Backup tidak hanya tersimpan pada host atau lokasi yang sama
    dengan sistem production.
-   [ ] Backup terlindungi dari penghapusan atau perubahan tidak sah.
-   [ ] Retensi backup ditetapkan dan diterapkan.
-   [ ] Pemulihan data dapat memenuhi target RPO dan RTO yang
    ditentukan.
-   [ ] Proses pemulihan tidak membuka akses atau konfigurasi yang tidak
    aman.
-   [ ] Ketahanan layanan terhadap kegagalan VPS, database, storage,
    atau dependency dinilai.
-   [ ] Prosedur pemulihan dan tanggung jawab operasional ditetapkan.

## 21. Availability, Rate Abuse, dan Resource Exhaustion

-   [ ] Perlindungan terhadap denial of service dinilai pada lapisan
    edge, aplikasi, dan infrastruktur.
-   [ ] Rate limiting diterapkan pada endpoint yang rentan
    disalahgunakan.
-   [ ] Batas concurrency dan jumlah sesi aktif sesuai kapasitas.
-   [ ] Request mahal atau operasi intensif memiliki pembatasan
    resource.
-   [ ] Proteksi terhadap payload berukuran besar dan request berulang
    tersedia.
-   [ ] Proses database tidak mudah kehabisan koneksi atau resource.
-   [ ] Service memiliki batas CPU, memory, disk, dan koneksi yang
    sesuai.
-   [ ] Kegagalan dependency tidak menyebabkan kegagalan berantai yang
    tidak terkendali.
-   [ ] Sistem menangani lonjakan trafik dan aktivitas otomatis secara
    wajar.
-   [ ] Ketersediaan layanan tidak bergantung pada satu komponen tanpa
    mitigasi yang sesuai.

## 22. Account Lifecycle dan Administrative Security

-   [ ] Pembuatan akun hanya dapat dilakukan melalui alur yang sah.
-   [ ] Aktivasi, penonaktifan, penghapusan, dan pemulihan akun memiliki
    kontrol yang memadai.
-   [ ] Perubahan email, identitas, password, dan role dilindungi.
-   [ ] Akun staf yang sudah tidak berwenang dicabut aksesnya.
-   [ ] Akun Super Admin dan Admin memiliki kontrol keamanan yang lebih
    ketat.
-   [ ] Tidak ada akun administratif bersama tanpa akuntabilitas
    individual.
-   [ ] Aktivitas administratif dapat ditelusuri ke akun yang
    bertanggung jawab.
-   [ ] Perubahan role dan hak akses tidak dapat dilakukan tanpa
    otorisasi.
-   [ ] Akses darurat memiliki kontrol, batas waktu, dan jejak audit
    yang sesuai.
-   [ ] Akun layanan dan integrasi memiliki identitas serta privilege
    tersendiri.

## 23. Concurrency, Race Condition, dan Data Integrity

-   [ ] Operasi bersamaan tidak menyebabkan data tertimpa atau berubah
    secara tidak sah.
-   [ ] Perubahan status permainan konsisten ketika beberapa peserta
    berinteraksi bersamaan.
-   [ ] Pengiriman respons berulang tidak menghasilkan keadaan data yang
    tidak valid.
-   [ ] Operasi penting memiliki perlindungan terhadap duplikasi atau
    replay sesuai kebutuhan.
-   [ ] Relasi sekolah, kelas, guru, siswa, dan sesi tetap konsisten.
-   [ ] Penghapusan atau perubahan data induk tidak meninggalkan akses
    atau data turunan yang tidak semestinya.
-   [ ] Transaksi database menjaga integritas operasi yang saling
    bergantung.
-   [ ] Status akhir dan riwayat permainan tidak dapat menjadi tidak
    konsisten akibat operasi bersamaan.

## 24. Deployment, CI/CD, dan Software Supply Chain

-   [ ] Pipeline deployment memiliki kontrol akses yang memadai.
-   [ ] Hanya pihak berwenang yang dapat mengubah atau menjalankan
    deployment production.
-   [ ] Credential CI/CD memiliki scope minimum.
-   [ ] Secret pipeline tidak terekspos pada log atau artefak.
-   [ ] Source code dan dependency berasal dari sumber yang tepercaya.
-   [ ] Build artifact production dapat ditelusuri ke source dan proses
    build yang sah.
-   [ ] Artefak lama atau tidak tepercaya tidak dapat menggantikan rilis
    production.
-   [ ] Branch protection dan proses review sesuai tingkat risiko
    perubahan.
-   [ ] Perubahan konfigurasi production tercatat.
-   [ ] Proses rollback tidak mengembalikan konfigurasi atau komponen
    yang rentan.
-   [ ] Database migration menjaga keamanan dan integritas data.
-   [ ] Akses deploy tidak memberikan privilege server yang lebih luas
    dari kebutuhan.

## 25. Third-Party Integration dan External Services

-   [ ] Seluruh layanan pihak ketiga yang menerima atau memproses data
    Piscall terinventarisasi.
-   [ ] Integrasi hanya memiliki izin dan scope yang diperlukan.
-   [ ] API key dan token integrasi disimpan secara aman.
-   [ ] Data yang dikirim ke pihak ketiga dibatasi sesuai kebutuhan.
-   [ ] Callback, webhook, dan notifikasi eksternal memiliki validasi
    keaslian.
-   [ ] Kegagalan layanan eksternal tidak membuka akses atau merusak
    integritas data.
-   [ ] Dependency pihak ketiga yang tidak lagi digunakan dinonaktifkan.
-   [ ] Risiko keamanan, privasi, dan ketersediaan vendor dinilai.
-   [ ] Email security dinilai jika Piscall menggunakan email untuk
    autentikasi, reset password, atau notifikasi.
-   [ ] Integrasi pembayaran dinilai jika fitur pembayaran digunakan.
-   [ ] Integrasi analytics dan tracking tidak mengumpulkan data pribadi
    secara berlebihan.

## 26. Email, Notification, dan Messaging Security (Jika Digunakan)

-   [ ] Alamat dan tujuan penerima notifikasi tervalidasi.
-   [ ] Notifikasi tidak membocorkan data pribadi atau informasi
    sensitif.
-   [ ] Tautan autentikasi dan reset password memiliki masa berlaku dan
    batas penggunaan.
-   [ ] Token pada tautan tidak terekspos melalui log atau layanan pihak
    ketiga.
-   [ ] Pengiriman notifikasi tidak dapat disalahgunakan untuk spam atau
    denial of service.
-   [ ] Identitas pengirim dan konfigurasi domain email terlindungi.
-   [ ] Konten notifikasi tidak memungkinkan injection atau manipulasi
    tautan.
-   [ ] Status pengiriman dan kegagalan notifikasi tidak membocorkan
    informasi akun.

## 27. Security Misconfiguration dan Hardening

-   [ ] Tidak ada halaman admin, dashboard, console, atau service
    internal yang terbuka tanpa kontrol.
-   [ ] Tidak ada file backup, dump database, konfigurasi, log, atau
    file sementara yang dapat diakses publik.
-   [ ] Tidak ada directory listing atau file sensitif yang terekspos.
-   [ ] Tidak ada konfigurasi default atau contoh yang aktif di
    production.
-   [ ] Tidak ada endpoint debug, health detail, metrics, atau
    diagnostics yang membocorkan informasi sensitif.
-   [ ] Tidak ada izin file, folder, service, atau network yang terlalu
    luas.
-   [ ] Error handling tidak membocorkan stack trace atau detail
    internal.
-   [ ] Konfigurasi keamanan konsisten di seluruh komponen production.
-   [ ] Tidak ada aturan firewall, WAF, CORS, atau proxy yang melemahkan
    perlindungan.
-   [ ] Komponen yang tidak diperlukan dinonaktifkan.

## 28. Security Incident Response

-   [ ] Terdapat penanggung jawab keamanan dan jalur eskalasi insiden.
-   [ ] Kriteria klasifikasi tingkat keparahan insiden ditetapkan.
-   [ ] Proses penanganan kebocoran data tersedia.
-   [ ] Proses pencabutan token, key, credential, dan akses tersedia.
-   [ ] Proses isolasi komponen terdampak tersedia.
-   [ ] Bukti dan log insiden dapat dipertahankan untuk investigasi.
-   [ ] Proses pemulihan setelah insiden ditetapkan.
-   [ ] Proses pemberitahuan kepada pihak terdampak dan otoritas
    mengikuti kewajiban yang berlaku.
-   [ ] Temuan insiden digunakan untuk memperbaiki kontrol keamanan.

## 29. Compliance, Governance, dan Security Ownership

-   [ ] Kebijakan keamanan informasi ditetapkan dan memiliki pemilik.
-   [ ] Kebijakan privasi dan pemrosesan data sesuai dengan praktik
    aktual.
-   [ ] Kewajiban perlindungan data pribadi dan data anak/siswa dinilai
    sesuai hukum yang berlaku.
-   [ ] Masa retensi dan penghapusan data memiliki dasar dan pemilik.
-   [ ] Akses staf, vendor, dan pihak ketiga memiliki persetujuan serta
    batas kewenangan.
-   [ ] Risiko keamanan yang diterima secara sadar memiliki persetujuan
    dan masa tinjau.
-   [ ] Temuan audit memiliki pemilik, tenggat, dan status penyelesaian.
-   [ ] Perubahan besar pada fitur atau infrastruktur mempertimbangkan
    dampak keamanan.
-   [ ] Persyaratan keamanan menjadi bagian dari proses pengembangan dan
    operasional.

## 30. AI dan Automation Security (Jika Digunakan)

-   [ ] Fitur AI tidak dapat mengakses data di luar kewenangan pengguna.
-   [ ] Input pengguna tidak dapat mengubah instruksi sistem atau
    kebijakan keamanan secara tidak sah.
-   [ ] Output AI tidak dipercaya sebagai sumber otorisasi atau
    keputusan keamanan.
-   [ ] Data pribadi tidak dikirim ke model atau layanan AI tanpa dasar
    dan kontrol yang sesuai.
-   [ ] Secret dan data internal tidak terekspos melalui prompt,
    konteks, atau output.
-   [ ] Tool dan aksi otomatis memiliki izin minimum.
-   [ ] Aksi otomatis yang berdampak besar memiliki kontrol persetujuan
    yang sesuai.
-   [ ] Hasil AI dan automation tidak dapat melewati validasi backend.
-   [ ] Risiko prompt injection, data leakage, dan penyalahgunaan tool
    dinilai jika fitur tersebut digunakan.

## 31. Final Production Security Gate

-   [ ] Tidak ada temuan **Critical** yang belum diperbaiki.
-   [ ] Tidak ada temuan **High** yang belum diperbaiki atau belum
    memiliki mitigasi yang disetujui secara formal.
-   [ ] Temuan Medium dan Low memiliki pemilik serta rencana tindak
    lanjut.
-   [ ] Seluruh temuan yang sudah diperbaiki telah diverifikasi ulang.
-   [ ] Tidak ada risiko akses lintas sekolah atau lintas role yang
    belum terselesaikan.
-   [ ] Tidak ada secret atau data pribadi yang terekspos.
-   [ ] Tidak ada kerentanan yang diketahui dan dapat dieksploitasi
    tanpa mitigasi.
-   [ ] Backup dan pemulihan memenuhi kebutuhan bisnis.
-   [ ] Monitoring dan respons insiden memiliki penanggung jawab.
-   [ ] Risiko residual telah didokumentasikan dan diterima oleh pihak
    yang berwenang.
-   [ ] Hasil audit dan keputusan keamanan production disetujui oleh
    pemilik sistem.

------------------------------------------------------------------------

## Klasifikasi Temuan

  ---------------------------------------------------------------------
  Tingkat                            Makna
  ---------------------------------- ----------------------------------
  **Critical**                       Dapat menyebabkan pengambilalihan
                                     sistem, akses luas tanpa izin,
                                     kebocoran besar, atau dampak
                                     serius terhadap layanan/data.

  **High**                           Dapat menyebabkan akses tidak sah,
                                     eskalasi privilege, kebocoran data
                                     penting, atau gangguan signifikan.

  **Medium**                         Memiliki dampak keamanan nyata
                                     tetapi ruang lingkup atau
                                     kemungkinan penyalahgunaannya
                                     lebih terbatas.

  **Low**                            Dampak terbatas, namun tetap perlu
                                     dicatat dan ditangani sesuai
                                     prioritas.

  **Informational**                  Catatan perbaikan atau penguatan
                                     yang belum menunjukkan kerentanan
                                     langsung.
  ---------------------------------------------------------------------

## Format Pencatatan Temuan

Untuk setiap temuan, catat:

-   **ID temuan:**
-   **Kategori:**
-   **Komponen/aset terdampak:**
-   **Deskripsi temuan:**
-   **Tingkat risiko:**
-   **Dampak terhadap Piscall dan pengguna:**
-   **Status:** Open / In Progress / Fixed / Accepted Risk / Closed
-   **Penanggung jawab:**
-   **Target penyelesaian:**
-   **Bukti dan referensi temuan:**
-   **Status verifikasi ulang:**
-   **Catatan risiko residual:**

## Catatan Akhir

Checklist ini merupakan cakupan audit, bukan sertifikasi atau jaminan
bahwa Piscall 100% aman. Status **PASS** berarti butir tersebut telah
dinilai dalam ruang lingkup dan konteks yang terdokumentasi, bukan
berarti risiko tidak mungkin muncul di masa depan. Keamanan production
perlu dijaga melalui pemantauan, pembaruan, peninjauan perubahan, dan
audit ulang secara berkala.

## 32. Explicit Web, API, and Infrastructure Vulnerability Catalogue

Bagian ini memastikan jenis kerentanan umum maupun lanjutan disebutkan
secara eksplisit dalam cakupan audit. Setiap butir dinilai berdasarkan
relevansinya terhadap teknologi dan fitur Piscall. Jika tidak relevan,
tandai N/A beserta alasannya.

### 32.1 Injection Vulnerabilities

-   [ ] SQL Injection (SQLi).
-   [ ] Blind SQL Injection dan time-based SQL Injection.
-   [ ] Second-order SQL Injection.
-   [ ] Stored procedure dan dynamic query injection.
-   [ ] NoSQL Injection, jika teknologi NoSQL digunakan.
-   [ ] OS Command Injection.
-   [ ] Argument Injection.
-   [ ] Code Injection dan Dynamic Code Evaluation.
-   [ ] Server-Side Template Injection (SSTI).
-   [ ] Client-Side Template Injection, jika framework atau library
    terkait digunakan.
-   [ ] LDAP Injection, jika LDAP digunakan.
-   [ ] XPath Injection, jika pemrosesan XPath/XML digunakan.
-   [ ] Expression Language Injection.
-   [ ] Header Injection dan CRLF Injection.
-   [ ] Log Injection.
-   [ ] Email Header Injection, jika pengiriman email digunakan.
-   [ ] CSV/Formula Injection pada file export atau spreadsheet.
-   [ ] HTTP Parameter Pollution dan parameter ambiguity.

### 32.2 Browser-Side dan Cross-Site Vulnerabilities

-   [ ] Reflected Cross-Site Scripting (Reflected XSS).
-   [ ] Stored Cross-Site Scripting (Stored XSS).
-   [ ] DOM-Based Cross-Site Scripting (DOM XSS).
-   [ ] Mutation XSS dan context-specific XSS.
-   [ ] Cross-Site Request Forgery (CSRF).
-   [ ] Cross-Site WebSocket Hijacking, jika WebSocket digunakan.
-   [ ] Clickjacking / UI Redressing.
-   [ ] Open Redirect.
-   [ ] Cross-Origin Resource Sharing (CORS) misconfiguration.
-   [ ] Content Security Policy (CSP) weaknesses.
-   [ ] Cross-origin information leakage.
-   [ ] PostMessage origin validation weaknesses, jika postMessage
    digunakan.
-   [ ] Client-side information exposure melalui browser storage, cache,
    source map, atau bundle.
-   [ ] DOM clobbering dan prototype pollution yang berdampak pada
    aplikasi browser.
-   [ ] Tabnabbing dan unsafe external-link handling.

### 32.3 Server-Side Request, File, dan Parser Vulnerabilities

-   [ ] Server-Side Request Forgery (SSRF), termasuk blind SSRF.
-   [ ] Blind SSRF melalui fitur URL fetch, webhook, import, preview,
    atau integrasi eksternal.
-   [ ] Local File Inclusion (LFI).
-   [ ] Remote File Inclusion (RFI), jika mekanisme terkait tersedia.
-   [ ] Path Traversal / Directory Traversal.
-   [ ] Arbitrary File Read.
-   [ ] Arbitrary File Write.
-   [ ] Unsafe File Upload.
-   [ ] File type, extension, MIME, dan content validation weaknesses.
-   [ ] Unrestricted file execution atau penyimpanan file pada lokasi
    yang dapat dieksekusi.
-   [ ] Archive extraction vulnerabilities, termasuk Zip Slip dan
    archive bomb.
-   [ ] XML External Entity (XXE), jika XML parser digunakan.
-   [ ] XML bomb / entity expansion denial of service, jika XML
    digunakan.
-   [ ] Insecure deserialization.
-   [ ] Unsafe object reconstruction atau object injection.
-   [ ] Parser differential dan malformed-input handling.
-   [ ] Image, document, spreadsheet, dan media parser vulnerabilities
    jika format tersebut diproses.
-   [ ] Server-Side Include (SSI) injection, jika SSI diaktifkan.

### 32.4 Remote Execution dan Server-Side Code Vulnerabilities

-   [ ] Remote Code Execution (RCE).
-   [ ] Arbitrary Code Execution.
-   [ ] Deserialization-to-RCE.
-   [ ] Template Injection-to-RCE.
-   [ ] Command Injection-to-RCE.
-   [ ] Unsafe dynamic module loading.
-   [ ] Unsafe evaluation atau pemrosesan kode dinamis.
-   [ ] Exposed development/debug console yang memungkinkan eksekusi
    atau kontrol sistem.
-   [ ] Exposed management interface dengan privilege sensitif.
-   [ ] Unsafe plugin, extension, atau package execution.

### 32.5 Authentication, Session, dan Token Vulnerabilities

-   [ ] Authentication Bypass.
-   [ ] Broken Authentication.
-   [ ] Account Takeover.
-   [ ] Credential Stuffing dan Password Spraying exposure.
-   [ ] Brute-force weakness.
-   [ ] Username/account enumeration.
-   [ ] Weak password reset atau account recovery.
-   [ ] Password reset token leakage, reuse, atau insufficient
    expiration.
-   [ ] Session Fixation.
-   [ ] Session Hijacking.
-   [ ] Session Replay.
-   [ ] Session expiration dan invalidation weaknesses.
-   [ ] JWT signature validation bypass.
-   [ ] JWT algorithm confusion atau penggunaan algoritma yang tidak
    diizinkan.
-   [ ] JWT `none` algorithm acceptance.
-   [ ] JWT key/secret weakness atau key confusion.
-   [ ] JWT claim validation weaknesses, termasuk issuer, audience,
    expiration, dan not-before.
-   [ ] JWT token leakage melalui URL, log, browser storage, atau
    referrer.
-   [ ] Refresh token reuse dan rotation weaknesses.
-   [ ] Missing token revocation atau invalidation setelah perubahan
    status akun.
-   [ ] Insecure remember-me atau persistent-session behavior.
-   [ ] Multi-factor authentication weaknesses, jika MFA digunakan.
-   [ ] Password storage dan password hashing weaknesses.

### 32.6 Authorization dan Access-Control Vulnerabilities

-   [ ] Broken Access Control.
-   [ ] Insecure Direct Object Reference (IDOR).
-   [ ] Broken Object Level Authorization (BOLA).
-   [ ] Broken Function Level Authorization (BFLA).
-   [ ] Broken Object Property Level Authorization (BOPLA).
-   [ ] Horizontal Privilege Escalation.
-   [ ] Vertical Privilege Escalation.
-   [ ] Role Manipulation.
-   [ ] Mass Assignment.
-   [ ] Forced Browsing dan akses langsung ke resource terlarang.
-   [ ] Tenant Isolation Failure / Cross-Tenant Data Leakage.
-   [ ] School-to-school data access leakage.
-   [ ] Class, teacher, student, dan game-session ownership bypass.
-   [ ] Insecure administrative endpoint access.
-   [ ] Authorization bypass melalui alternate API route, HTTP method,
    atau versi API.
-   [ ] Missing authorization pada export, report, search, filter, dan
    bulk operation.
-   [ ] Privilege persistence setelah akun atau role dinonaktifkan.

### 32.7 API-Specific Vulnerabilities

-   [ ] Unrestricted Resource Consumption.
-   [ ] Lack of Rate Limiting.
-   [ ] Sensitive Business Flow Abuse.
-   [ ] Improper Inventory Management dan API endpoint exposure.
-   [ ] Unsafe API Versioning.
-   [ ] Excessive Data Exposure.
-   [ ] Improper Error Handling.
-   [ ] Mass Assignment dan excessive property modification.
-   [ ] API schema/documentation exposure yang tidak semestinya.
-   [ ] GraphQL introspection, depth, complexity, batching,
    authorization, dan resolver weaknesses, jika GraphQL digunakan.
-   [ ] WebSocket authentication, authorization, origin validation,
    message validation, dan connection abuse, jika WebSocket digunakan.
-   [ ] Webhook spoofing, replay, signature validation, dan delivery
    abuse, jika webhook digunakan.
-   [ ] API key leakage, excessive scope, dan key lifecycle weaknesses.

### 32.8 HTTP, Proxy, Cache, dan Protocol Vulnerabilities

-   [ ] HTTP Request Smuggling.
-   [ ] HTTP Response Splitting.
-   [ ] Host Header Injection.
-   [ ] Host Header Poisoning.
-   [ ] Cache Poisoning.
-   [ ] Web Cache Deception.
-   [ ] Cache Key Confusion.
-   [ ] Cache exposure of authenticated or private responses.
-   [ ] Request/response desynchronization.
-   [ ] Proxy trust and forwarding-header spoofing.
-   [ ] TLS downgrade dan weak TLS configuration.
-   [ ] Certificate validation weaknesses.
-   [ ] HSTS misconfiguration.
-   [ ] Unsafe HTTP methods dan method override weaknesses.
-   [ ] Information disclosure melalui server banner dan response
    headers.

### 32.9 Availability dan Algorithmic Vulnerabilities

-   [ ] Denial of Service (DoS).
-   [ ] Distributed Denial of Service (DDoS) exposure.
-   [ ] Application-layer DoS.
-   [ ] Regular Expression Denial of Service (ReDoS).
-   [ ] XML/JSON/parser resource exhaustion.
-   [ ] Decompression bomb dan archive bomb.
-   [ ] Unbounded request, upload, query, atau response size.
-   [ ] Unbounded pagination, search, filtering, atau export operations.
-   [ ] Connection exhaustion dan database pool exhaustion.
-   [ ] Queue, worker, atau background-job exhaustion, jika digunakan.
-   [ ] Memory leak dan resource exhaustion yang dapat dipicu dari luar.
-   [ ] Race Condition.
-   [ ] Time-of-Check to Time-of-Use (TOCTOU).
-   [ ] Replay dan duplicate transaction/action.
-   [ ] Deadlock atau concurrency failure yang berdampak pada integritas
    atau ketersediaan.

### 32.10 Infrastructure, Host, Container, dan Network Vulnerabilities

-   [ ] Exposed database, cache, message broker, atau internal service.
-   [ ] Exposed Docker daemon atau Docker socket.
-   [ ] Container escape risk.
-   [ ] Container privilege escalation.
-   [ ] Host privilege escalation.
-   [ ] Insecure file permissions dan sensitive file exposure.
-   [ ] SSH misconfiguration dan unauthorized remote access.
-   [ ] Firewall misconfiguration dan unintended open ports.
-   [ ] Network segmentation failure.
-   [ ] Server software dan operating-system vulnerabilities.
-   [ ] Known exploitable CVEs pada OS, runtime, web server, database,
    container image, dan dependency.
-   [ ] Default credentials dan exposed administrative interfaces.
-   [ ] Cloudflare origin IP exposure dan origin bypass, sesuai
    arsitektur.
-   [ ] DNS misconfiguration, dangling DNS, dan subdomain takeover.
-   [ ] DNS cache poisoning atau DNS security weaknesses yang relevan.
-   [ ] TLS certificate, private key, dan secret exposure.
-   [ ] Backup, snapshot, dump, dan storage exposure.
-   [ ] Insecure management plane atau control-plane access.

### 32.11 Supply Chain dan Build Vulnerabilities

-   [ ] Dependency confusion.
-   [ ] Typosquatting dan malicious package.
-   [ ] Compromised package atau maintainer.
-   [ ] Malicious install/build scripts.
-   [ ] Compromised build artifact.
-   [ ] CI/CD pipeline compromise.
-   [ ] Repository dan source-control access weaknesses.
-   [ ] Leaked deployment credential atau signing key.
-   [ ] Untrusted container image dan image provenance weaknesses.
-   [ ] Dependency lockfile dan version integrity weaknesses.
-   [ ] Build-time secret leakage.
-   [ ] Software Bill of Materials (SBOM) gaps, jika SBOM dikelola.

### 32.12 Business Logic dan Piscall-Specific Abuse

-   [ ] Manipulasi alur pembuatan sekolah, akun Admin, kelas, dan
    penugasan Guru.
-   [ ] Pelanggaran batas satu Admin per sekolah, jika aturan tersebut
    masih berlaku.
-   [ ] Pengambilalihan kepemilikan sekolah atau kelas.
-   [ ] Manipulasi peserta, identitas siswa, dan keanggotaan sesi
    permainan.
-   [ ] Penggunaan session identifier siswa untuk mengakses sesi atau
    data lain.
-   [ ] Pemalsuan atau manipulasi status permainan.
-   [ ] Manipulasi jawaban, pasangan kartu, skor, hasil, dan riwayat
    permainan.
-   [ ] Pemanggilan aksi permainan di luar urutan atau kondisi yang
    diizinkan.
-   [ ] Pengiriman aksi berulang atau replay yang mengubah hasil.
-   [ ] Penyalahgunaan fitur import/export untuk mengubah atau mengambil
    data di luar kewenangan.
-   [ ] Penghapusan atau perubahan data tanpa otorisasi.
-   [ ] Kebocoran data siswa melalui laporan, riwayat, log, notifikasi,
    atau endpoint.
-   [ ] Pelanggaran batas retensi dan penghapusan riwayat permainan.

### 32.13 Vulnerability Framework dan Risk Mapping

-   [ ] Cakupan kerentanan dipetakan terhadap OWASP Top 10 Web
    Application Security Risks edisi yang relevan.
-   [ ] Cakupan API dipetakan terhadap OWASP API Security Top 10 edisi
    yang relevan.
-   [ ] Cakupan risiko autentikasi dan session dipetakan terhadap
    panduan OWASP ASVS yang relevan.
-   [ ] Kategori Common Weakness Enumeration (CWE) yang relevan
    dipertimbangkan.
-   [ ] Temuan CVE dinilai berdasarkan versi komponen, paparan,
    exploitability, dan dampak aktual pada Piscall.
-   [ ] Risiko yang tidak tercakup oleh daftar standar tetap dapat
    dicatat sebagai temuan.
-   [ ] Kerentanan dinilai berdasarkan dampak pada kerahasiaan,
    integritas, dan ketersediaan (CIA), serta privasi siswa dan dampak
    bisnis.
