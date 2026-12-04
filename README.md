# PhillyoGo

## Apa Itu PhillyoGo?

PhillyoGo adalah aplikasi permainan edukatif untuk membantu siswa berbagi dan membahas permasalahan secara aman, terarah, dan menyenangkan bersama teman sekelas.

Siswa menuliskan nama dan satu hal yang ingin dibagikan. Guru kemudian memandu jalannya permainan melalui topik, kartu, kelompok, dan giliran bermain.

PhillyoGo membuat aktivitas berbagi di kelas terasa lebih interaktif, tidak kaku, dan tetap berada dalam pendampingan guru.

## Untuk Siapa?

### Siswa

Siswa dapat:

- Bergabung menggunakan kode room.
- Mengetahui topik yang sedang dibahas.
- Menuliskan nama dan hal yang ingin dibagikan.
- Mengikuti permainan bersama teman sekelas.
- Mengetahui kelompoknya ketika mode kelompok digunakan.
- Melanjutkan permainan jika sempat keluar dari aplikasi.

### Guru

Guru dapat:

- Membuat permainan untuk kelas.
- Memilih topik pembahasan.
- Melihat siswa yang sudah bergabung.
- Memilih permainan berkelompok atau tanpa kelompok.
- Memantau jalannya permainan.
- Mengatur giliran dan kartu permainan.
- Menjeda dan melanjutkan permainan.
- Melihat hasil dan riwayat permainan.

### Admin Sekolah

Admin sekolah dapat mengelola kelas, guru, dan topik pembahasan yang digunakan dalam kegiatan belajar.

### Pengelola Sekolah

Pengelola sekolah dapat mengatur sekolah-sekolah yang menggunakan PhillyoGo dan memastikan akses pengguna sesuai kebutuhan.

## Manfaat PhillyoGo

- Membantu siswa lebih berani menyampaikan hal yang sedang mereka hadapi.
- Membuka ruang diskusi yang lebih aman dan terarah.
- Membantu guru memahami dinamika kelas melalui aktivitas bersama.
- Mengubah aktivitas berbagi menjadi pengalaman yang interaktif.
- Mendorong empati dan saling memahami antarsiswa.
- Membuat kegiatan kelas lebih hidup dengan tetap mempertahankan peran guru sebagai pendamping.
- Menyediakan riwayat kegiatan untuk ditinjau kembali.

## Cara Penggunaan

1. Guru menyiapkan kelas dan membuat permainan.
2. Guru memilih topik yang ingin dibahas.
3. Siswa membuka aplikasi dan memasukkan kode room.
4. Siswa mengisi nama serta hal yang ingin dibagikan.
5. Guru melihat siapa saja yang sudah bergabung.
6. Guru memulai permainan setelah peserta siap.
7. Siswa mengikuti permainan sesuai kelompok dan giliran masing-masing.
8. Guru dapat menjeda permainan kapan saja dan melanjutkannya kembali.
9. Hasil permainan dapat dilihat setelah sesi selesai.

## Mode Permainan

### Mode Kelompok

Siswa dibagi ke dalam beberapa kelompok. Saat permainan dimulai, setiap siswa dapat melihat nomor kelompoknya, misalnya **Kelompok 2**.

### Mode Semua Siswa

Siswa mengikuti permainan tanpa pembagian kelompok. Pada mode ini, label kelompok tidak ditampilkan.

## Topik Pembahasan

Guru memilih topik sebelum permainan dimulai. Topik tersebut ditampilkan kepada siswa saat mengisi nama dan masalah, saat menunggu permainan, dan ketika permainan berlangsung.

Dengan begitu, siswa selalu mengetahui konteks pembahasan yang sedang dilakukan.

## Menunggu Permainan

Saat siswa sudah bergabung, guru dapat melihat nama-nama peserta yang telah masuk ke room. Daftar peserta akan diperbarui ketika ada siswa baru yang bergabung, keluar, atau kembali masuk.

Setelah permainan dimulai, tampilan guru berubah menjadi pemantauan kelompok dan giliran permainan.

## Jika Siswa Keluar dari Aplikasi

Jika siswa keluar ketika permainan sedang dijeda, permainan tetap tersimpan. Saat siswa kembali ke room yang sama, siswa dapat melanjutkan permainan sebelumnya selama sesi masih tersedia.

