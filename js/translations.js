// ==================== SHARED TRANSLATIONS & LOCALIZATION SYSTEM ====================

const TRANSLATIONS = {
    id: {
        // Start Page / Lobby Keys
        pageTitle: "Escape Arena - Persiapan Pertempuran",
        lastSession: "🔄 Session Terakhir",
        chooseArena: "Pilih Arena (Map)",
        placeholderMaps: "Memuat daftar map...",
        refreshMaps: "Refresh Maps",
        previewArena: "PREVIEW ARENA",
        selectedContestants: "KONTESTAN DIPILIH",
        count: "Jumlah:",
        chooseContestant: "Pilih Kontestan",
        placeholderContestants: "Memuat kontestan...",
        searchPlaceholder: "🔍 Cari kontestan...",
        filterAll: "✨ Semua",
        selectAll: "Pilih Semua",
        randomize: "🎲 Acak Pilihan",
        clearAll: "Hapus Semua",
        gameModeTitle: "Pilih Mode Permainan",
        modeOnce: "Sekali",
        modeOnceDesc: "Satu putaran saja",
        modeLoop: "Loop",
        modeLoopDesc: "Putaran tak terbatas",
        modeComp: "Kompetitif",
        modeCompDesc: "Tiga putaran",
        startOffline: "Mulai Permainan 🚀",
        dbStatus: "Status Database:",
        online: "Online",
        offline: "Offline / Local Mode",
        activeSession: "Sesi Aktif:",
        noActiveSession: "Offline / Tidak Ada Sesi",
        joinSession: "Gabung Sesi",
        leaderboard: "Leaderboard",
        loadingContestants: "Memuat kontestan...",
        loadingMaps: "Memuat maps...",
        toastOffline: "Menggunakan database lokal cadangan (resilien).",
        toastLanguageSwitched: "Bahasa diubah ke Bahasa Indonesia",
        alertMinContestants: "Pilih minimal 2 kontestan!",
        alertMaxContestants: "Maksimal 30 kontestan terpilih!",
        alertRandomFinished: "🎲 Kontestan acak terpilih!",
        noContestantsSelected: "Belum ada kontestan dipilih",
        shareGameModalTitle: "🔗 Bagikan Sesi",
        sessionCodeLabel: "Kode Sesi:",
        shareGameModalDesc: "Bagikan kode ini ke temanmu untuk bermain bersama",
        leaderboardModalTitle: "🏆 LEADERBOARD GLOBAL",
        closeBtn: "Tutup",
        sessionCodeCopied: "Kode session disalin!",
        sessionCodeConfirmStart: "Kode sudah disalin. Mulai game sekarang?",
        lastSessionMsg: "Session terakhir: ",
        confirmLastSession: "Lanjutkan session terakhir?",
        noLastSession: "Belum ada session sebelumnya",
        noLeaderboardData: "Belum ada data leaderboard",
        wins: "menang",
        failedLoadLeaderboard: "Gagal memuat leaderboard",
        loadingLeaderboard: "Memuat leaderboard...",
        modeOnceRound: "1x Putaran",
        modeLoopRound: "∞ Tak Terbatas",
        modeCompRound: "3x Putaran",

        // Main Gameplay Page Keys
        titleMain: "ESCAPE CHALLENGE",
        remaining: "Tersisa",
        escaped: "Lolos",
        round: "Putaran",
        difficulty: "Tingkat Kesulitan",
        configSpeed: "Konfigurasi Siklus Kecepatan",
        fastSpeedLabel: "Kecepatan Cepat",
        fastDurLabel: "Durasi Cepat",
        slowSpeedLabel: "Kecepatan Lambat",
        slowDurLabel: "Durasi Lambat",
        normalSpeedLabel: "Kecepatan Normal",
        cycleStateLabel: "Status Siklus",
        activeModeLabel: "Mode Saat Ini:",
        cycleLeftLabel: "Sisa Waktu:",
        reduceMotionLabel: "Kurangi Gerakan",
        rulesTitle: "Cara Bermain:",
        rulesContent: "Gunakan mouse slider untuk menyesuaikan kecepatan putaran lingkaran luar dan kecepatan pantulan bola.",
        historyTitle: "Riwayat Putaran",
        playBtn: "Mulai",
        pauseBtn: "Jeda",
        replayBtn: "Main Lagi",
        nextRoundBtn: "Putaran Berikutnya",
        exitBtn: "Ganti Mode",
        leaderboardBtn: "Leaderboard",
        gameCompletedTitle: "🎉 PERMAINAN SELESAI! 🎉",
        winnerSubtitle: "PEMENANG ESCAPE CHALLENGE",
        winner: "Pemenang",
        escapedFirst: "Escape Pertama",
        statTime: "Waktu",
        statRound: "Round",
        statParticipants: "Total Kontestan",
        shareBtn: "Share 📱",
        cycleOn: "Aktif",
        cycleOff: "Nonaktif",
        cycleModeNormal: "Normal",
        cycleModeFast: "Cepat",
        cycleModeSlow: "Lambat",
        toastSessionNotFound: "Sesi tidak ditemukan, menggunakan mode offline",
        toastNoContestants: "Tidak ada kontestan dipilih!",
        toastJoinedSession: "Bergabung dengan sesi: ",
        detik: " detik",
        sec: " detik",
        easy: "Mudah",
        medium: "Sedang",
        hard: "Sulit",
        toastRoundStarted: "Round {num} dimulai!",
        toastRoundCompleteNew: "Round {num} selesai! Memulai round baru...",
        toastRoundCompleteNext: "Round {num} selesai! Klik untuk round berikutnya",
        roundStartedText: "Putaran baru dimulai...",
        waiting: "Menunggu...",
        toastPositionReset: "Posisi diulang!",
        once: "Sekali",
        loop: "Loop",
        competitive: "Kompetitif"
    },
    en: {
        // Start Page / Lobby Keys
        pageTitle: "Escape Arena - Battle Preparation",
        lastSession: "🔄 Last Session",
        chooseArena: "Select Arena (Map)",
        placeholderMaps: "Loading map list...",
        refreshMaps: "Refresh Maps",
        previewArena: "ARENA PREVIEW",
        selectedContestants: "SELECTED CONTESTANTS",
        count: "Count:",
        chooseContestant: "Select Contestants",
        placeholderContestants: "Loading contestants...",
        searchPlaceholder: "🔍 Search contestants...",
        filterAll: "✨ All",
        selectAll: "Select All",
        randomize: "🎲 Random Selection",
        clearAll: "Clear All",
        gameModeTitle: "Select Game Mode",
        modeOnce: "Once",
        modeOnceDesc: "One round only",
        modeLoop: "Loop",
        modeLoopDesc: "Infinite loops",
        modeComp: "Competitive",
        modeCompDesc: "Three rounds",
        startOffline: "Start Game 🚀",
        dbStatus: "Database Status:",
        online: "Online",
        offline: "Offline / Local Mode",
        activeSession: "Active Session:",
        noActiveSession: "Offline / No Session",
        joinSession: "Join Session",
        leaderboard: "Leaderboard",
        loadingContestants: "Loading contestants...",
        loadingMaps: "Loading maps...",
        toastOffline: "Using resilient backup local database.",
        toastLanguageSwitched: "Language switched to English",
        alertMinContestants: "Select at least 2 contestants!",
        alertMaxContestants: "Maximum 30 contestants selected!",
        alertRandomFinished: "🎲 Random contestants selected!",
        noContestantsSelected: "No contestants selected",
        shareGameModalTitle: "🔗 Share Session",
        sessionCodeLabel: "Session Code:",
        shareGameModalDesc: "Share this code with your friends to play together",
        leaderboardModalTitle: "🏆 GLOBAL LEADERBOARD",
        closeBtn: "Close",
        sessionCodeCopied: "Session code copied!",
        sessionCodeConfirmStart: "Code copied. Start the game now?",
        lastSessionMsg: "Last session: ",
        confirmLastSession: "Continue the last session?",
        noLastSession: "No previous sessions found",
        noLeaderboardData: "No leaderboard data yet",
        wins: "wins",
        failedLoadLeaderboard: "Failed to load leaderboard",
        loadingLeaderboard: "Loading leaderboard...",
        modeOnceRound: "1x Round",
        modeLoopRound: "∞ Infinite",
        modeCompRound: "3x Rounds",

        // Main Gameplay Page Keys
        titleMain: "ESCAPE CHALLENGE",
        remaining: "Remaining",
        escaped: "Escaped",
        round: "Round",
        difficulty: "Difficulty",
        configSpeed: "Speed Cycle Config",
        fastSpeedLabel: "Fast Speed",
        fastDurLabel: "Fast Duration",
        slowSpeedLabel: "Slow Speed",
        slowDurLabel: "Slow Duration",
        normalSpeedLabel: "Normal Speed",
        cycleStateLabel: "Cycle Status",
        activeModeLabel: "Current Mode:",
        cycleLeftLabel: "Time Left:",
        reduceMotionLabel: "Reduce Motion",
        rulesTitle: "How to Play:",
        rulesContent: "Use mouse sliders to adjust external circle rotation speed and ball bounce speed.",
        historyTitle: "Round History",
        playBtn: "Play",
        pauseBtn: "Pause",
        replayBtn: "Replay",
        nextRoundBtn: "Next Round",
        exitBtn: "Change Mode",
        leaderboardBtn: "Leaderboard",
        gameCompletedTitle: "🎉 GAME OVER! 🎉",
        winnerSubtitle: "ESCAPE CHALLENGE WINNER",
        winner: "Winner",
        escapedFirst: "First to Escape",
        statTime: "Time",
        statRound: "Round",
        statParticipants: "Total Contestants",
        shareBtn: "Share 📱",
        cycleOn: "Active",
        cycleOff: "Disabled",
        cycleModeNormal: "Normal",
        cycleModeFast: "Fast",
        cycleModeSlow: "Slow",
        toastSessionNotFound: "Session not found, using offline mode",
        toastNoContestants: "No contestants selected!",
        toastJoinedSession: "Joined session: ",
        detik: " sec",
        sec: " sec",
        easy: "Easy",
        medium: "Medium",
        hard: "Hard",
        toastRoundStarted: "Round {num} started!",
        toastRoundCompleteNew: "Round {num} complete! Starting new round...",
        toastRoundCompleteNext: "Round {num} complete! Click for next round",
        roundStartedText: "New round starting...",
        waiting: "Waiting...",
        toastPositionReset: "Positions reset!",
        once: "Once",
        loop: "Loop",
        competitive: "Competitive"
    }
};

