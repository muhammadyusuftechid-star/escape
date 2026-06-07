# 🚀 LAPORAN ANALISIS PRODUK: ESCAPE CHALLENGE SYSTEM
**Oleh: Tim Product Manager (PM)**
**Tanggal: 18 Mei 2026**

---

## 1. Visi Produk & "North Star Metric"

Sebagai **Product Manager**, kami melihat **Escape Challenge** bukan hanya sebagai simulasi fisika kasual, melainkan sebagai **Platform Keterlibatan Sosial Instan (Instant Social Engagement Platform)**. 

### 🎯 Visi Produk (Product Vision)
> *"Menghadirkan momen keseruan interaktif secara instan bagi siapa saja, kapan saja, dan di mana saja melalui simulasi visual yang memikat dan adiktif."*

### 🌟 North Star Metric (Ukuran Keberhasilan Utama)
Untuk menyelaraskan tim produk, desain, dan rekayasa, kami menetapkan **Weekly Active Engaged Sessions (WAES)** sebagai North Star Metric kita.
*   **Definisi:** Jumlah sesi permainan unik yang dibuat setiap minggu, yang memiliki minimal **3 kontestan aktif** dan diselesaikan hingga babak akhir (menghasilkan pemenang).
*   **Mengapa ini penting?** Metrik ini mencerminkan retensi *host* (yang membuat sesi) serta keterlibatan aktif dari para partisipan. Jika WAES naik, itu berarti produk berhasil menjadi alat *ice-breaking* atau sarana hiburan yang diadopsi secara berkelanjutan.

---

## 2. Segmentasi Pengguna & Personas

Untuk membangun fitur yang tepat, kita membagi pengguna utama menjadi dua persona penting:

```mermaid
graph TD
    A[Pengguna Escape Challenge] --> B(Host / Kreator Konten)
    A --> C(Partisipan / Penonton)
    
    B --> B1["Andi (32 th, Streamer TikTok/YouTube)"]
    B --> B2["Citra (28 th, HR & Event Organizer)"]
    
    C --> C1["Budi (19 th, Penonton Live Stream)"]
    C --> C2["Dewi (24 th, Karyawan Kantor)"]
```

### 👤 Persona A: "Andi, The Live Streamer" (Host Utama)
*   **Profil:** Kreator konten di platform live streaming (TikTok/YouTube) dengan 50.000 pengikut. Mencari game interaktif untuk meningkatkan *viewer engagement* dan mendatangkan donasi (*saweran*).
*   **Pain Points (Masalah):** 
    *   Sulit mempertahankan perhatian penonton di sela-sela sesi live stream.
    *   Game interaktif yang ada di pasar terlalu rumit untuk disiapkan atau memerlukan spek PC dewa.
    *   Khawatir penonton memanipulasi game jika ada link yang dibagikan secara terbuka.
*   **Need (Kebutuhan):** Game yang bisa disiapkan dalam < 30 detik, tampak sangat premium di layar streaming, dan memungkinkan penonton berpartisipasi langsung (misal mengirim emoji favorit sebagai bola).

### 👤 Persona B: "Budi, The Casual Viewer" (Partisipan)
*   **Profil:** Penonton aktif live stream Andi atau peserta sesi *ice-breaking* kantor yang ingin berkompetisi tanpa ribet.
*   **Pain Points (Masalah):**
    *   Malas mengunduh aplikasi tambahan atau mendaftar akun baru hanya untuk ikut bermain game casual.
    *   Benci jika peringkat papan skor dicurangi oleh orang lain (lack of trust).
*   **Need (Kebutuhan):** Akses instan lewat browser ponsel cukup dengan memindai kode QR atau klik link WhatsApp, serta tampilan antarmuka yang adil dan transparan.

---

## 3. Matriks Prioritas Fitur (RICE & MoSCoW Framework)

Sebagai PM, kita harus bijak mengalokasikan sumber daya engineering yang terbatas. Berikut adalah evaluasi fitur masa depan menggunakan **RICE Framework** (*Reach, Impact, Confidence, Effort*) untuk menentukan urutan pengembangan:

| Deskripsi Fitur | Reach (1-10) | Impact (1-3) | Confidence (%) | Effort (PM) | RICE Score | Prioritas MoSCoW |
| :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **1. Migrasi Data ke Format JSON Murni** <br>*(Menghapus regex parser yang rapuh)* | 10 | 2 | 100% | 0.5 | **400** | **Must Have (Fase 1)** |
| **2. Backend Validation & Supabase RLS** <br>*(Mencegah eksploitasi leaderboard)* | 10 | 3 | 90% | 1.0 | **270** | **Must Have (Fase 1)** |
| **3. Mobile Web & QR Code Sharing Loop** <br>*(Memudahkan interaksi scan-to-play)* | 8 | 2.5 | 80% | 0.8 | **200** | **Should Have (Fase 1.5)** |
| **4. Live Chat Integration (Twitch/TikTok)** <br>*(Penonton live chat jadi kontestan otomatis)* | 7 | 3 | 75% | 1.5 | **105** | **Should Have (Fase 2)** |
| **5. Turnamen Bracket Generator (16+ Pemain)** <br>*(Mode eliminasi berjenjang)* | 5 | 2 | 80% | 1.2 | **66** | **Could Have (Fase 2.5)** |
| **6. Custom Corporate Logo Uploader (B2B)** <br>*(Dashboard unggah logo klien)* | 3 | 3 | 70% | 2.0 | **31.5** | **Could Have (Fase 3)** |

