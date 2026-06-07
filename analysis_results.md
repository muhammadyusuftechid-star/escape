# 📊 LAPORAN ANALISIS BISNIS: ESCAPE CHALLENGE SYSTEM
**Oleh: Tim Business Analyst (BA)**
**Tanggal: 18 Mei 2026**

---

## 1. Ringkasan Eksekutif (Executive Summary)

**Escape Challenge** adalah platform simulasi permainan berbasis web interaktif dan kolaboratif. Menggunakan simulasi fisika bola di dalam lingkaran berputar dengan celah/dinding, sistem ini menawarkan pengalaman gamifikasi yang kompetitif, menghibur, dan adiktif.

Aplikasi ini dikembangkan menggunakan teknologi *frontend modern* yang ringan (HTML5 Canvas + Tailwind CSS + Vanilla JS) dengan integrasi backend real-time berbasis **Supabase**. Produk ini memiliki potensi besar dalam kategori *casual gaming*, media interaktif untuk komunitas, aktivasi merek (*brand activation*), serta kegiatan pemecahan suasana (*ice breaking*) dalam lingkup korporat maupun edukasi.

---

## 2. Analisis Fitur & Alur Pengguna (User Journey)

Sistem Escape Challenge dirancang dengan alur yang intuitif yang membagi perjalanan pengguna ke dalam 3 fase utama:

### Alur Kerja Sistem (System Workflow)
1.  **Lobby Utama (`start.html`):** Pengguna memilih Kategori Kontestan, Arena (Map), dan Mode Permainan, lalu dapat membagikan kode sesi bermain.
2.  **Gameplay Arena (`main.html`):** Simulasi fisika Canvas berjalan dengan opsi kontrol kecepatan rotasi lingkaran, kecepatan gerak bola, serta siklus kecepatan otomatis (Speed Cycle).
3.  **Rekapitulasi Hasil (`leaderboard.html` & `resultModal`):** Menampilkan pemenang ronde dan memperbarui peringkat global di database secara langsung.

### A. Fase 1: Lobby & Konfigurasi (`start.html`)
*   **Pemilihan Map (Arena):** Pengguna dapat memilih arena bermain yang dimuat secara dinamis dari folder `/maps/`. Sistem menampilkan parameter penting seperti deskripsi tingkat kesulitan (*Mudah, Normal, Sulit, Expert*), deskripsi visual, dan statistik map.
*   **Pemilihan Kontestan:** Kontestan dikelompokkan dalam kategori tematik (Buah, Hewan, Negara, Kendaraan, Profesi, Fantasy). Sistem dilengkapi fitur pencarian cepat (*search box*), filter kategori, serta tombol massal (*Pilih Semua* / *Hapus Semua*).
*   **Mode Permainan:**
    1.  **Sekali (Once):** 1 putaran eliminasi untuk menentukan pemenang instan.
    2.  **Loop:** Simulasi tak terbatas untuk keperluan hiburan berkelanjutan.
    3.  **Kompetitif (Competitive):** Format turnamen 3 putaran dengan akumulasi poin/riwayat.
*   **Berbagi Sesi (Session Sharing):** Menghasilkan kode sesi acak 6 karakter (alphanumeric) untuk kolaborasi, dengan fitur salin kode (*Copy*) dan integrasi berbagi ke *WhatsApp*.

### B. Fase 2: Simulasi & Gameplay (`main.html`)
*   **Mesin Simulasi (Canvas Engine):** Merender bola dengan emoji unik di dalam lingkaran berputar. Bola terpengaruh oleh gaya pantulan, kecepatan, dan gravitasi/rotasi untuk mencari celah keluar.
*   **Efek Suara (Web Audio API):** Sistem menghasilkan nada synthesizer secara dinamis setiap kali bola memantul pada dinding lingkaran, meningkatkan *engagement* audio.
*   **Sistem Kontrol Dinamis:**
    *   Pengaturan manual kecepatan rotasi lingkaran dan kecepatan gerak bola.
    *   **Siklus Kecepatan (Speed Cycle):** Fitur canggih untuk mensimulasikan percepatan (⚡ *Fast Mode*) dan perlambatan (🐢 *Slow Mode*) dalam durasi waktu tertentu secara otomatis untuk menambah ketegangan permainan.
*   **Real-time Leaderboard & History:** Menampilkan urutan kontestan yang berhasil lolos secara real-time dan riwayat putaran sebelumnya pada panel samping berdesain *glassmorphic*.

### C. Fase 3: Rekapitulasi & Papan Peringkat (`leaderboard.html` & `resultModal`)
*   **Modal Hasil Akhir:** Menampilkan statistik pemenang (nama & emoji), durasi waktu simulasi, jumlah putaran, dan total partisipan dengan tombol share ke media sosial.
*   **Global Leaderboard:** Menampilkan peringkat agregat seluruh pemain di database Supabase berdasarkan total kemenangan (`total_wins`) dan total permainan yang diikuti (`total_games`).

---

## 3. Arsitektur Teknis & Kelemahan Tersembunyi (Technical Architecture)