Kelompok, giliran, dan perkembangan permainan tidak dibuat ulang dari awal.

## Privasi dan Pendampingan

PhillyoGo digunakan dalam konteks kelas dan berada di bawah pendampingan guru. Siswa membagikan hal yang ingin disampaikan sesuai kenyamanan masing-masing.

Guru berperan memilih topik, menjaga jalannya aktivitas, dan membantu menciptakan suasana diskusi yang saling menghargai.

## Status Pengembangan

Alur utama yang sudah tersedia:

- Pengelolaan sekolah, kelas, guru, dan topik.
- Pembuatan permainan dan room.
- Student bergabung menggunakan kode room.
- Pengisian nama dan hal yang ingin dibagikan.
- Tampilan topik untuk siswa.
- Tampilan peserta yang sudah bergabung.
- Permainan individu dan kelompok.
- Pause dan resume permainan.
- Pemulihan permainan saat siswa kembali.
- Pemantauan dan riwayat permainan.

## Anggaran Tahunan

Estimasi Rencana Anggaran Biaya (RAB) pengembangan dan operasional selama
12 bulan tersedia di [RAB_PHILLYOGO_1_TAHUN.md](RAB_PHILLYOGO_1_TAHUN.md).

## Stack dan Alur Aplikasi

Dokumen ini mencatat teknologi dan alur yang benar-benar digunakan oleh aplikasi PhillyoGo.

### Arsitektur

```text
Browser
  -> Cloudflare Pages
  -> React/Vite
  -> REST API dan Socket.IO
  -> Node.js/Express
  -> MySQL
```

Frontend adalah aplikasi React/Vite yang membangun aset statis untuk Cloudflare Pages. Backend adalah Node.js/Express yang melayani REST API dan realtime Socket.IO. Backend terhubung langsung ke MySQL melalui `mysql2`.

Tidak ada dependency Parse SDK atau Parse Server. Back4App/Aiven diperlakukan sebagai provider hosting dan database pada konfigurasi lama, bukan sebagai komponen aplikasi yang dipanggil langsung oleh source code.

### Deployment saat ini dan target

| Komponen | Deployment saat ini | Target deployment |
| --- | --- | --- |
| Frontend | Cloudflare Pages | Tetap Cloudflare Pages |
| Backend | Back4App | Hostinger KVM 2 |
| Database | Aiven MySQL dengan TLS | MySQL 8 pada Hostinger KVM 2 |
| OS VPS | Belum digunakan sebagai target utama | Ubuntu Server 24.04 LTS |
| Runtime backend | Node.js/Express | Node.js 22 dalam Docker container |
| Reverse proxy | Dikelola provider lama | Nginx |
| TLS | Dikelola provider lama | Certbot/Let’s Encrypt |
| DNS | Cloudflare | Cloudflare DNS |
| Process manager target | Tidak diperlukan pada provider lama | Docker restart policy; PM2 tidak digunakan |
| Database exposure target | Aiven melalui TLS | Port MySQL tidak dipublikasikan ke internet |

Kondisi Back4App dan Aiven di atas tercatat sebagai arsitektur lama yang akan dimigrasikan. Repository ini juga menyediakan Dockerfile dan konfigurasi Wrangler untuk jalur container dan Cloudflare Workers. Jalur Workers bukan target migrasi utama saat ini.

Target Hostinger menggunakan satu KVM 2 untuk backend dan MySQL. Backend dan database diharapkan berkomunikasi melalui jaringan Docker internal. Nginx menerima HTTPS, lalu meneruskan traffic ke container backend. UFW, SSH dengan public key, Fail2ban, dan firewall Hostinger digunakan untuk hardening VPS.

Sertifikat, Docker Compose target, dan konfigurasi Nginx perlu disiapkan saat proses migration; keduanya belum dikunci sebagai file root dalam repository pada kondisi ini.

### Stack frontend

| Area | Teknologi |
| --- | --- |
| Framework UI | React 19.2.8 (terpasang 19.3.0) |
| Routing | React Router 7.1.1 (terpasang 7.18.3) |
| Build | Vite 8.3.0 |
| Styling | Tailwind CSS 3.4.19, PostCSS 8.5.28, Autoprefixer 10.6.0 |
| HTTP state | TanStack React Query 5.106.0 |
| HTTP client | Axios 1.7.9 (terpasang 1.20.0) |
| Realtime | Socket.IO Client 4.8.1 (terpasang 4.8.3) |
| QR code | `qrcode` 1.5.4 |
| Lint | ESLint 10.10.0 dan plugin React |

