# 🎨 LAPORAN EVALUASI & DESAIN UI/UX: ESCAPE CHALLENGE SYSTEM
**Oleh: Tim Lead UI/UX Designer**
**Tanggal: 18 Mei 2026**

---

## 1. Bahasa Visual & Sistem Desain (Visual Identity & Design Tokens)

Secara visual, **Escape Challenge** mengadopsi estetika **Sci-Fi Cyberpunk Glassmorphism** yang sangat populer di kalangan gamer dan komunitas digital modern. Antarmuka ini memberikan kesan canggih, premium, dan hidup.

### 🎨 Palet Warna (Color Palette & Moodboard)
Aplikasi ini secara konsisten menggunakan warna gelap bersaturasi tinggi dengan aksen neon berpendar (*glow effects*) untuk mengarahkan fokus pengguna (*visual hierarchy*):

*   **Background Utama:** Deep Obsidian Space (`#09090b` hingga `#18181b`) — memberikan kontras luar biasa untuk elemen di atasnya.
*   **Aksen Utama (Brand Color):** Electric Purple/Indigo (`#8b5cf6` / `#6366f1`) — melambangkan teknologi, kreativitas, dan gamifikasi.
*   **Warna Status & Umpan Balik:**
    *   🟢 *Success / Escaped:* Neon Green (`#22c55e`) — menandakan kontestan berhasil lolos.
    *   ⚡ *Speed Cycle / Fast Mode:* Electric Amber/Yellow (`#eab308`) — memicu rasa urgensi.
    *   🐢 *Slow Mode:* Cyan/Ice Blue (`#06b6d4`) — memberikan rasa tenang/lambat.

### ✍️ Tipografi & Keterbacaan (Typography)
*   **Karakter Font:** Sans-serif modern (seperti *Outfit* atau *Inter*) dengan ketebalan variatif (*Font Weight* 400, 600, 800).
*   **Hirarki:** Judul besar dengan efek gradien teks memberikan kesan mewah, sementara teks kecil pada panel kontrol menggunakan warna abu-abu lembut (`#a1a1aa`) untuk mengurangi beban kognitif (*cognitive load*).

---

## 2. Evaluasi Heuristik UX (Heuristic Evaluation)

Kami mengevaluasi antarmuka saat ini berdasarkan **10 Usability Heuristics Jakob Nielsen** untuk menemukan apa yang sudah baik dan apa yang masih perlu diperbaiki:

| Prinsip Heuristik | Kondisi Saat Ini di Escape Challenge | Rekomendasi UX |
| :--- | :--- | :--- |
| **1. Visibilitas Status Sistem** <br>*(Visibility of System Status)* | 🟢 **Sangat Baik.** Papan skor real-time di kanan atas Canvas memperlihatkan daftar kontestan yang lolos beserta urutannya seketika. | Tambahkan animasi kepakan cahaya (*pulse animation*) pada nama kontestan di leaderboard saat mereka baru saja lolos (*escaped*). |
| **2. Kecocokan Sistem & Dunia Nyata** <br>*(Match between System & Real World)* | 🟢 **Sangat Baik.** Simulasi fisika gravitasi, rotasi lingkaran, dan pantulan bola terasa intuitif karena meniru hukum fisika dunia nyata. Penggunaan **Emoji** sebagai perwakilan kontestan memudahkan identifikasi instan tanpa perlu membaca teks. | Berikan efek suara pantulan (*synth note*) dengan nada yang lebih tinggi jika bola bergerak lebih cepat untuk memperkuat kecocokan sensorik (*synesthetic feedback*). |
| **3. Kontrol & Kebebasan Pengguna** <br>*(User Control & Freedom)* | 🟡 **Cukup.** Pengguna memiliki kontrol penuh atas slider kecepatan rotasi, bola, dan Speed Cycle. Namun, saat simulasi berjalan, pengguna tidak bisa membatalkan (*undo*) atau menghentikan sementara sesi untuk mengubah konfigurasi kontestan di tengah jalan tanpa me-restart total sesi. | Tambahkan tombol **Pause (⏸️)** dan **Edit Sesi (✏️)** langsung di dalam layar gameplay tanpa harus kembali ke halaman lobby utama. |
| **4. Konsistensi & Standar** <br>*(Consistency & Standards)* | 🟢 **Sangat Baik.** Desain kartu panel lobby (`start.html`) konsisten menggunakan sudut membulat (*border-radius* besar), efek transparansi blur (*glassmorphic style*), dan transisi halus ketika disorot (*hover states*). | Pertahankan elemen *glassmorphic* ini pada halaman `leaderboard.html` agar tidak ada ketimpangan visual antar halaman. |
| **5. Desain Estetik & Minimalis** <br>*(Aesthetic & Minimalist Design)* | 🟢 **Sangat Baik.** Canvas ditempatkan di tengah layar sebagai fokus utama (*Hero Element*), dikelilingi oleh panel kontrol fungsional yang dapat dilipat (*collapsible panels*). | Kurangi tumpukan teks pada petunjuk cara bermain di lobby utama. Gunakan ikon indikasi visual yang lebih ramah pengguna (*iconography*). |