// Expose TRANSLATIONS to window
window.TRANSLATIONS = TRANSLATIONS;

// Initialize language (resilient to different formats)
let savedLang = (localStorage.getItem('gameLanguage') || 'id').toLowerCase();
window.currentLanguage = savedLang === 'en' ? 'en' : 'id';

// Translation helper for dynamic categories, maps, difficulties, descriptions, etc.
function t(str) {
    if (!str) return '';
    const key = str.toLowerCase().trim();
    const translations = {
        'negara': { id: 'Negara-Negara', en: 'Countries' },
        'dunia hewan': { id: 'Dunia Hewan', en: 'Animal Kingdom' },
        'hewan': { id: 'Dunia Hewan', en: 'Animal Kingdom' },
        'buah': { id: 'Buah-buahan', en: 'Fruits' },
        'buah-buahan': { id: 'Buah-buahan', en: 'Fruits' },
        'kendaraan': { id: 'Kendaraan', en: 'Vehicles' },
        'profesi': { id: 'Profesi', en: 'Professions' },
        'fantasy': { id: 'Fantasy', en: 'Fantasy' },
        'mudah': { id: 'Mudah', en: 'Easy' },
        'sedang': { id: 'Sedang', en: 'Medium' },
        'sulit': { id: 'Sulit', en: 'Hard' },
        'arena klasik': { id: 'Arena Klasik', en: 'Classic Arena' },
        'gasing kembar': { id: 'Gasing Kembar', en: 'Twin Spin' },
        'topan badai': { id: 'Topan Badai', en: 'Super Cyclone' },
        'hutan rintangan': { id: 'Hutan Rintangan', en: 'Obstacle Forest' },
        'labirin chaos': { id: 'Labirin Chaos', en: 'Chaotic Bounce' },
        'dinding statis': { id: 'Dinding Statis', en: 'Static Walls' },
        'ring tebal': { id: 'Ring Tebal', en: 'Thick Ring' },
        'gerbang kembar': { id: 'Gerbang Kembar', en: 'Twin Gates' },
        'celah pulsasi': { id: 'Celah Pulsasi', en: 'Pulsating Gap' },
        'arus air': { id: 'Arus Air', en: 'Water Currents' },
        'spiral maut': { id: 'Spiral Maut', en: 'Spiral Maze' },
        'arena klasik tingkat awal': { id: 'Arena klasik tingkat awal', en: 'Classic entry-level arena' },
        'dua lingkaran berputar berlawanan': { id: 'Dua lingkaran berputar berlawanan', en: 'Two rings rotating oppositely' },
        'arena berputar sangat cepat': { id: 'Arena berputar sangat cepat', en: 'Very fast rotating arena' },
        'banyak rintangan statis di dalam': { id: 'Banyak rintangan statis di dalam', en: 'Many static obstacles inside' },
        'pantulan bola sangat chaos': { id: 'Pantulan bola sangat chaos', en: 'Extremely chaotic ball bounce' },
        'dinding arena tidak berputar': { id: 'Dinding arena tidak berputar', en: 'Arena walls do not rotate' },
        'lingkaran luar tebal dengan celah sempit': { id: 'Lingkaran luar tebal dengan celah sempit', en: 'Thick outer ring with narrow gap' },
        'kombinasi dua celah sejajar': { id: 'Kombinasi dua celah sejajar', en: 'Combination of two parallel gaps' },
        'celah sangat dinamis lebar-sempit': { id: 'Celah sangat dinamis lebar-sempit', en: 'Dynamic wide-narrow gaps' },
        'arena air dengan arus': { id: 'Arena air dengan arus', en: 'Water arena with currents' },
        'arena labirin memutar': { id: 'Arena labirin memutar', en: 'Spiral labyrinth arena' },
        'all': { id: '✨ Semua', en: '✨ All' },
        'semua': { id: '✨ Semua', en: '✨ All' },
        'darat': { id: 'Darat', en: 'Land' },
        'air': { id: 'Air', en: 'Water' },
        'udara': { id: 'Udara', en: 'Air' },
        'mamalia': { id: 'Mamalia', en: 'Mammal' },
        'reptil': { id: 'Reptil', en: 'Reptile' },
        'aves': { id: 'Aves', en: 'Bird' },
        'pisces': { id: 'Pisces', en: 'Fish' },
        'serangga': { id: 'Serangga', en: 'Insect' },
        'amfibi': { id: 'Amfibi', en: 'Amphibian' },
        'hero': { id: 'Pahlawan', en: 'Hero' },
        'monster': { id: 'Monster', en: 'Monster' },
        'mystic': { id: 'Mistik', en: 'Mystic' },
        'jasa': { id: 'Jasa', en: 'Service' },
        'kesehatan': { id: 'Kesehatan', en: 'Health' },
        'keamanan': { id: 'Keamanan', en: 'Security' },
        'seni': { id: 'Seni', en: 'Art' },
        'sains': { id: 'Sains', en: 'Science' },
        'eropa': { id: 'Eropa', en: 'Europe' },
        'timur tengah': { id: 'Timur Tengah', en: 'Middle East' },
        'timur-tengah': { id: 'Timur Tengah', en: 'Middle East' },
        'amerika': { id: 'Amerika', en: 'America' },
        'afrika': { id: 'Afrika', en: 'Africa' },
        'asia': { id: 'Asia', en: 'Asia' },
        'oceania': { id: 'Oceania', en: 'Oceania' },
        'merah': { id: 'Merah', en: 'Red' },
        'kuning': { id: 'Kuning', en: 'Yellow' },
        'orange': { id: 'Oranye', en: 'Orange' },
        'hijau': { id: 'Hijau', en: 'Green' },
        'ungu': { id: 'Ungu', en: 'Purple' },
        'coklat': { id: 'Cokelat', en: 'Brown' },
        'biru': { id: 'Biru', en: 'Blue' },
        'putih': { id: 'Putih', en: 'White' },
        'hitam': { id: 'Hitam', en: 'Black' }
    };

    const match = translations[key];
    if (match) {
        return window.currentLanguage === 'id' ? match.id : match.en;
    }
    return str.split(' ').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');
}
window.t = t;