### Stack backend

| Area | Teknologi |
| --- | --- |
| Runtime | Node.js 22, ES Modules |
| HTTP | Express 4.21.1 (terpasang 4.22.2) |
| Realtime | Socket.IO 4.8.0 (terpasang 4.8.3) |
| Database | MySQL 8 melalui `mysql2` 3.13.0 (terpasang 3.24.4) |
| Autentikasi | JSON Web Token 9.0.2 (terpasang 9.0.3) dan bcryptjs 2.4.3 |
| Validasi | Zod 3.23.8 (terpasang 3.25.76) |
| Security | Helmet 8.0.0 (terpasang 8.3.0), CORS 2.8.5, cookie-parser 1.4.6 |
| Import/data | Multer 2.3.0, `xlsx` 0.18.5 |
| Identitas | UUID 11.0.3 |
| Konfigurasi | dotenv 16.4.5 (terpasang 16.6.1) |
| Testing | Node test runner, Supertest 7.0.0 (terpasang 7.2.2), Socket.IO Client 4.8.3 |

### Dependency yang digunakan

Versi package dideklarasikan di `frontend/package.json` dan `backend/package.json`. Versi yang terpasang dikunci oleh `package-lock.json` pada masing-masing folder.

**Frontend — dependency runtime**

| Package | Versi manifest | Versi terpasang | Fungsi |
| --- | --- | --- | --- |
| `react` | ^19.2.8 | 19.3.0 | UI framework |
| `react-dom` | ^19.2.8 | 19.3.0 | DOM renderer |
| `react-router-dom` | ^7.1.1 | 7.18.3 | Routing SPA |
| `@tanstack/react-query` | ^5.106.0 | 5.106.0 | Query/cache state server |
| `axios` | ^1.7.9 | 1.20.0 | HTTP REST client |
| `socket.io-client` | ^4.8.1 | 4.8.3 | Realtime client |
| `qrcode` | ^1.5.4 | 1.5.4 | QR code room |

**Frontend — dependency development/build**

| Package | Versi manifest | Versi terpasang | Fungsi |
| --- | --- | --- | --- |
| `vite` | ^8.3.0 | 8.3.0 | Bundler/dev server |
| `@vitejs/plugin-react` | ^6.1.1 | 6.1.1 | React transform/Vite plugin |
| `tailwindcss` | ^3.4.19 | 3.4.19 | Utility CSS |
| `postcss` | ^8.5.28 | 8.5.28 | CSS processing |
| `autoprefixer` | ^10.6.0 | 10.6.0 | Vendor prefix |
| `eslint` | ^10.10.0 | 10.10.0 | Lint |
| `@eslint/js` | ^10.0.1 | 10.0.1 | ESLint base config |
| `eslint-plugin-react-hooks` | ^7.1.1 | 7.1.1 | Hook rules |
| `eslint-plugin-react-refresh` | ^0.5.6 | 0.5.6 | Refresh rules |
| `globals` | ^17.12.0 | 17.12.0 | Global environment names |
| `@types/react` | ^19.2.18 | 19.3.0 | React typings |
| `@types/react-dom` | ^19.2.7 | 19.3.0 | React DOM typings |

**Backend — dependency runtime**

| Package | Versi manifest | Versi terpasang | Fungsi |
| --- | --- | --- | --- |
| `express` | ^4.21.1 | 4.22.2 | HTTP framework |
| `socket.io` | ^4.8.0 | 4.8.3 | Realtime server |
| `mysql2` | ^3.13.0 | 3.24.4 | MySQL connection/pool |
| `jsonwebtoken` | ^9.0.2 | 9.0.3 | Access/refresh JWT |
| `bcryptjs` | ^2.4.3 | 2.4.3 | Password hash |
| `zod` | ^3.23.8 | 3.25.76 | Request schema/validation |
| `helmet` | ^8.0.0 | 8.3.0 | HTTP security headers |
| `cors` | ^2.8.5 | 2.8.6 | Cross-origin policy |
| `cookie-parser` | ^1.4.6 | 1.4.7 | Refresh cookie |
| `dotenv` | ^16.4.5 | 16.6.1 | Environment file |
| `multer` | ^2.3.0 | 2.3.0 | Multipart upload |
| `xlsx` | ^0.18.5 | 0.18.5 | Excel import |
| `uuid` | ^11.0.3 | 11.1.1 | Participant/session UUID |

