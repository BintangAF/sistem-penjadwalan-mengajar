# Sistem Penjadwalan Pelajaran
Sistem untuk mengelola jadwal pelajaran pada sekolah kejuruan yang menampung banyak jurusan. Staff sekolah dapat mengelola jadwal pelajaran sedangkan guru dan siswa dapat memantau jadwal pelajaran masing-masing dari satu website.

## Fitur
**Guru & Siswa**
- Login ke website
- (Guru) Melihat daftar jadwal mengajar yang dimiliki
- (Siswa) Melihat daftar jadwal pelajaran berdasarkan kelas siswa tersebut
- Filter jadwal berdasarkan hari

**Admin**
- Login ke website
- Dashboard jumlah data setiap entitas
- Mengelola role
- Mengelola akun
- Mengelola jurusan
- Mengelola mata pelajaran
- Mengelola ruangan
- Mengelola lab jurusan
- Mengelola kelas
- Mengelola jadwal pelajaran

## Teknologi

| Bagian | Teknologi |
|---|---|
| Backend | Javascript, Node.js, Express.js |
| Frontend | Javascript, Tailwind CSS 4, React, Vite |
| Database | MySQL |

## Galeri
| Login | Home Siswa  |
|:---------|:---------|
| <img width="1366" height="643" alt="login" src="https://github.com/user-attachments/assets/6aacdb5a-19aa-4a97-bd45-a94e2404ed31" /> | <img width="1366" height="643" alt="home siswa" src="https://github.com/user-attachments/assets/47e38bb6-4a95-4a49-857e-ee7bd1e3aee2" />|
| Home Guru | Dashboard Admin |
| <img width="1364" height="643" alt="home guru" src="https://github.com/user-attachments/assets/be155736-30a5-4b09-9cc0-d34eb4c45717" /> | <img width="1366" height="949" alt="dashboard admin" src="https://github.com/user-attachments/assets/8183f719-9ea7-4dbc-ab6f-88a6f1533191" />|
| Kelola Jadwal   | Kelola Akun   |
|  <img width="1366" height="1111" alt="Screenshot 2026-12-26 at 16-06-46 frontend" src="https://github.com/user-attachments/assets/80b96dda-8b8d-49f7-b329-d857d1ae286b" />|   <img width="1112" height="613" alt="kelola akun" src="https://github.com/user-attachments/assets/95dfcfcd-be95-4f60-be34-c220435c4582" />|

## Instalasi
### Wajib
- Git
- Node.js (LTS)
- MySQL/MariaDB
- Docker (opsional)

### Langkah-langkah
```bash
git clone https://github.com/BintangAF/sistem-penjadwalan-mengajar.git
cd sistem-penjadwalan-pelajaran
cp .env.example .env        # Windows (CMD): copy .env.example .env
```

#### Impor Database
1. Buat database baru di RDBMS yang kamu pakai
2. Import file `penjadwalan_pelajaran.sql` yang terletak di [db/init](https://github.com/BintangAF/sistem-penjadwalan-mengajar/tree/master/db/init) ke database yang baru dibuat

#### Install Dependensi
```bash
cd backend                  # Masuk ke folder backend
npm install

cd ..                       # Kembali ke direktori root

cd frontend                 # Masuk ke folder backend
npm install
```

### Menjalankan
Buka 2 terminal:
```bash
npm run dev     # Terminal 1 (di folder backend)
npm run dev     # Terminal 2 (di folder frontend)
```
Buka di http://localhost:5173

## Instalasi dengan Docker
```bash
docker compose up                              # untuk development
docker compose -f compose.prod.yml up -d       # untuk production

