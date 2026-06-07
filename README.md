# 🎮 ESCAPE CHALLENGE SYSTEM

[![HTML5 Canvas](https://img.shields.io/badge/HTML5-Canvas-orange.svg?style=flat-square&logo=html5)](https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS%20v3-38B2AC.svg?style=flat-square&logo=tailwind-css)](https://tailwindcss.com/)
[![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow.svg?style=flat-square&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Supabase](https://img.shields.io/badge/Supabase-Database%20%26%20Realtime-green.svg?style=flat-square&logo=supabase)](https://supabase.com/)
[![Anti-Cheat](https://img.shields.io/badge/Anti--Cheat-Lightweight%20Signature-red.svg?style=flat-square&logo=security)](https://github.com/)

**Escape Challenge** adalah platform simulasi permainan berbasis web interaktif dan kolaboratif. Dengan visualisasi simulasi fisika bola di dalam lingkaran berputar dengan celah/dinding dinamis, sistem ini menawarkan pengalaman gamifikasi yang kompetitif, menghibur, dan adiktif. 

Aplikasi ini dirancang khusus untuk memenuhi kebutuhan **Live Streamers (TikTok/YouTube)** sebagai media interaksi instan (*ice-breaker*) dengan penonton, serta kegiatan pemecahan suasana (*ice breaking*) dalam lingkup korporat, edukasi, maupun acara komunitas.

---

## 🌟 Fitur Utama (Core Features)

### 1. ⚙️ Mesin Simulasi Fisika Lokal (Canvas-Based Physics Engine)
*   **Simulasi Murni:** Menggunakan HTML5 Canvas 2D untuk menghitung gaya pantulan, elastisitas, gravitasi dinamis, dan interaksi rotasi lingkaran secara presisi tanpa pustaka eksternal yang berat.
*   **Audio Synthesizer Terintegrasi:** Menghasilkan nada dinamis secara *real-time* via **Web Audio API** setiap kali kontestan memantul di dinding lingkaran, menciptakan sensasi audio retro-modern.

### 2. 🎮 Tiga Mode Permainan Menantang
*   **Mode Sekali (Once):** 1 putaran eliminasi instan untuk penentuan pemenang cepat.
*   **Mode Loop:** Simulasi berjalan tanpa batas putaran untuk hiburan latar belakang (*ambient gaming*).
*   **Mode Kompetitif (Competitive):** Format turnamen terstruktur 3 putaran dengan akumulasi skor dan pencatatan riwayat secara otomatis.

### 3. 📂 Konten Modular Berbasis JSON
*   **Modul Kontestan:** Data kontestan diatur secara modular di `/contestant/` menggunakan format `.json` yang aman dan mudah di-extend (Buah, Hewan, Negara, Kendaraan, Profesi, Fantasy).
*   **Modul Arena (Map):** Konfigurasi rintangan, celah, dan parameter fisika disimpan di `/maps/` sebagai berkas `.json` mandiri dengan tingkat kesulitan yang dapat ditentukan (*Easy, Normal, Hard, Expert*).

### 4. 🔗 Integrasi Supabase & Database Emulator
*   **Mode Online (Supabase):** Menyimpan kode sesi 6-karakter secara global, mencatat riwayat pemenang, serta memperbarui papan peringkat global secara *real-time*.
*   **Mode Offline (Local Emulator):** Sistem mendeteksi otomatis jika koneksi database terputus atau kredensial kosong, lalu mengalihkan penyimpanan data ke emulator berbasis `localStorage` agar game tetap berjalan lancar.

### ### 5. 🔐 Sistem Keamanan & Anti-Cheat (Lightweight Anti-Cheat)
*   Menggunakan tanda tangan kriptografi ringan (ringan & cepat) berupa **Verification Token** (`AC-XXXXXX`) yang dihasilkan berdasarkan kombinasi nama pemenang, nomor putaran, durasi sesi, dan salt rahasia di sisi backend/emulator untuk memvalidasi keabsahan data kemenangan di papan leaderboard global.

### 6. 🚀 Optimasi Performa (Smart Caching)
*   Dilengkapi dengan **Memory Cache** untuk riwayat sesi permainan dan leaderboard global guna mengurangi beban kueri (*database reads*) dan meningkatkan efisiensi waktu respons aplikasi.

### 7. 🌐 Fluent Multilingual (Dukungan Bahasa)
*   Mendukung pergantian bahasa *real-time* (Bahasa Indonesia 🇮🇩 dan English 🇺🇸) dengan pengikatan tombol dinamis untuk antarmuka yang ramah pengguna global.

---

## 🛠️ Arsitektur Direktori & File

```bash
escape-main/
├── contestant/             # Data kontestan modular (.json)
│   ├── buah.json
│   ├── hewan.json
│   └── ...
├── css/                    # Gaya visual kustom
│   ├── main.css            # Desain antarmuka gameplay arena
│   ├── start.css           # Desain lobby & pemilihan
│   └── leaderboard.css     # Desain halaman papan skor
├── js/                     # Logika pemrograman aplikasi
│   ├── main.js             # Engine gameplay fisika & canvas
│   ├── start.js            # Engine lobby & pemuatan konten modular
│   ├── leaderboard.js      # Logika visualisasi papan peringkat global
│   └── translations.js     # Berkas kamus pelokalan (ID / EN)
├── maps/                   # Konfigurasi arena rintangan (.json)
│   ├── map1.json
│   ├── map2.json
│   └── ...
├── env-config.js           # Kredensial aktif Supabase (Sensitif!)
├── env-config.example.js   # Templat kredensial Supabase
├── leaderboard.html        # Halaman Papan Peringkat Global
├── main.html               # Halaman Arena Simulasi & Kontrol
├── start.html              # Halaman Lobby & Pemilihan Mode
├── utils.js                # Core Database Client & Emulator Engine
└── package.json            # Manajemen dependensi pendukung
```

---

## 🗄️ Skema Database Supabase

Jika Anda menggunakan mode online, buat tabel-tabel berikut di basis data Supabase Anda:

### 1. Tabel `game_sessions`
Menyimpan data sesi permainan aktif.
```sql
CREATE TABLE game_sessions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_code VARCHAR(6) UNIQUE NOT NULL,
    mode VARCHAR(50) NOT NULL,
    map_id VARCHAR(100) NOT NULL,
    map_data JSONB NOT NULL,
    status VARCHAR(50) DEFAULT 'waiting',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    completed_at TIMESTAMP WITH TIME ZONE
);
```

### 2. Tabel `session_contestants`
Menyimpan daftar kontestan yang ikut serta dalam sesi tertentu.
```sql
CREATE TABLE session_contestants (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES game_sessions(id) ON DELETE CASCADE,
    contestant_name VARCHAR(100) NOT NULL,
    contestant_emoji VARCHAR(50),
    contestant_category VARCHAR(100),
    contestant_data JSONB,
    escaped_order INTEGER,
    escaped_at TIMESTAMP WITH TIME ZONE,
    round_number INTEGER
);
```

### 3. Tabel `game_history`
Mencatat hasil riwayat dari setiap putaran permainan yang selesai.
```sql
CREATE TABLE game_history (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    session_id UUID REFERENCES game_sessions(id) ON DELETE CASCADE,
    round_number INTEGER NOT NULL,
    winner_name VARCHAR(100) NOT NULL,
    winner_emoji VARCHAR(50),
    escaped_contestants JSONB NOT NULL,
    duration_seconds FLOAT NOT NULL,
    verification_token VARCHAR(100),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
```

### 4. Tabel `global_leaderboard`
Menyimpan total kemenangan agregat dari seluruh pemain.
```sql
CREATE TABLE global_leaderboard (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    player_name VARCHAR(100) UNIQUE NOT NULL,
    player_emoji VARCHAR(50) DEFAULT '👾',
    total_wins INTEGER DEFAULT 1,
    total_games INTEGER DEFAULT 1,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);
```

---

## 🚀 Memulai Penggunaan (Getting Started)

### Langkah 1: Klon & Persiapan Direktori
Unduh atau klon seluruh kode sumber repositori ini ke dalam direktori lokal Anda.

### Langkah 2: Konfigurasi Lingkungan (Environment)
Salin berkas templat kredensial database menjadi berkas aktif:
```bash
cp env-config.example.js env-config.js
```
Buka `env-config.js` dan isi kredensial Supabase Anda jika ingin menggunakan mode online:
```javascript
window.ENV = {
    SUPABASE_URL: 'https://your-project-id.supabase.co',
    SUPABASE_ANON_KEY: 'your-anon-public-key-here'
}
```
> [!TIP]
> Jika Anda hanya ingin bermain secara lokal tanpa setup database, Anda dapat membiarkan berkas `env-config.js` berisi nilai default atau kosong. Sistem akan otomatis masuk ke **Offline Mode** menggunakan LocalStorage!

### Langkah 3: Jalankan Server Lokal
Karena browser membatasi pemuatan modul JSON lokal (`CORS Policy`) saat membuka berkas HTML langsung dari file manager (`file://`), Anda perlu menjalankan server HTTP lokal sederhana.

**Opsi A: Menggunakan Node.js (`serve`)**
```bash
npm install -g serve
serve .
```

**Opsi B: Menggunakan Python**
```bash
# Python 3
python -m http.server 8000
```

**Opsi C: Menggunakan VS Code Live Server Extension**
*   Buka folder proyek di VS Code.
*   Klik kanan pada file `start.html` dan pilih **Open with Live Server**.

Buka browser Anda dan akses alamat server lokal (misal: `http://localhost:8000` atau `http://localhost:5000`).

---

## 🛠️ Panduan Kustomisasi Konten (Extensibility)

### Cara Menambahkan Kontestan Baru
Buat berkas `.json` baru di dalam folder `/contestant/` (misalnya `pahlawan.json`), atau tambahkan data ke dalam berkas yang sudah ada dengan skema seperti berikut:
```json
[
  {
    "name": "Soekarno",
    "flag": "🇮🇩",
    "category": "Pahlawan",
    "color": "#FF0000"
  },
  {
    "name": "Gajah Mada",
    "flag": "🗡️",
    "category": "Pahlawan",
    "color": "#D4AF37"
  }
]
```

### Cara Menambahkan Arena (Map) Kustom
Tambahkan file konfigurasi arena baru berformat `.json` di dalam folder `/maps/` (misalnya `map11.json`):
```json
{
  "id": "galaxy_vortex",
  "name": "Galaxy Vortex Map",
  "difficulty": "Sulit",
  "description": "Arena berputar cepat dengan gravitasi tidak menentu.",
  "parameters": {
    "rotationSpeed": 0.08,
    "friction": 0.005,
    "restitution": 0.85,
    "gravity": 0.25
  }
}
```
*   `rotationSpeed`: Mengatur kecepatan rotasi default arena.
*   `friction`: Mengatur gaya hambat gesekan di dalam arena.
*   `restitution`: Nilai kelentingan pantulan bola (kelentingan sempurna = 1).
*   `gravity`: Gaya tarik gravitasi bola ke bawah.

---

## 📜 Lisensi & Hak Cipta
Aplikasi ini dikembangkan untuk tujuan komunitatif, hiburan kasual, dan pembelajaran interaktif. Silakan modifikasi, tingkatkan, dan kembangkan lebih jauh sesuai kebutuhan Anda atau komunitas Anda!

---
> [!IMPORTANT]
> **Pesan Tim Pengembang:** Pastikan untuk menjaga integritas file `utils.js` karena file tersebut memuat inti logika pertukaran data database dan sistem anti-cheat. Perubahan struktur data secara ceroboh dapat merusak sinkronisasi papan peringkat global.