**Backend — dependency development/test**

| Package | Versi manifest | Versi terpasang | Fungsi |
| --- | --- | --- | --- |
| `supertest` | ^7.0.0 | 7.2.2 | HTTP integration test |
| `socket.io-client` | ^4.8.3 | 4.8.3 | Socket integration test |
| `wrangler` | ^4.0.0 | 4.154.0 | Cloudflare Workers tooling |

`wrangler` tersedia sebagai tooling untuk jalur Cloudflare Workers yang masih ada di repository, tetapi alur utama migrasi dan runtime aplikasi memakai Express/Socket.IO.

### Struktur file repository

```text
prototype-1/
├── README.md
├── render.yaml
├── figma-wireframe.svg
├── GANTT_TASK_LIST.md
├── RAB_PHILLYOGO_1_TAHUN.md
├── SUCCESSFUL_FLOW.md
├── TECHNICAL_PERFORMANCE_IMPROVEMENT_PLAN.md
├── backend/
│   ├── Dockerfile
│   ├── package.json
│   ├── package-lock.json
│   ├── wrangler.jsonc
│   ├── aiven-ca.pem
│   ├── .env.example
│   ├── database/
│   │   ├── migrations/
│   │   │   ├── 001_initial_schema.sql
│   │   │   ├── 002_student_enrollment_model.sql
│   │   │   ├── 003_class_uniqueness.sql
│   │   │   ├── 004_participant_student.sql
│   │   │   ├── 005_unique_active_student_year.sql
│   │   │   ├── 006_allow_class_identity_across_years.sql
│   │   │   ├── 007_teacher_nip.sql
│   │   │   ├── 008_group_leader.sql
│   │   │   ├── 009_backfill_group_leaders.sql
│   │   │   └── 010_performance_indexes.sql
│   │   ├── DATABASE_ERD.md
│   │   └── DATABASE_ERD.drawio
│   ├── src/
│   │   ├── app.js
│   │   ├── server.js
│   │   ├── config/
│   │   ├── constants/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── repositories/
│   │   ├── routes/
│   │   ├── scripts/
│   │   ├── services/
│   │   ├── sockets/
│   │   ├── utils/
│   │   └── validators/
│   ├── scripts/
│   │   ├── api-test-runner.js
│   │   └── socket-api-test-runner.js
│   └── tests/
│       ├── cors.test.js
│       ├── foundation.test.js
│       ├── matching.test.js
│       ├── prd-hardening.test.js
│       └── socket.integration.test.js
├── frontend/
│   ├── package.json
│   ├── package-lock.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── eslint.config.js
│   ├── index.html
│   ├── public/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       ├── assets/
│       ├── components/
│       │   ├── admin/
│       │   ├── common/
│       │   ├── feedback/
│       │   ├── form/
│       │   ├── game/
│       │   ├── layout/
│       │   └── teacher/
│       ├── context/
│       ├── hooks/
│       ├── layouts/
│       ├── pages/
│       │   ├── admin/
│       │   ├── auth/
│       │   ├── student/
│       │   ├── super-admin/
│       │   └── teacher/
│       ├── routes/
│       ├── services/
│       │   ├── api/
│       │   └── socket/
│       ├── store/
│       ├── styles/
│       └── utils/
├── prd/
├── deploy/
├── reference/
├── reference-modul/
└── analitics/
```

Struktur di atas menyoroti source dan konfigurasi yang dipakai aplikasi. File build `dist/` dan `node_modules/` tidak disimpan sebagai source utama; dependency hasil instalasi tidak perlu didokumentasikan sebagai struktur source.

### Struktur internal backend

```text
backend/src/
├── app.js                       Express app, middleware, CORS, health routes
├── server.js                    HTTP server, Socket.IO, lifecycle, retention interval
├── config/
│   ├── env.js                   Normalisasi environment
│   ├── database.js              Pool dan metrik MySQL
│   ├── socket.js                Server Socket.IO
│   └── realtime.js              Instance realtime bersama
├── constants/                   Role, status, mode, dan event
├── controllers/                 Request/response HTTP
├── middleware/                  Auth, role, school, validation, rate limit, logging
├── repositories/                SQL dan akses row/transaksi MySQL
├── routes/                      Registrasi endpoint REST
├── scripts/                     Migration, seed, reset, dan cleanup
├── services/                    Business logic dan orkestrasi
├── sockets/                     Game/room/auth/monitor Socket.IO
├── utils/                       JWT, password, room code, state machine, logger
└── validators/                  Skema validasi Zod
```