Sistem ini menggunakan arsitektur *Decoupled Client-Side* dengan Supabase sebagai *Backend-as-a-Service (BaaS)*.

### A. Model Data Database (Supabase Schema Inference)
Berdasarkan investigasi berkas, skema database yang digunakan terdiri dari 4 tabel utama:

1.  **`game_sessions`**
    *   `id` (Primary Key, UUID/Int)
    *   `session_code` (Varchar, 6 char, Unique)
    *   `mode` (Varchar: once, loop, competitive)
    *   `map_id` (Varchar)
    *   `map_data` (JSONB)
    *   `status` (Varchar: waiting, playing, completed)
    *   `completed_at` (Timestamp)

2.  **`session_contestants`**
    *   `id` (Primary Key)
    *   `session_id` (Foreign Key -> `game_sessions.id`)
    *   `contestant_name` (Varchar)
    *   `contestant_emoji` (Varchar)
    *   `contestant_category` (Varchar)
    *   `contestant_data` (JSONB)
    *   `escaped_order` (Integer, Nullable)
    *   `escaped_at` (Timestamp, Nullable)
    *   `round_number` (Integer, Nullable)

3.  **`game_history`**
    *   `id` (Primary Key)
    *   `session_id` (Foreign Key -> `game_sessions.id`)
    *   `round_number` (Integer)
    *   `winner_name` (Varchar)
    *   `winner_emoji` (Varchar)
    *   `escaped_contestants` (JSONB / Array)
    *   `duration_seconds` (Float/Integer)

4.  **`global_leaderboard`**
    *   `id` (Primary Key)
    *   `player_name` (Varchar, Unique)
    *   `player_emoji` (Varchar)
    *   `total_wins` (Integer)
    *   `total_games` (Integer)
    *   `created_at` (Timestamp)
    *   `updated_at` (Timestamp)

### B. Analisis Kelemahan Teknis (Technical Debts & Risks)
Kami menemukan beberapa praktik penulisan kode (*code patterns*) yang tidak standar dan berisiko tinggi untuk keberlanjutan produk (*sustainability*):

1.  **Metode Pemuatan Konten yang Tidak Standar (Fragile HTML Parsing):**
    *   *Temuan:* Untuk memuat daftar kontestan dan maps, aplikasi melakukan `fetch` file `.html` sebagai teks kasar (*raw text*), lalu menggunakan regex `(/window\.contestantData\s*=\s*({[\s\S]*?});\s*<\/script>/i)` untuk memisahkan kode JavaScript, kemudian mengevaluasinya menggunakan `new Function()`.
    *   *Risiko:* Jika ada sedikit perubahan spasi, komentar, atau pemformatan di dalam tag `<script>` pada file kontestan/map, modul tersebut akan gagal dimuat secara total. Ini sangat rentan terhadap kegagalan operasional.
    *   *Solusi BA:* Data kontestan dan maps harus didefinisikan sebagai file `.json` standar murni (contoh: `buah.json`), yang dapat di-parse secara aman menggunakan `JSON.parse()`.

2.  **Celah Keamanan Database Serius (Lack of Write Protection):**
    *   *Temuan:* Kredensial Supabase (Anon Key & URL) tersimpan di `env-config.js` dan diekspos secara publik di sisi klien (`window.ENV`). Fungsi insert dan update tabel penting seperti `global_leaderboard` dijalankan secara langsung dari browser klien melalui API client-side Supabase tanpa otentikasi admin atau enkripsi.
    *   *Risiko:* Pengguna yang memiliki kemampuan teknis dasar dapat dengan mudah memanipulasi skor mereka, menyuntikkan data palsu langsung ke tabel `global_leaderboard` menggunakan skrip konsol browser biasa.
    *   *Solusi BA:* Terapkan **Supabase RLS (Row Level Security)** atau gunakan **Supabase Edge Functions** untuk menghitung dan memvalidasi pemenang secara *server-side* sebelum mengizinkan pembaruan database.

---

## 4. Penilaian Desain & User Experience (UX Assessment)

Desain antarmuka Escape Challenge memiliki estetika premium yang sangat baik:
*   **Visual Premium:** Penggunaan skema warna futuristik (Deep Slate, Indigo, Purple gradients), efek *glassmorphism* (latar belakang transparan blur), serta bayangan bercahaya dinamis (*glow effects*) memberikan impresi modern dan mewah.
*   **Responsive Layout:** UI terbagi dengan rapi pada tampilan desktop (Panel kontrol di kiri, visualizer Canvas di tengah) dan dapat menyesuaikan secara elegan saat dibuka pada layar ponsel pintar (*responsive design*).
*   **Mikro-Animasi:** Animasi melayang pada judul, efek memantul saat modal terbuka, dan putaran visualizer memberikan nuansa antarmuka yang "hidup" dan dinamis.
*   **Aksesibilitas Kontrol:** Panel konfigurasi kecepatan (Speed Cycle) dikemas dalam panel lipat yang rapi di kanan bawah, sehingga tidak mengganggu visualisasi utama permainan.

