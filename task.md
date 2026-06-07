# Daftar Tugas Eksekusi: Escape Challenge Premium Upgrade

Berikut adalah checklist tugas terstruktur untuk mengimplementasikan hasil rekomendasi 6 peran teknis secara bertahap.

- [x] **Fase 1: DevOps & DBA - Migrasi Data & Database Fallback**
    - [x] Migrasikan file `/contestant/*.html` menjadi `/contestant/*.json` murni.
    - [x] Migrasikan file `/maps/*.html` menjadi `/maps/*.json` murni.
    - [x] Modifikasi [utils.js](file:///home/yusuf/Downloads/escape-main/utils.js) untuk mendukung offline database fallback via LocalStorage (game_sessions, game_history, dan global_leaderboard).
    - [x] Terapkan client-side checksum token simulation di [utils.js](file:///home/yusuf/Downloads/escape-main/utils.js) untuk mengamankan data leaderboard.
    - [x] Implementasikan leaderboard cache di dalam memory/storage pada [utils.js](file:///home/yusuf/Downloads/escape-main/utils.js).

- [x] **Fase 2: Frontend & DevOps - Memuat Data Lebih Aman**
    - [x] Modifikasi [start.html](file:///home/yusuf/Downloads/escape-main/start.html) untuk memuat kredensial via `<script src="env-config.js"></script>`.
    - [x] Modifikasi [main.html](file:///home/yusuf/Downloads/escape-main/main.html) untuk memuat kredensial via `<script src="env-config.js"></script>`.
    - [x] Refactor loader di [start.html](file:///home/yusuf/Downloads/escape-main/start.html) untuk mengambil data dari `.json` murni menggunakan `fetch().then(r => r.json())`.
    - [x] Implementasikan Embedded Backup Fallback di [start.html](file:///home/yusuf/Downloads/escape-main/start.html) jika request fetch gagal atau diakses via `file://`.

- [x] **Fase 3: UX Writer & UI/UX - Lokalisasi Bilingual (ID/EN) & UI Randomizer**
    - [x] Implementasikan kamus lokalisasi bilingual (Indonesia & Inggris) di [start.html](file:///home/yusuf/Downloads/escape-main/start.html) dan [main.html](file:///home/yusuf/Downloads/escape-main/main.html).
    - [x] Tambahkan tombol ganti bahasa (ID/EN) yang elegan di sudut kanan atas lobi dan layar game.
    - [x] Tambahkan tombol "Acak Pilihan" 🎲 di [start.html](file:///home/yusuf/Downloads/escape-main/start.html) dengan micro-interaction visual untuk memilih kontestan secara acak.
    - [x] Perbarui semua teks statis, aria-label, instruksi, dan status database untuk kompatibilitas aksesibilitas penuh.

- [x] **Fase 4: Frontend & UI/UX - Floating Control Hub & Game Loop State**
    - [x] Implementasikan Floating Control Hub premium di pojok kanan atas [main.html](file:///home/yusuf/Downloads/escape-main/main.html).
    - [x] Sambungkan tombol Jeda (Pause/Resume ⏸️/▶️) ke loop fisika Canvas (`requestAnimationFrame`) dan game timer agar membekukan game secara sempurna.
    - [x] Sambungkan tombol Mute (🔊/🔇) ke Web Audio API context (`audioCtx.suspend()`/`audioCtx.resume()`) dan flag `isMuted` global yang tersimpan di `localStorage`.
    - [x] Buat UI Status Koneksi Database (Online 🟢 / Lokal 💾) di dalam Control Hub.

- [x] **Fase 5: Motion Accessibility & Premium Overhaul Dialog Kemenangan**
    - [x] Tambahkan toggle "Kurangi Gerakan" (Reduce Motion) di panel opsi [main.html](file:///home/yusuf/Downloads/escape-main/main.html).
    - [x] Sambungkan toggle tersebut ke CSS class `.reduce-motion` untuk meredam guncangan kamera (camera shake), ledakan partikel tabrakan, dan spin latar belakang yang ekstrem.
    - [x] Desain ulang Winner Celebration Dialog di [main.html](file:///home/yusuf/Downloads/escape-main/main.html) dengan tampilan glassmorphic premium, neon glow piala, konfeti dinamis, dan rincian statistik yang terlokalisasi.

- [/] **Fase 6: Verifikasi & Laporan Akhir**
    - [/] Uji fungsionalitas tombol bahasa, mute, pause, dan offline fallback secara manual.
    - [ ] Buat berkas walkthrough akhir [walkthrough.md](file:///home/yusuf/.gemini/antigravity/brain/72fa5d65-f762-4e2e-9318-ca017f4549d0/walkthrough.md) untuk mendemonstrasikan penyelesaian tugas.