Alur request backend:

```text
Route
  -> Middleware auth/role/school/rate-limit/validation
  -> Controller
  -> Service
  -> Repository
  -> MySQL
```

Folder `controllers/`, `services/`, dan `repositories/` memisahkan HTTP transport, aturan bisnis, dan SQL. `src/sockets/` menangani state realtime terpisah dari REST.

### Struktur internal frontend

```text
frontend/src/
├── App.jsx
├── main.jsx
├── components/
│   ├── admin/
│   ├── common/
│   ├── feedback/
│   ├── form/
│   ├── game/
│   ├── layout/
│   └── teacher/
├── context/                     AuthContext dan GameContext
├── hooks/                       Auth, room, game, socket, participant hooks
├── layouts/                     Layout Super Admin, Admin, Guru, Student, Auth
├── pages/
│   ├── auth/
│   ├── super-admin/
│   ├── admin/
│   ├── teacher/
│   └── student/
├── routes/
│   ├── AppRouter.jsx
│   ├── ProtectedRoute.jsx
│   ├── RoleRoute.jsx
│   └── roleHome.js
├── services/
│   ├── api/                     REST boundary per domain
│   └── socket/                  Socket.IO/Worker realtime boundary
├── store/
├── styles/
└── utils/                       Formatter, storage, validation, konstanta
```

`AppRouter.jsx` memetakan role dan lifecycle halaman. `services/api/` adalah satu-satunya boundary REST; `services/socket/` adalah boundary realtime. Context/hooks menengah state auth dan game.

### Komponen frontend

- `pages/`: halaman berdasarkan role dan lifecycle room.
- `components/`: komponen UI dan kartu permainan.
- `layouts/`: shell halaman.
- `routes/`: protected route dan route siswa.
- `context/` serta `hooks/`: autentikasi, state aplikasi, realtime, dan pemulihan sesi.
- `services/api/`: boundary HTTP.
- `services/socket/`: boundary Socket.IO.
- `utils/`: penyimpanan sesi, validasi, formatter, dan konstanta.

### Komponen backend

- `src/routes/`: registrasi REST API.
- `src/controllers/`: request/response HTTP.
- `src/services/`: business logic dan orkestrasi.
- `src/repositories/`: query dan transaksi MySQL.
- `src/middleware/`: autentikasi, role, validasi, rate limit, logging, dan error handling.
- `src/sockets/`: autentikasi serta event game realtime.
- `src/utils/`: token, password, UUID, state machine, dan sanitasi event.
- `database/migrations/`: skema dan perubahan MySQL.
- `tests/` dan `scripts/`: test serta runner API/Socket.IO.

### Alur REST API

Base API adalah `/api/v1`.

**Super Admin**

- Login dan data diri.
- Dashboard.
- Kelola status dan detail sekolah.
- Kelola admin sekolah.
- Reset password admin.
- Membaca log request realtime.

**Admin sekolah**

- Login dan dashboard sekolah.
- Kelola guru dan kelas.
- Import data guru/siswa.
- Preview template import.
- Kelola topik.
- Reset password guru.
- Promosi atau pelepasan siswa lintas level/tahun.

**Guru**

- Login dan dashboard.
- Melihat kelas assignment.
- Membuat room dan game session.
- Mengatur konfigurasi session.
- Memulai, menjeda, melanjutkan, dan menyelesaikan permainan.
- Melihat peserta, masalah, grup, giliran, dan riwayat.
- Mereset password sendiri.

**Murid**

1. Bergabung menggunakan kode room.
2. Membuat sesi peserta.
3. Mengirim masalah.
4. Menunggu kelompok ditetapkan.
5. Mengikuti giliran dan kartu.
6. Melihat state terbaru atau memulihkan sesi.

### Alur autentikasi