// Contestant name translation
function translateContestantName(name) {
    if (!name) return '';
    const key = name.toLowerCase().trim();
    const namesMap = {
        'apel': { id: 'Apel', en: 'Apple' },
        'pisang': { id: 'Pisang', en: 'Banana' },
        'jeruk': { id: 'Jeruk', en: 'Orange' },
        'mangga': { id: 'Mangga', en: 'Mango' },
        'stroberi': { id: 'Stroberi', en: 'Strawberry' },
        'semangka': { id: 'Semangka', en: 'Watermelon' },
        'anggur': { id: 'Anggur', en: 'Grape' },
        'nanas': { id: 'Nanas', en: 'Pineapple' },
        'pir': { id: 'Pir', en: 'Pear' },
        'ceri': { id: 'Ceri', en: 'Cherry' },
        'lemon': { id: 'Lemon', en: 'Lemon' },
        'persik': { id: 'Persik', en: 'Peach' },
        'kelapa': { id: 'Kelapa', en: 'Coconut' },
        'kiwi': { id: 'Kiwi', en: 'Kiwi' },
        'melon': { id: 'Melon', en: 'Melon' },
        'alpukat': { id: 'Alpukat', en: 'Avocado' },
        'jambu': { id: 'Jambu', en: 'Guava' },
        'manggis': { id: 'Manggis', en: 'Mangosteen' },
        'durian': { id: 'Durian', en: 'Durian' },
        'kucing': { id: 'Kucing', en: 'Cat' },
        'anjing': { id: 'Anjing', en: 'Dog' },
        'singa': { id: 'Singa', en: 'Lion' },
        'harimau': { id: 'Harimau', en: 'Tiger' },
        'gajah': { id: 'Gajah', en: 'Elephant' },
        'kuda': { id: 'Kuda', en: 'Horse' },
        'sapi': { id: 'Sapi', en: 'Cow' },
        'kambing': { id: 'Kambing', en: 'Goat' },
        'ayam': { id: 'Ayam', en: 'Chicken' },
        'bebek': { id: 'Bebek', en: 'Duck' },
        'burung': { id: 'Burung', en: 'Bird' },
        'ikan': { id: 'Ikan', en: 'Fish' },
        'katak': { id: 'Katak', en: 'Frog' },
        'ular': { id: 'Ular', en: 'Snake' },
        'buaya': { id: 'Buaya', en: 'Crocodile' },
        'kura-kura': { id: 'Kura-kura', en: 'Turtle' },
        'kelinci': { id: 'Kelinci', en: 'Rabbit' },
        'monyet': { id: 'Monyet', en: 'Monkey' },
        'panda': { id: 'Panda', en: 'Panda' },
        'koala': { id: 'Koala', en: 'Koala' },
        'serigala': { id: 'Serigala', en: 'Wolf' },
        'rubah': { id: 'Rubah', en: 'Fox' },
        'beruang': { id: 'Beruang', en: 'Bear' },
        'rusa': { id: 'Rusa', en: 'Deer' },
        'tupai': { id: 'Tupai', en: 'Squirrel' },
        'tikus': { id: 'Tikus', en: 'Mouse' },
        'semut': { id: 'Semut', en: 'Ant' },
        'lebah': { id: 'Lebah', en: 'Bee' },
        'kupu-kupu': { id: 'Kupu-kupu', en: 'Butterfly' },
        'laba-laba': { id: 'Laba-laba', en: 'Spider' },
        'singa laut': { id: 'Singa Laut', en: 'Sea Lion' },
        'burung hantu': { id: 'Burung Hantu', en: 'Owl' },
        'rajawali': { id: 'Rajawali', en: 'Eagle' },
        'elang': { id: 'Elang', en: 'Hawk' },
        'hiu': { id: 'Hiu', en: 'Shark' },
        'penyu': { id: 'Penyu', en: 'Sea Turtle' },
        'lumba-lumba': { id: 'Lumba-lumba', en: 'Dolphin' },
        'dokter': { id: 'Dokter', en: 'Doctor' },
        'guru': { id: 'Guru', en: 'Teacher' },
        'polisi': { id: 'Polisi', en: 'Police' },
        'tentara': { id: 'Tentara', en: 'Soldier' },
        'koki': { id: 'Koki', en: 'Chef' },
        'petani': { id: 'Petani', en: 'Farmer' },
        'nelayan': { id: 'Nelayan', en: 'Fisherman' },
        'pilot': { id: 'Pilot', en: 'Pilot' },
        'astronot': { id: 'Astronot', en: 'Astronaut' },
        'pemadam kebakaran': { id: 'Pemadam Kebakaran', en: 'Firefighter' },
        'arsitek': { id: 'Arsitek', en: 'Architect' },
        'seniman': { id: 'Seniman', en: 'Artist' },
        'penulis': { id: 'Penulis', en: 'Writer' },
        'ilmuwan': { id: 'Ilmuwan', en: 'Scientist' },
        'programmer': { id: 'Programmer', en: 'Programmer' },
        'pemadam': { id: 'Pemadam', en: 'Firefighter' }
    };

    const match = namesMap[key];
    if (match) {
        return window.currentLanguage === 'id' ? match.id : match.en;
    }
    return name;
}
window.translateContestantName = translateContestantName;