---

## 4. Product Requirements Document (PRD) - Epic Terpilih

Berikut adalah spesifikasi produk singkat untuk **dua inisiatif kritis** yang harus segera diselesaikan pada siklus *sprint* berikutnya:

### 📑 EPIC 1: Penguatan Keamanan Leaderboard (Trust & Fair Play)
*   **Problem Statement:** Klien Supabase langsung mengekspos otentikasi tulis (*write access*) di sisi browser. Pemain yang mahir konsol browser bisa memalsukan data kemenangan (`total_wins`). Hal ini merusak aspek kompetitif dan kepercayaan komunitas.
*   **User Story:** 
    *   *Sebagai pemain jujur, saya ingin hasil papan peringkat global hanya mencatat kemenangan yang sah agar usaha saya diakui secara adil.*
    *   *Sebagai PM, saya ingin mencegah manipulasi data leaderboard agar integritas produk tetap terjaga demi pertumbuhan jangka panjang.*
*   **Kriteria Penerimaan (Acceptance Criteria):**
    1.  Tabel `global_leaderboard` dan `game_history` tidak boleh menerima operasi `INSERT` atau `UPDATE` langsung dari client-side anonim tanpa enkripsi.
    2.  Implementasi validasi token atau pembuatan skrip *Edge Function* Supabase (Server-side) yang bertugas menerima hasil akhir game, memverifikasi integritas durasi & status sesi, lalu melakukan *update* ke database secara aman.
    3.  Pemain yang terdeteksi mencoba mengirim muatan (*payload*) ilegal langsung ke database akan secara otomatis diblokir sementara (*rate-limiting* / *temporary ban*).

### 📑 EPIC 2: Standardisasi Konten Modular (Stabilitas & Pengembangan Cepat)
*   **Problem Statement:** Memuat daftar kontestan (buah, hewan) dan map menggunakan parser Regex HTML (`fetch` `.html` lalu dievaluasi via `new Function()`) sangat tidak stabil. Perubahan kecil pada komentar atau spasi file dapat merusak seluruh game.
*   **User Story:** 
    *   *Sebagai pembuat konten/map kustom, saya ingin membuat modul baru menggunakan standar format JSON biasa agar saya tidak perlu khawatir merusak script utama game.*
*   **Kriteria Penerimaan (Acceptance Criteria):**
    1.  Seluruh berkas kontestan di `/contestant/` dan arena di `/maps/` harus dimigrasikan menjadi file `.json` standar.
    2.  Modul `start.html` harus mengganti fungsi `fetchTextAndParse` yang menggunakan Regex dengan `fetch().then(r => r.json())` yang jauh lebih aman, cepat, dan standar industri.
    3.  Sistem harus menyertakan skema validasi data JSON (JSON Schema) sederhana untuk memastikan atribut wajib (seperti `id`, `name`, `emoji`, atau parameter fisika map) terisi dengan benar.

---

## 5. Metrik Kesuksesan Produk (HEART Framework)

Untuk melacak kesehatan produk dari perspektif pengguna, kita akan memantau metrik berikut menggunakan kerangka kerja **Google HEART**:

| Kategori | Goal (Tujuan) | Signals (Sinyal Pengguna) | Metrics (Metrik yang Diukur) |
| :--- | :--- | :--- | :--- |
| **H**appiness | Pengguna merasa terhibur dan menganggap game sangat seru. | * Emoji reaction dikirim melimpah.<br>* Ulasan positif pada platform sosial. | * Jumlah emoji dikirim per menit simulasi.<br>* Skor kepuasan pasca-bermain (CSAT) via mini-survey di modal hasil. |
| **E**ngagement | Host dan pemain menghabiskan waktu bermain simulasi. | * Simulasi berjalan lama.<br>* Mode permainan diubah dari 'Once' ke 'Competitive'. | * Rata-rata durasi sesi permainan (Average Session Length).<br>* Rata-rata putaran (*rounds*) yang dimainkan per sesi. |
| **A**doption | Banyak orang baru membuat sesi permainan. | * Berbagi kode sesi via WhatsApp/QR.<br>* Pendaftaran nama baru di leaderboard. | * Rasio konversi penerima tautan sesi menjadi pemain aktif (Join Conversion Rate).<br>* Jumlah akun baru yang terdaftar di papan skor mingguan. |
| **R**etention | Host kembali membuat sesi bermain di hari/minggu berikutnya. | * Host yang sama membuka lobby kembali.<br>* Akses konstan ke leaderboard. | * **Weekly Cohort Retention** (Berapa persen host dari minggu ke-1 yang kembali bermain di minggu ke-2). |
| **T**ask Success | Pengguna dapat memulai dan menyelesaikan game tanpa hambatan teknis. | * Tidak ada laporan error loading kontestan.<br>* Sesi game tidak menggantung (*freeze*). | * **Crash-free Session Rate** (Target: > 99.8%).<br>* Waktu rata-rata dari pembukaan lobby hingga game dimulai (Time-to-Start). |