- Password di-hash menggunakan bcryptjs.
- Access token dan refresh token ditandatangani dengan JWT.
- Access token dikirim sebagai Bearer token.
- Refresh token dicatat sebagai data dan dapat dicabut.
- Role diperiksa oleh middleware.
- Access dibatasi menurut sekolah dan kepemilikan resource.
- Refresh cookie dikonfigurasi melalui environment backend.

Role yang didukung adalah Super Admin, Admin Sekolah, Guru, dan Murid/participant publik.

### Alur realtime

Backend menyediakan namespace Socket.IO:

- `/game` untuk guru dan peserta.
- `/monitor` untuk Super Admin.

Event utama:

- `state-snapshot`
- `room-state`
- `participant-joined`
- `problem-submitted`
- `all-participants-ready`
- `your-group-assigned`
- `your-session-restored`
- `groups-assigned`
- `game-started`
- `game-paused`
- `game-resumed`
- `turn-started`
- `cards-revealed`
- `turn-completed`
- `game-finished`
- `server-error`

Siswa dapat keluar dari aplikasi dan bergabung kembali menggunakan UUID sesi. State grup, giliran, dan progres dipulihkan selama sesi tetap tersedia.

### Model MySQL

Migrasi yang digunakan:

| Migrasi | Isi |
| --- | --- |
| `001_initial_schema.sql` | Schools, users, classes, teacher_classes, topics, rooms, game_sessions, participants, problems, groups, group_members, assignments, game_turns, refresh_tokens, dan audit_logs |
| `002_student_enrollment_model.sql` | Students, class enrollments, dan student problems |
| `003_class_uniqueness.sql` | Aturan unik dan identitas kelas |
| `004_participant_student.sql` | Hubungan participant dan student |
| `005_unique_active_student_year.sql` | Keunikan siswa aktif per tahun |
| `006_allow_class_identity_across_years.sql` | Identitas kelas lintas tahun akademik |
| `007_teacher_nip.sql` | NIP guru |
| `008_group_leader.sql` | Pemimpin grup |
| `009_backfill_group_leaders.sql` | Backfill pemimpin grup pada data lama |
| `010_performance_indexes.sql` | Index performa peserta, masalah, grup, assignment, dan turn |

Skema ditulis untuk MySQL dan telah menggunakan fitur serta tipe MySQL seperti ENUM, foreign key, dan index.

### Environment aplikasi

**Backend**

- Server: `NODE_ENV`, `PORT`, `API_PREFIX`.
- CORS: `FRONTEND_URL`, `FRONTEND_URLS`.
- Database: `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`, `DB_SSL`, `DB_SSL_CA`, `DB_CONNECTION_LIMIT`, `DB_SLOW_QUERY_MS`.
- JWT: `JWT_ACCESS_SECRET`, `JWT_ACCESS_EXPIRES_IN`, `JWT_REFRESH_SECRET`, `JWT_REFRESH_EXPIRES_IN`.
- Cookie/retention: `REFRESH_COOKIE_NAME`, `RETENTION_DAYS`.
- Seed (development only): `SEED_SUPER_ADMIN_EMAIL`, `SEED_SUPER_ADMIN_PASSWORD`, `SEED_SCHOOL_NAME`, `SEED_SCHOOL_DOMAIN`, `SEED_SCHOOL_ADMIN_PASSWORD`.

**Frontend**

- `VITE_API_URL`
- `VITE_SOCKET_URL`
- `VITE_MONITOR_SOCKET_URL`
- `VITE_REALTIME_URL`

Nilai `VITE_*` masuk ke bundle browser dan tidak boleh berisi secret.

### Health, test, dan operasi

Backend memiliki endpoint:

- `GET /health`
- `GET /health/live`
- `GET /health/ready`

Perintah backend:

> `npm run db:seed` hanya untuk development/non-production. Seed menolak
> berjalan dengan `NODE_ENV=production`; jangan atur `SEED_*` di production.

```powershell
cd backend
npm ci
npm run db:migrate
npm run db:seed
npm run dev
npm test
npm start
```

Perintah frontend:

```powershell
cd frontend
npm ci
npm run dev
npm run lint
npm run build
```

Perintah database tambahan:

- `npm run db:cleanup`
- `npm run db:reset-operational`
- `npm run test:api`
- `npm run test:api:socket`
- `npm run test:socket`

Backend melakukan cleanup retention harian. Request log disimpan dalam ring buffer memory maksimal 500 entry untuk namespace monitoring dan hilang saat proses backend restart.