---

## 5. Analisis SWOT

| KEKUATAN (STRENGTHS) | KELEMAHAN (WEAKNESSES) |
| :--- | :--- |
| 🟢 **Estetika UI Premium:** Desain modern berbasis *glassmorphism* yang memikat pengguna sejak pandangan pertama.<br>🟢 **Fleksibilitas Tinggi:** Kategori kontestan dan tipe map sangat mudah diperluas secara modular.<br>🟢 **Teknologi Ringan:** Berjalan langsung di browser tanpa memerlukan server komputasi grafis yang mahal (menggunakan Canvas 2D lokal). | 🔴 **Eksploitasi Skor (Security Risk):** Kurangnya validasi sisi server membuat tabel leaderboard global rentan manipulasi.<br>🔴 **Parsing Data Rapuh:** Mekanisme pemuatan file kontestan/map dengan parser regex HTML sangat sensitif terhadap kesalahan penulisan teks. |
| **PELUANG (OPPORTUNITIES)** | **ANCAMAN (THREATS)** |
| 🔵 **B2B Branding Activation:** Menjual lisensi game ini kepada korporat dengan kustomisasi logo, ikon produk (kontestan), dan warna tema korporat.<br>🔵 **Multiplayer Sesungguhnya:** Mengembangkan interaksi real-time di mana pengguna lain dapat memasang taruhan atau memilih kontestan favorit mereka lewat gawai masing-masing.<br>🔵 **PWA & Offline Mode:** Membuat aplikasi versi PWA agar dapat dimainkan secara offline menggunakan data lokal cadangan. | ⚫ **Konektivitas Supabase:** Jika koneksi Supabase terputus atau batas kuota tercapai, aplikasi tidak dapat memuat map, menyimpan sesi, atau mencatat hasil game.<br>⚫ **Duplikasi Produk:** Konsep visualisasi fisika Canvas mudah ditiru oleh kompetitor jika tidak dipatenkan/dibungkus dengan *brand value* yang kuat. |

---

## 6. Rekomendasi Roadmap Strategis Produk (Strategic Roadmap)

Untuk meningkatkan kesiapan pasar (*market-readiness*) dan kestabilan sistem, kami merekomendasikan roadmap pengembangan produk dalam 3 fase berikut:

### 📅 Fase 1: Pembenahan Stabilitas & Keamanan (Segera/Short-term)
1.  **Migrasi Format Data:** Ubah seluruh file konten di folder `/contestant/` dan `/maps/` dari HTML dengan skrip menjadi format `.json` murni.
2.  **Keamanan Leaderboard:** Aktifkan Supabase Row Level Security (RLS) untuk membatasi akses penulisan langsung dari sisi klien ke tabel `global_leaderboard` dan `game_history`.
3.  **Fallback Mode (Offline Capability):** Tambahkan deteksi status koneksi. Jika Supabase tidak terjangkau, sistem harus secara otomatis beralih ke penyimpanan lokal browser (`localStorage`) agar permainan tetap dapat berjalan.

### 📅 Fase 2: Peningkatan Fitur Sosial & Interaktivitas (Jangka Menengah/Mid-term)
1.  **Sistem Penonton & Dukungan:** Izinkan pengguna lain memindai kode QR sesi untuk bergabung sebagai penonton secara real-time dan memberikan *emoji reaction* ke layar Canvas permainan yang sedang berjalan.
2.  **Statistik Kontestan yang Lebih Kaya:** Tambahkan metrik penentu keberhasilan untuk kontestan (misal: "Kecepatan Pantul", "Tingkat Elastisitas", atau "Faktor Keberuntungan") untuk menambah variasi strategi simulasi.
3.  **Turnamen Bracket Generator:** Mode Kompetitif yang ditingkatkan menjadi bentuk bagan turnamen (*tournament brackets*) otomatis untuk jumlah kontestan di atas 16.

### 📅 Fase 3: Monetisasi & Skalabilitas Pasar (Jangka Panjang/Long-term)
1.  **Modul Kustomisasi Korporat (SaaS B2B):** Buat dasbor khusus bagi klien bisnis untuk mengunggah aset gambar/logo mereka sendiri sebagai kontestan dan map kustom guna keperluan promosi digital.
2.  **Integrasi Web3/Koin Komunitas:** Implementasi token bermain gratis dengan hadiah koin komunitas untuk pemain di peringkat teratas leaderboard guna memicu retensi pengguna harian yang tinggi.
3.  **Porting ke Mobile Application:** Mengemas aplikasi menggunakan *framework* hibrida seperti Capacitor/Cordova agar dapat didistribusikan secara resmi melalui *Google Play Store* dan *Apple App Store*.

---
> [!NOTE]
> Laporan analisis bisnis ini disusun sebagai fondasi evaluasi sistem sebelum dilakukan peningkatan performa atau refaktorisasi kode pada platform Escape Challenge. Laporan ini dapat diakses dan dibagikan kepada seluruh pemangku kepentingan (*stakeholders*) proyek.