function updateLanguage() {
    const langKey = window.currentLanguage.toLowerCase();
    const isEn = langKey === 'en';
    const lang = window.TRANSLATIONS[langKey];
    
    if (!lang) return;

    // 1. Update text nodes with data-i18n attributes
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (lang[key]) {
            const innerSpan = el.querySelector('span');
            if (innerSpan) {
                const originalSpanHtml = innerSpan.outerHTML;
                el.innerHTML = originalSpanHtml + ' ' + lang[key];
            } else {
                if (el.children.length === 0) {
                    el.textContent = lang[key];
                } else {
                    Array.from(el.childNodes).forEach(node => {
                        if (node.nodeType === Node.TEXT_NODE && node.nodeValue.trim() !== '') {
                            node.nodeValue = lang[key];
                        }
                    });
                }
            }
        }
    });

    // 2. Update placeholders
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
        const key = el.getAttribute('data-i18n-placeholder');
        if (lang[key]) {
            el.setAttribute('placeholder', lang[key]);
        }
    });

    // 3. Update Language Switcher UI
    const langIcon = document.getElementById('langIcon');
    const langText = document.getElementById('langText');
    if (langIcon) langIcon.textContent = isEn ? '🇬🇧' : '🇮🇩';
    if (langText) langText.textContent = langKey.toUpperCase();

    // 4. Page-specific callbacks
    
    // -- Lobby (start.html) callback triggers
    if (typeof displayCategories === 'function' && typeof availableCategories !== 'undefined' && availableCategories.length > 0) {
        displayCategories();
    }
    if (typeof displayMaps === 'function' && typeof availableMaps !== 'undefined' && availableMaps.length > 0) {
        displayMaps();
    }
    if (typeof updateMapPreview === 'function' && typeof selectedMap !== 'undefined' && selectedMap) {
        updateMapPreview();
    }
    if (typeof updateSelection === 'function' && typeof selectedContestants !== 'undefined' && selectedContestants.length === 0) {
        updateSelection();
    }

    // -- Arena (main.html) callback triggers
    if (typeof updateAudioButton === 'function') {
        updateAudioButton();
    }
    if (typeof updateLabelsAndSliders === 'function') {
        updateLabelsAndSliders();
    }
    if (typeof updateDatabaseIndicator === 'function') {
        updateDatabaseIndicator();
    }
    if (typeof gameMode !== 'undefined' && typeof modeDisplay !== 'undefined' && modeDisplay) {
        if (gameMode === 'once') {
            modeDisplay.textContent = lang['once'] || (isEn ? 'Once' : 'Sekali');
        } else if (gameMode === 'loop') {
            modeDisplay.textContent = lang['loop'] || 'Loop';
        } else if (gameMode === 'competitive') {
            modeDisplay.textContent = lang['competitive'] || (isEn ? 'Competitive' : 'Kompetitif');
        }
    }
    if (typeof selectedMap !== 'undefined' && selectedMap && typeof updateMapInfo === 'function') {
        updateMapInfo();
    }
}
window.updateLanguage = updateLanguage;

function toggleLanguage() {
    window.currentLanguage = window.currentLanguage.toLowerCase() === 'id' ? 'en' : 'id';
    localStorage.setItem('gameLanguage', window.currentLanguage);
    window.updateLanguage();
    
    // Show toast if showToast is available (e.g. from utils.js)
    if (typeof showToast === 'function') {
        const langKey = window.currentLanguage;
        showToast(window.TRANSLATIONS[langKey]['toastLanguageSwitched'], 'success');
    }
}
window.toggleLanguage = toggleLanguage;