---

## 3. Analisis Alur Pengguna & Titik Gesekan (User Journey & Friction Points)

Kami memetakan *User Journey* dari pembuatan lobby hingga selesai bermain untuk mengidentifikasi titik-titik di mana pengguna berpotensi mengalami kebingungan atau keluar dari aplikasi (*drop-off*):

```mermaid
sequenceDiagram
    autonumber
    actor U as User (Host)
    participant L as Lobby (start.html)
    participant G as Game (main.html)
    
    U->>L: 1. Masuk ke Lobby
    Note over L: Titik Gesekan 1:<br/>Daftar Kontestan Terlalu Panjang<br/>(Beban Kognitif Tinggi)
    U->>L: 2. Filter & Pilih Kontestan
    U->>L: 3. Pilih Map & Salin Kode
    Note over L: Titik Gesekan 2:<br/>Salin Kode Manual Kurang Intuitif
    U->>G: 4. Luncurkan Simulasi (Play)
    Note over G: Titik Gesekan 3:<br/>Audio Pantulan Bisa Mengganggu jika Berisik
    U->>G: 5. Atur Slider Kecepatan & Speed Cycle
    U->>G: 6. Selesai (Winner Modal)
```

### 🚨 Titik Gesekan Kritis (Critical Friction Points) & Solusinya:

#### 1. Titik Gesekan 1: Pemilihan Kontestan Massal (Lobby)
*   **Masalah:** Kategori kontestan (Buah, Hewan, dll) sangat banyak. Jika pengguna ingin memilih kontestan secara acak, mereka harus mencarinya secara manual atau mengklik satu per satu, yang mengakibatkan *interaction fatigue*.
*   **Solusi UX:** Tambahkan tombol **"Acak Kontestan" (🎲 Randomize)** di bagian atas pemilihan kontestan untuk langsung memilih 5-10 kontestan secara acak dengan satu klik.

#### 2. Titik Gesekan 2: Berbagi Kode Sesi
*   **Masalah:** Menyalin kode 6-karakter lalu mengirimkannya secara manual terasa sangat konvensional di era seluler saat ini.
*   **Solusi UX:** Tampilkan visualisasi **Kode QR Besar** pada modal bagikan sesi di samping tombol *Copy*. Ketika kode QR diketuk di ponsel, ia akan memperbesar ukurannya untuk memudahkan pemindaian layar oleh orang lain.

#### 3. Titik Gesekan 3: Pengaturan Audio
*   **Masalah:** Audio synthesizer dinamis (Web Audio API) sangat menyenangkan bagi sebagian besar pengguna, tetapi bisa terasa bising atau mengganggu jika sesi dimainkan di lingkungan kantor yang sunyi atau saat host sedang berbicara di mikrofon streaming.
*   **Solusi UX:** Sediakan tombol **Mute/Unmute Audio (🔊/🔇)** yang melayang (*floating action button*) di sudut kanan bawah layar Canvas permainan agar dapat diakses secara instan dalam satu kali ketuk.

---

## 4. Analisis Responsivitas Mobile & Ergonomi (Mobile Ergonomics)

Mengingat lebih dari 60% audiens kasual akan berpartisipasi melalui gawai seluler (*mobile browser*), tata letak layar gameplay (`main.html`) perlu disesuaikan agar memenuhi prinsip ergonomi jempol (*thumb zone*):

```
+-----------------------------------+
|       [ Leaderboard Statis ]      |  <-- Area Informasi (Bukan Sentuhan)
|                                   |
|             O   O                 |
|           O       O               |
|             O   O                 |  <-- Canvas Simulasi Fisika (Sentral)
|                                   |
+-----------------------------------+
| [X] Auto Cycle   [🔊] Mute Audio  |  <-- Quick Toggle (Mudah Dijangkau)
+-----------------------------------+
|      ====== ROTASI SLIDER ======  |  <-- Zona Jempol Utama (Ergonomis)
|      ====== BOLA   SLIDER ======  |  <-- Pengoperasian Dua Tangan Mudah
+-----------------------------------+
```