---

## 6. Strategi Go-To-Market (GTM) & Viralitas

Game kasual berumur pendek jika tidak didukung oleh strategi viralitas bawaan produk (*Product-Led Growth*). Kita akan menerapkan taktik berikut:

```
[Host Memulai Live Sesi] 
       │
       ▼
[Menampilkan QR Code di Layar] ────► [Viewer Scan QR / Klik Tautan]
       ▲                                     │
       │                                     ▼
[Host Memulai Simulasi Fisika]       [Viewer Masuk Tanpa Login & Pilih Kontestan]
       │                                     │
       ▼                                     ▼
[Pemenang Muncul di Layar] ◄───────── [Papan Leaderboard Terupdate Real-time]
```

1.  **Loop Viralitas Organik (Scan-to-Play Loop):**
    *   Di pojok kanan atas layar Canvas gameplay (`main.html`), sistem akan menampilkan kode QR dinamis yang berkedip lembut. Penonton live stream cukup mengarahkan kamera ponsel ke layar untuk langsung masuk ke lobby sesi aktif tanpa registrasi. Hal ini menurunkan hambatan masuk (*friction*) hingga 90%.
2.  **Kemitraan Mikro-Kreator (Streamer-Led Growth):**
    *   Menghubungi streamer kategori casual game di TikTok Live/YouTube secara aktif. Memberikan mereka versi khusus yang memiliki fitur branding nama channel mereka sendiri secara gratis untuk memicu eksposur merek produk secara luas.
3.  **WhatsApp Integration & Shareable Rich Cards:**
    *   Ketika menekan tombol bagikan di lobby, teks tidak hanya berupa kode mentah, melainkan tautan pintar (*deep link*) yang ketika dibuka di ponsel langsung mengarahkan ke mode game aktif dengan tampilan visual pratinjau (*rich preview card*) yang menarik.

---

## 7. Model Bisnis & Rencana Monetisasi

Untuk memastikan keberlanjutan finansial jangka panjang, kita akan membagi model monetisasi menjadi dua jalur utama:

### 🏢 Jalur B2B (SaaS & Corporate Sponsorship) - *Fokus Utama*
*   **Paket Custom Corporate Event (Aktivasi Merek):**
    *   Perusahaan sering mengadakan pertemuan internal online (*virtual townhalls*) atau pameran produk digital. Kita menawarkan lisensi sekali bayar atau langganan bulanan di mana perusahaan dapat mengunggah logo produk mereka sendiri sebagai bola simulasi, menggunakan warna tema perusahaan, serta memasang banner promosi di latar belakang arena.
    *   *Unit Economics:* Kisaran harga Rp 1.500.000 - Rp 5.000.000 per acara (tergantung tingkat kustomisasi map dan kapasitas database pemain).

### 🎮 Jalur B2C (Mikro-Transaksi & Kosmetik) - *Jangka Panjang*
*   **Akses Premium Skin & Map Khusus:**
    *   Menawarkan kategori kontestan premium (misal: anime eksklusif, emoji neon berkilau) atau map dengan tingkat fisika unik (misal: "Zero-Gravity Space Map" atau "Magnetic Maze Map").
    *   *Sistem Pembayaran:* Pembayaran mikro instan terintegrasi dengan e-wallet lokal (GoPay, OVO, Dana, QRIS) untuk pembelian skin kontestan kasual seharga Rp 5.000 - Rp 15.000.

---

## 8. Langkah PM Berikutnya (Next Action Items)

Guna merealisasikan analisis produk ini, kami menyarankan **tiga langkah taktis awal** bagi tim pengembangan:
1.  **Sesi Desain Kolaboratif (UX Refinement):** Adakan pertemuan cepat dengan tim UI/UX untuk merancang dasbor "Upload Custom Contestant" dan letak QR Code yang tidak menghalangi visualisasi game utama pada resolusi mobile.
2.  **Refaktorisasi JSON Sprint:** Menugaskan tim rekayasa untuk mengimplementasikan parser JSON baru pada folder `/contestant/` agar mempercepat kecepatan muat halaman lobby.
3.  **Pelacakan Sinyal Metrik:** Menambahkan SDK analytics ringan (seperti *Mixpanel* atau *Supabase Analytics*) untuk mulai melacak metrik **WAES** di lobby secara langsung.

---
> [!IMPORTANT]
> Laporan manajemen produk ini disusun untuk memastikan setiap pengembangan fitur memiliki landasan nilai pengguna yang jelas (*user value*), target pasar yang tepat, serta metrik keberhasilan yang terukur secara objektif.