*   **Pembaruan Layout Seluler:**
    *   Di desktop, panel kontrol terletak di sisi kiri dan kanan Canvas.
    *   Di seluler, panel kontrol harus menciut secara otomatis menjadi tab laci bawah (*bottom drawer sheets*) yang dapat ditarik ke atas menggunakan usapan jempol (*swipe-up gesture*).
    *   **Fitts's Law Application:** Tombol paling penting (seperti *Start Simulation* dan *Speed Cycle Toggle*) harus berukuran minimal **48px x 48px** dengan jarak pemisah yang cukup untuk mencegah salah ketuk (*misclick*).

---

## 5. Rekomendasi Desain Aksesibilitas (Accessibility / a11y & Motion)

Aplikasi game simulasi berbasis lingkaran berputar memiliki tantangan aksesibilitas tersendiri:

### 🤢 Kepekaan Gerakan (Vestibular & Motion Sensitivity)
*   **Risiko:** Putaran konstan pada lingkaran maze dengan kecepatan tinggi dapat memicu pusing atau mual (*motion sickness*) bagi pengguna dengan gangguan sistem vestibular.
*   **Solusi Desain:** 
    *   Tambahkan opsi **"Kurangi Gerakan" (Reduce Motion Mode)** di menu pengaturan.
    *   Saat diaktifkan, efek rotasi visual pada latar belakang maze akan dihaluskan, atau putaran lingkaran digantikan dengan indikator panah penunjuk dinamis di sekeliling bola.

### 👁️ Kontras Warna & Keterbacaan (Color Contrast - WCAG 2.1 AA)
*   Efek transparansi glassmorphism terkadang mengorbankan keterbacaan teks jika latar belakang terlalu terang atau berisik.
*   **Solusi Desain:** Tambahkan lapisan latar belakang semi-transparan berwarna gelap (*backdrop-filter brightness*) sebesar 40% di bawah seluruh teks penting agar rasio kontras teks putih terhadap latar belakang tetap berada di atas standar **4.5:1**.

---

## 6. Purwarupa UI Baru (Proposed UI Improvements)

Berikut adalah beberapa sketsa layout visual baru menggunakan format Markdown & representasi UI untuk meningkatkan kepuasan estetika pengguna:

### A. Tampilan Papan Skor Hasil Akhir yang Ditingkatkan (Premium Winner Celebration Card)
Ketika pemenang ditentukan, sistem tidak hanya menampilkan modal teks biasa, melainkan kartu visual mewah layaknya game konsol AAA:

```
+---------------------------------------------------------+
|                  👑 ESCAPE CHAMPION 👑                  |
|                                                         |
|                          🍊                             |
|                     [ JERUK ]                           |
|                                                         |
|  Waktu Lolos   : 00:42.15                               |
|  Kecepatan Maks: 8.5 m/s                                |
|  Pantulan Dinding: 24 Kali                              |
|                                                         |
| +-----------------------------------------------------+ |
| | [📊 Simpan Skor]   [🔁 Main Lagi]   [📱 Bagikan]    | |
| +-----------------------------------------------------+ |
+---------------------------------------------------------+
```

### B. Dasbor Slider Kontrol yang Disederhanakan (Control Bar)
Menggabungkan slider kecepatan dan kontrol audio dalam satu baris horizontal kompak di bawah Canvas:

```
[ 🔄 Putar: IIIIIIIIIII 60% ]   [ ⚽ Bola: IIIIIIIIIII 45% ]   [ ⚡ Auto Speed: ON ]  [ 🔊 ]
```

---

## 7. Langkah Desainer UX Berikutnya (Next Design Actions)

Untuk mewujudkan pengalaman pengguna berkelas dunia pada platform Escape Challenge, berikut adalah langkah konkret yang akan kami ambil:
1.  **Pembuatan High-Fidelity Mockup:** Menyusun desain mockup akhir untuk versi mobile portrait menggunakan palet warna cyberpunk di atas di dalam aplikasi Figma.
2.  **Pengujian Pengguna (Usability Testing):** Melakukan tes cepat kepada 5 pengguna kasual untuk melihat apakah mereka dapat bergabung ke sesi permainan dalam waktu kurang dari 5 detik menggunakan visualisasi kode QR baru.
3.  **Animasi Halus Lottie:** Membuat aset animasi transisi mikro berupa partikel kembang api saat bola berhasil keluar dari celah lingkaran.

---
> [!TIP]
> Desain UI/UX yang luar biasa bukan hanya tentang bagaimana aplikasi terlihat cantik, melainkan tentang seberapa mudah dan menyenangkan pengguna dapat mencapai tujuan mereka tanpa merasakan hambatan teknis.
