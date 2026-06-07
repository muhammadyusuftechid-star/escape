// ==================== ESCAPE CHALLENGE LOBBY CONTROLLER ====================

// ==================== VARIABLES ====================
let selectedContestants = [];
let availableCategories = [];
let selectedCategory = null;
let selectedMap = null;
let gameMode = 'once';
let availableMaps = [];
let currentFilter = 'all';
let searchQuery = '';

// Elements
const contestantGrid = document.getElementById('contestantGrid');
const mapGrid = document.getElementById('mapGrid');
const startBtn = document.getElementById('startBtn');
const previewContestants = document.getElementById('previewContestants');
const selectedCount = document.getElementById('selectedCount');
const selectedProgress = document.getElementById('selectedProgress');
const selectAllBtn = document.getElementById('selectAllBtn');
const clearAllBtn = document.getElementById('clearAllBtn');
const refreshMapsBtn = document.getElementById('refreshMapsBtn');
const mapCount = document.getElementById('mapCount');
const loadingMaps = document.getElementById('loadingMaps');
const loadingContestants = document.getElementById('loadingContestants');
const mapLoadingPlaceholder = document.getElementById('mapLoadingPlaceholder');
const searchContestant = document.getElementById('searchContestant');
const categoryContainer = document.getElementById('categoryContainer');
const filterContainer = document.getElementById('filterContainer');

const mapPreview = document.getElementById('mapPreview');
const previewCircle = document.getElementById('previewCircle');
const mapDescription = document.getElementById('mapDescription');
const mapDifficulty = document.getElementById('mapDifficulty');

const modeOnce = document.getElementById('modeOnce');
const modeLoop = document.getElementById('modeLoop');
const modeCompetitive = document.getElementById('modeCompetitive');

// Modal elements
const sessionModal = document.getElementById('sessionModal');
const leaderboardModal = document.getElementById('leaderboardModal');
const sessionCodeInput = document.getElementById('sessionCodeInput');
const leaderboardList = document.getElementById('leaderboardList');

// Expose variables for global translation module callbacks
window.selectedContestants = selectedContestants;
window.availableCategories = availableCategories;
window.selectedCategory = selectedCategory;
window.selectedMap = selectedMap;
window.gameMode = gameMode;
window.availableMaps = availableMaps;

// ==================== AUDIO HELPER FUNCTIONS ====================
function playTickSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(600, audioCtx.currentTime); 
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime); 
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.1);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
    } catch (e) {
        // Ignore Web Audio errors if audio context blocked or unsupported
    }
}

function playSelectSound() {
    try {
        const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(800, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.2);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    } catch (e) {
        // Ignore
    }
}

// ==================== HELPER FUNCTIONS ====================
function showToast(message, type = 'info') {
    // Buat toast element
    const toast = document.createElement('div');
    toast.className = `fixed bottom-4 left-1/2 transform -translate-x-1/2 glass-dark px-6 py-3 rounded-xl z-50 animate-bounce`;
    toast.style.background = type === 'error' ? 'rgba(239, 68, 68, 0.3)' : 
                             type === 'success' ? 'rgba(16, 185, 129, 0.3)' : 
                             'rgba(79, 70, 229, 0.3)';
    
    const messageEl = document.createElement('p');
    messageEl.className = 'text-sm';
    messageEl.textContent = message;
    toast.appendChild(messageEl);
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.remove();
    }, 3000);
}
// Expose showToast globally so translations.js can trigger language switch toast
window.showToast = showToast;

// ==================== RANDOMIZE SELECTION ====================
function randomizeSelection() {
    if (!selectedCategory) return;
    
    // Clear current category's selected contestants
    selectedContestants = selectedContestants.filter(c => c.category !== selectedCategory.category);
    window.selectedContestants = selectedContestants;
    
    // Unselect all chips in the UI
    document.querySelectorAll('.contestant-chip').forEach(chip => {
        chip.classList.remove('selected');
    });
    
    const currentContestants = selectedCategory.contestants.map(c => ({
        ...c,
        id: c.id || c.name,
        category: selectedCategory.category,
        categoryName: selectedCategory.name,
        displayEmoji: c.emoji || c.flag || '🟢'
    }));
    
    if (currentContestants.length === 0) return;
    
    // Randomly pick a count between 5 and 15
    const countToPick = Math.min(
        Math.floor(Math.random() * 11) + 5, // 5 to 15
        currentContestants.length
    );
    
    // Shuffle
    const shuffled = [...currentContestants];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    
    const picked = shuffled.slice(0, countToPick);
    
    // We want to animate selecting them one-by-one
    let step = 0;
    function selectNext() {
        if (step >= picked.length) {
            playSelectSound();
            const langKey = window.currentLanguage || 'id';
            showToast(window.TRANSLATIONS[langKey]['alertRandomFinished'] || '🎲 Random selection complete!', 'success');
            return;
        }
        
        const contestant = picked[step];
        selectedContestants.push(contestant);
        window.selectedContestants = selectedContestants;
        
        // Find and highlight the corresponding chip in the grid
        const chips = Array.from(document.querySelectorAll('.contestant-chip'));
        const matchedChip = chips.find(chip => chip.getAttribute('data-name') === contestant.name);
        
        if (matchedChip) {
            matchedChip.classList.add('selected');
            matchedChip.style.transform = 'scale(1.1)';
            setTimeout(() => {
                matchedChip.style.transform = '';
            }, 100);
        }
        
        playTickSound();
        updateSelection();
        
        step++;
        setTimeout(selectNext, 120);
    }
    
    selectNext();
}
window.randomizeSelection = randomizeSelection;

// ==================== MODE SELECTION ====================
if (modeOnce) {
    modeOnce.onclick = () => {
        document.querySelectorAll('.mode-chip').forEach(m => m.classList.remove('selected'));
        modeOnce.classList.add('selected');
        gameMode = 'once';
        window.gameMode = gameMode;
    };
}

if (modeLoop) {
    modeLoop.onclick = () => {
        document.querySelectorAll('.mode-chip').forEach(m => m.classList.remove('selected'));
        modeLoop.classList.add('selected');
        gameMode = 'loop';
        window.gameMode = gameMode;
    };
}

if (modeCompetitive) {
    modeCompetitive.onclick = () => {
        document.querySelectorAll('.mode-chip').forEach(m => m.classList.remove('selected'));
        modeCompetitive.classList.add('selected');
        gameMode = 'competitive';
        window.gameMode = gameMode;
    };
}

const setupModeChipKeyboardAccess = (element) => {
    if (!element) return;
    element.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            element.click();
        }
    });
};
setupModeChipKeyboardAccess(modeOnce);
setupModeChipKeyboardAccess(modeLoop);
setupModeChipKeyboardAccess(modeCompetitive);

// ==================== CONTESTANT FUNCTIONS ====================
// Embedded Backup Fallback jika fetch gagal (misal karena CORS protokol file://)
const BACKUP_CONTESTANTS = [
    {
        category: "negara",
        name: "🌍 Negara",
        icon: "🌍",
        description: "Bendera negara di seluruh dunia",
        contestants: [
            { name: 'Indonesia', emoji: '🇮🇩', flag: '🇮🇩', region: 'asia' },
            { name: 'Malaysia', emoji: '🇲🇾', flag: '🇲🇾', region: 'asia' },
            { name: 'Singapura', emoji: '🇸🇬', flag: '🇸🇬', region: 'asia' },
            { name: 'Jepang', emoji: '🇯🇵', flag: '🇯🇵', region: 'asia' },
            { name: 'Korea', emoji: '🇰🇷', flag: '🇰🇷', region: 'asia' },
            { name: 'Jerman', emoji: '🇩🇪', flag: '🇩🇪', region: 'eropa' },
            { name: 'Prancis', emoji: '🇫🇷', flag: '🇫🇷', region: 'eropa' },
            { name: 'Inggris', emoji: '🇬🇧', flag: '🇬🇧', region: 'eropa' },
            { name: 'Amerika Serikat', emoji: '🇺🇸', flag: '🇺🇸', region: 'amerika' },
            { name: 'Brasil', emoji: '🇧🇷', flag: '🇧🇷', region: 'amerika' },
            { name: 'Mesir', emoji: '🇪🇬', flag: '🇪🇬', region: 'afrika' },
            { name: 'Afrika Selatan', emoji: '🇿🇦', flag: '🇿🇦', region: 'afrika' }
        ]
    },
    {
        category: "hewan",
        name: "🦁 Hewan",
        icon: "🦁",
        description: "Dunia binatang yang lucu dan liar",
        contestants: [
            { name: 'Singa', emoji: '🦁', habitat: 'darat', type: 'mamalia' },
            { name: 'Gajah', emoji: '🐘', habitat: 'darat', type: 'mamalia' },
            { name: 'Harimau', emoji: '🐯', habitat: 'darat', type: 'mamalia' },
            { name: 'Elang', emoji: '🦅', habitat: 'udara', type: 'burung' },
            { name: 'Hiu', emoji: '🦈', habitat: 'laut', type: 'laut' },
            { name: 'Penyu', emoji: '🐢', habitat: 'laut', type: 'reptil' },
            { name: 'Lumba-lumba', emoji: '🐬', habitat: 'laut', type: 'mamalia' },
            { name: 'Monyet', emoji: '🐵', habitat: 'darat', type: 'mamalia' }
        ]
    },
    {
        category: "buah",
        name: "🍎 Buah-Buahan",
        icon: "🍎",
        description: "Buah-buahan segar dan lezat",
        contestants: [
            { name: 'Apel', emoji: '🍎', warna: 'merah' },
            { name: 'Pisang', emoji: '🍌', warna: 'kuning' },
            { name: 'Semangka', emoji: '🍉', warna: 'hijau' },
            { name: 'Anggur', emoji: '🍇', warna: 'ungu' },
            { name: 'Stroberi', emoji: '🍓', warna: 'merah' },
            { name: 'Jeruk', emoji: '🍊', warna: 'oranye' },
            { name: 'Ceri', emoji: '🍒', warna: 'merah' },
            { name: 'Nanas', emoji: '🍍', warna: 'kuning' }
        ]
    }
];

// Load all contestants dari folder contestant
async function loadContestants() {
    const contestantFiles = [
        'contestant/negara.json',
        'contestant/hewan.json',
        'contestant/buah.json',
        'contestant/kendaraan.json',
        'contestant/profesi.json',
        'contestant/fantasy.json'
    ];
    
    if (loadingContestants) loadingContestants.classList.remove('hidden');
    availableCategories = [];
    window.availableCategories = availableCategories;
    let loadFailed = false;
    
    for (const file of contestantFiles) {
        try {
            const response = await fetch(file);
            if (!response.ok) {
                console.warn(`File ${file} tidak ditemukan`);
                continue;
            }
            
            const categoryData = await response.json();
            if (categoryData && categoryData.category) {
                if (!availableCategories.find(c => c.category === categoryData.category)) {
                    availableCategories.push(categoryData);
                    console.log(`✅ Kategori dimuat: ${categoryData.name} (${categoryData.contestants.length} kontestan)`);
                }
            }
        } catch (e) {
            console.warn(`Error loading contestant ${file} (Mungkin karena CORS file://):`, e);
            loadFailed = true;
        }
    }
    
    if (loadingContestants) loadingContestants.classList.add('hidden');
    
    // Jika gagal load / kosong, gunakan backup fallback
    if (availableCategories.length === 0) {
        console.log('⚠️ Menggunakan Embedded Backup Fallback untuk kontestan.');
        availableCategories = BACKUP_CONTESTANTS;
        window.availableCategories = availableCategories;
        if (loadFailed) {
            showToast('CORS/Network offline: Menggunakan kontestan cadangan lokal.', 'info');
        }
    }
    
    // Display categories
    displayCategories();
}
window.loadContestants = loadContestants;

// Display category chips
function displayCategories() {
    if (!categoryContainer) return;
    categoryContainer.innerHTML = '';
    
    availableCategories.forEach((category, index) => {
        const chip = document.createElement('div');
        chip.className = `category-chip glass-dark p-3 rounded-xl text-center ${index === 0 ? 'selected' : ''}`;
        chip.setAttribute('data-category', category.category);
        chip.style.minWidth = '80px';
        
        chip.innerHTML = `
            <div class="text-2xl mb-1">${category.icon}</div>
            <div class="font-bold text-xs">${window.t(category.category)}</div>
            <div class="text-[8px] text-slate-400 mt-1">${category.contestants.length}</div>
        `;
        
        chip.onclick = () => {
            document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('selected'));
            chip.classList.add('selected');
            selectedCategory = category;
            window.selectedCategory = selectedCategory;
            
            // Update filters based on category
            updateFilters(category);
            
            // Display contestants
            displayContestants();
        };
        
        categoryContainer.appendChild(chip);
    });
    
    // Select first category by default
    if (availableCategories.length > 0) {
        selectedCategory = availableCategories[0];
        window.selectedCategory = selectedCategory;
        updateFilters(selectedCategory);
        displayContestants();
    }
}
window.displayCategories = displayCategories;

// Update filters based on selected category
function updateFilters(category) {
    if (!filterContainer) return;
    const langKey = window.currentLanguage || 'id';
    const allText = window.TRANSLATIONS[langKey]['filterAll'] || '✨ Semua';
    filterContainer.innerHTML = `<span class="filter-chip active" data-filter="all">${allText}</span>`;
    
    // Get unique filter options from contestants
    const filterOptions = new Set();
    
    category.contestants.forEach(contestant => {
        // Check for common filter fields
        if (contestant.region) filterOptions.add(contestant.region);
        if (contestant.type) filterOptions.add(contestant.type);
        if (contestant.warna) filterOptions.add(contestant.warna);
        if (contestant.habitat) filterOptions.add(contestant.habitat);
        if (contestant.element) filterOptions.add(contestant.element);
        if (contestant.subregion) filterOptions.add(contestant.subregion);
    });
    
    // Create filter chips
    filterOptions.forEach(option => {
        if (option) {
            const chip = document.createElement('span');
            chip.className = 'filter-chip';
            chip.setAttribute('data-filter', option);
            
            // Add appropriate icon
            let icon = '🔹';
            const optLower = option.toLowerCase();
            if (optLower.includes('asia')) icon = '🌏';
            else if (optLower.includes('eropa')) icon = '🇪🇺';
            else if (optLower.includes('amerika')) icon = '🌎';
            else if (optLower.includes('afrika')) icon = '🌍';
            else if (optLower.includes('mamalia')) icon = '🦁';
            else if (optLower.includes('burung') || optLower.includes('aves')) icon = '🦅';
            else if (optLower.includes('reptil')) icon = '🐊';
            else if (optLower.includes('laut') || optLower.includes('air') || optLower.includes('pisces')) icon = '🐠';
            
            chip.innerHTML = `${icon} ${window.t(option)}`;
            
            chip.onclick = () => {
                document.querySelectorAll('#filterContainer .filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                currentFilter = option;
                displayContestants();
            };
            
            filterContainer.appendChild(chip);
        }
    });
}

// Display contestants for selected category
function displayContestants() {
    if (!selectedCategory || !contestantGrid) return;
    
    contestantGrid.innerHTML = '';
    
    let filtered = selectedCategory.contestants;
    
    // Apply filter
    if (currentFilter !== 'all') {
        filtered = filtered.filter(c => {
            return c.region === currentFilter || 
                   c.type === currentFilter || 
                   c.warna === currentFilter ||
                   c.habitat === currentFilter ||
                   c.element === currentFilter ||
                   c.subregion === currentFilter;
        });
    }
    
    // Apply search
    if (searchQuery) {
        filtered = filtered.filter(c => 
            c.name.toLowerCase().includes(searchQuery)
        );
    }
    
    if (filtered.length === 0) {
        const noContestantsText = window.currentLanguage === 'en' ? 'No contestants found' : 'Tidak ada kontestan ditemukan';
        contestantGrid.innerHTML = `<div class="col-span-full text-center py-8 text-slate-500">${noContestantsText}</div>`;
        return;
    }
    
    filtered.forEach((contestant, index) => {
        const div = document.createElement('div');
        div.className = 'glass p-3 rounded-xl contestant-chip flex flex-col items-center hover:scale-105';
        div.style.animationDelay = `${index * 0.02}s`;
        div.setAttribute('data-name', contestant.name);
        
        const contestantId = contestant.id || contestant.name;
        const isSelected = selectedContestants.some(c => 
            c.id === contestantId && c.category === selectedCategory.category
        );
        
        if (isSelected) {
            div.classList.add('selected');
        }
        
        // Use emoji or flag
        const displayEmoji = contestant.emoji || contestant.flag || '🟢';
        
        div.innerHTML = `
            <span class="text-3xl mb-1">${displayEmoji}</span>
            <span class="text-xs truncate w-full text-center">${window.translateContestantName(contestant.name)}</span>
        `;
        
        div.onclick = () => {
            const contestantWithCategory = {
                ...contestant,
                id: contestantId,
                category: selectedCategory.category,
                categoryName: selectedCategory.name,
                displayEmoji: displayEmoji
            };
            
            const index = selectedContestants.findIndex(c => 
                c.id === contestantId && c.category === selectedCategory.category
            );
            
            if (index === -1) {
                selectedContestants.push(contestantWithCategory);
                window.selectedContestants = selectedContestants;
                div.classList.add('selected');
            } else {
                selectedContestants.splice(index, 1);
                window.selectedContestants = selectedContestants;
                div.classList.remove('selected');
            }
            
            updateSelection();
        };
        
        contestantGrid.appendChild(div);
    });
}
window.displayContestants = displayContestants;

// Search
if (searchContestant) {
    searchContestant.oninput = (e) => {
        searchQuery = e.target.value.toLowerCase();
        displayContestants();
    };
}

// Select All
if (selectAllBtn) {
    selectAllBtn.onclick = () => {
        if (!selectedCategory) return;
        
        const currentContestants = selectedCategory.contestants.map(c => ({
            ...c,
            id: c.id || c.name,
            category: selectedCategory.category,
            categoryName: selectedCategory.name,
            displayEmoji: c.emoji || c.flag || '🟢'
        }));
        
        // Add only those not already selected
        currentContestants.forEach(contestant => {
            if (!selectedContestants.find(c => c.id === contestant.id && c.category === contestant.category)) {
                selectedContestants.push(contestant);
            }
        });
        window.selectedContestants = selectedContestants;
        
        // Update UI
        document.querySelectorAll('.contestant-chip').forEach(chip => {
            chip.classList.add('selected');
        });
        
        updateSelection();
    };
}

// Clear All
if (clearAllBtn) {
    clearAllBtn.onclick = () => {
        if (!selectedCategory) return;
        
        selectedContestants = selectedContestants.filter(c => 
            c.category !== selectedCategory.category
        );
        window.selectedContestants = selectedContestants;
        
        document.querySelectorAll('.contestant-chip').forEach(chip => {
            chip.classList.remove('selected');
        });
        
        updateSelection();
    };
}

// Update selection preview
function updateSelection() {
    if (!startBtn || !selectedCount || !selectedProgress || !previewContestants) return;
    
    // Update button
    startBtn.disabled = selectedContestants.length === 0 || !selectedMap;
    
    // Update counter
    selectedCount.textContent = selectedContestants.length;
    
    // Calculate total based on selected category
    const totalInCategory = selectedCategory ? selectedCategory.contestants.length : 100;
    const progress = (selectedContestants.filter(c => c.category === selectedCategory?.category).length / totalInCategory) * 100;
    selectedProgress.style.width = `${Math.min(progress, 100)}%`;
    
    // Update preview
    previewContestants.innerHTML = '';
    if (selectedContestants.length === 0) {
        const emptyText = document.createElement('div');
        emptyText.className = 'text-slate-500 text-sm w-full text-center py-2';
        const langKey = window.currentLanguage || 'id';
        emptyText.textContent = window.TRANSLATIONS[langKey]['noContestantsSelected'] || 'Belum ada kontestan dipilih';
        previewContestants.appendChild(emptyText);
    } else {
        // Show first 20 contestants in preview
        const toShow = selectedContestants.slice(0, 20);
        toShow.forEach(contestant => {
            const span = document.createElement('span');
            span.className = 'text-2xl hover:scale-125 transition transform cursor-default relative group';
            span.textContent = contestant.displayEmoji;
            span.title = contestant.name;
            
            // Tooltip
            const tooltip = document.createElement('span');
            tooltip.className = 'absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-slate-900 text-[8px] rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-10';
            tooltip.textContent = contestant.name;
            span.appendChild(tooltip);
            
            previewContestants.appendChild(span);
        });
        
        if (selectedContestants.length > 20) {
            const more = document.createElement('span');
            more.className = 'text-sm text-slate-400 ml-1';
            more.textContent = `+${selectedContestants.length - 20}`;
            previewContestants.appendChild(more);
        }
    }
}
window.updateSelection = updateSelection;

// ==================== MAP FUNCTIONS ====================
// Embedded Backup Fallback jika fetch gagal (misal karena CORS protokol file://)
const BACKUP_MAPS = [
    {
        id: "classic",
        name: "Classic Arena",
        description: "Arena standar dengan celah yang bergerak",
        icon: "⚪",
        color: "#4f46e5",
        background: "radial-gradient(circle, #1e293b 0%, #0f172a 100%)",
        gapSize: 0.35,
        wallColor: "#6366f1",
        shadowColor: "rgba(99, 102, 241, 0.4)",
        difficulty: "Normal",
        speed: 1.0,
        isDual: false,
        isChaos: false,
        isFrozen: false
    },
    {
        id: "lava",
        name: "Lava Arena",
        description: "Arena panas dengan celah cepat",
        icon: "🌋",
        color: "#ff6600",
        background: "linear-gradient(135deg, #ff4e50, #f9d423)",
        gapSize: 0.2,
        wallColor: "#ff6600",
        shadowColor: "rgba(255, 102, 0, 0.4)",
        difficulty: "Expert",
        speed: 2.0,
        isDual: false,
        isChaos: false,
        isFrozen: false
    },
    {
        id: "dual",
        name: "Dual Gap Arena",
        description: "Dua celah yang bergerak bebas",
        icon: "⚡",
        color: "#9f7aea",
        background: "radial-gradient(circle, #2d3748, #1a202c)",
        gapSize: 0.3,
        wallColor: "#9f7aea",
        shadowColor: "rgba(159, 122, 234, 0.4)",
        difficulty: "Sulit",
        speed: 1.3,
        isDual: true,
        isChaos: false,
        isFrozen: false
    },
    {
        id: "frozen",
        name: "Frozen Arena",
        description: "Arena beku dengan celah diam",
        icon: "❄️",
        color: "#a0d2eb",
        background: "linear-gradient(135deg, #a8ede0, #fed6e3)",
        gapSize: 0.25,
        wallColor: "#a0d2eb",
        shadowColor: "rgba(160, 210, 235, 0.4)",
        difficulty: "Normal",
        speed: 0,
        isDual: false,
        isChaos: false,
        isFrozen: true
    }
];

async function loadMaps() {
    // Show loading
    if (mapGrid) mapGrid.innerHTML = '';
    if (mapLoadingPlaceholder) mapLoadingPlaceholder.classList.remove('hidden');
    if (loadingMaps) loadingMaps.classList.remove('hidden');
    
    availableMaps = [];
    window.availableMaps = availableMaps;
    let loadFailed = false;
    
    try {
        // Daftar semua file map JSON yang ada
        const mapFiles = [
            'maps/aqua.json',
            'maps/map1.json',
            'maps/map2.json',
            'maps/map3.json',
            'maps/map4.json',
            'maps/map5.json',
            'maps/map6.json',
            'maps/map7.json',
            'maps/map8.json',
            'maps/map9.json',
            'maps/map10.json'
        ];
        
        for (const mapFile of mapFiles) {
            try {
                const response = await fetch(mapFile);
                if (!response.ok) {
                    console.warn(`Map ${mapFile} tidak ditemukan`);
                    continue;
                }
                
                const mapData = await response.json();
                if (mapData && mapData.id) {
                    availableMaps.push(mapData);
                    console.log(`✅ Map dimuat: ${mapData.name} (${mapData.id})`);
                }
            } catch (e) {
                console.warn(`Error loading map ${mapFile} (Mungkin karena CORS file://):`, e);
                loadFailed = true;
            }
        }
        
        // Kalau tidak ada map / fetch gagal, gunakan backup
        if (availableMaps.length === 0) {
            console.log('⚠️ Menggunakan Embedded Backup Fallback untuk maps.');
            availableMaps = BACKUP_MAPS;
            window.availableMaps = availableMaps;
            if (loadFailed) {
                showToast('CORS/Network offline: Menggunakan map cadangan lokal.', 'info');
            }
        }
        
        displayMaps();
        
    } catch (error) {
        console.error('Error loading maps:', error);
        if (mapGrid) mapGrid.innerHTML = '<div class="col-span-full text-center py-8 text-red-400">Gagal memuat maps</div>';
    } finally {
        if (loadingMaps) loadingMaps.classList.add('hidden');
        if (mapLoadingPlaceholder) mapLoadingPlaceholder.classList.add('hidden');
    }
}
window.loadMaps = loadMaps;

// Display maps in grid
function displayMaps() {
    if (!mapGrid || !mapCount) return;
    mapGrid.innerHTML = '';
    mapCount.textContent = `(${availableMaps.length} maps)`;
    
    availableMaps.forEach((map, index) => {
        const div = document.createElement('div');
        div.className = 'map-chip glass-dark p-3 rounded-xl';
        div.setAttribute('data-map-id', map.id);
        div.style.animationDelay = `${index * 0.05}s`;
        
        // Map preview mini
        const preview = document.createElement('div');
        preview.className = 'map-preview flex items-center justify-center';
        preview.style.background = map.background;
        
        const miniCircle = document.createElement('div');
        miniCircle.className = 'w-12 h-12 rounded-full border-4';
        miniCircle.style.borderColor = map.color;
        miniCircle.style.borderTopColor = 'transparent';
        preview.appendChild(miniCircle);
        
        // Map info
        const info = document.createElement('div');
        info.className = 'flex items-center justify-between';
        info.innerHTML = `
            <div>
                <div class="font-bold text-sm">${map.icon} ${window.t(map.name)}</div>
                <div class="text-[10px] text-slate-400">${window.t(map.difficulty)}</div>
            </div>
        `;
        
        div.appendChild(preview);
        div.appendChild(info);
        
        div.onclick = () => {
            document.querySelectorAll('.map-chip').forEach(m => m.classList.remove('selected'));
            div.classList.add('selected');
            selectedMap = map;
            window.selectedMap = selectedMap;
            updateMapPreview();
            updateSelection();
        };
        
        mapGrid.appendChild(div);
    });
    
    // Select first map by default
    if (availableMaps.length > 0) {
        setTimeout(() => {
            const firstMap = document.querySelector('.map-chip');
            if (firstMap) {
                firstMap.classList.add('selected');
                selectedMap = availableMaps[0];
                window.selectedMap = selectedMap;
                updateMapPreview();
                updateSelection();
            }
        }, 100);
    }
}
window.displayMaps = displayMaps;

// Update map preview
function updateMapPreview() {
    if (!selectedMap || !mapPreview || !previewCircle || !mapDescription || !mapDifficulty) return;
    
    mapPreview.style.background = selectedMap.background;
    previewCircle.style.borderColor = selectedMap.color;
    mapDescription.textContent = window.t(selectedMap.description);
    
    // Update difficulty badge
    mapDifficulty.textContent = window.t(selectedMap.difficulty);
    let difficultyKey = selectedMap.difficulty.toLowerCase();
    if (difficultyKey === 'easy' || difficultyKey === 'mudah') {
        difficultyKey = 'mudah';
    } else if (difficultyKey === 'medium' || difficultyKey === 'normal') {
        difficultyKey = 'normal';
    } else if (difficultyKey === 'hard' || difficultyKey === 'sulit') {
        difficultyKey = 'sulit';
    } else if (difficultyKey === 'expert') {
        difficultyKey = 'expert';
    }
    mapDifficulty.className = `difficulty-badge difficulty-${difficultyKey}`;
}
window.updateMapPreview = updateMapPreview;

// Refresh maps
if (refreshMapsBtn) {
    refreshMapsBtn.onclick = () => {
        loadMaps();
    };
}

// ==================== START GAME ====================
if (startBtn) {
    startBtn.onclick = async () => {
        if (!selectedMap) {
            alert('Pilih map terlebih dahulu!');
            return;
        }
        
        if (selectedContestants.length === 0) {
            alert('Pilih minimal satu kontestan!');
            return;
        }
        
        try {
            // Tampilkan loading pada tombol
            startBtn.innerHTML = 'Menyimpan... ⏳';
            startBtn.disabled = true;
            
            // Panggil dari gameDB (utils.js)
            const session = await gameDB.saveGameSession(gameMode, selectedMap, selectedContestants);
            
            // Simpan ke localStorage
            localStorage.setItem('selectedContestants', JSON.stringify(selectedContestants));
            localStorage.setItem('gameMode', gameMode);
            localStorage.setItem('selectedMap', JSON.stringify(selectedMap));
            localStorage.setItem('lastSessionId', session.id);
            localStorage.setItem('lastSessionCode', session.session_code);
            
            // Tampilkan modal share
            if (sessionCodeInput) sessionCodeInput.value = session.session_code;
            if (sessionModal) sessionModal.classList.add('active');
            
            showToast('Game session berhasil dibuat!', 'success');
            
            // Redirect setelah 2 detik jika tidak ada interaksi
            setTimeout(() => {
                if (sessionModal && !sessionModal.classList.contains('active')) {
                    window.location.href = `main.html?session=${session.session_code}`;
                }
            }, 2000);
            
        } catch (error) {
            console.error('Gagal menyimpan session:', error);
            showToast('Gagal menyimpan session. Menggunakan mode offline.', 'error');
            
            // Fallback ke mode lama
            localStorage.setItem('selectedContestants', JSON.stringify(selectedContestants));
            localStorage.setItem('gameMode', gameMode);
            localStorage.setItem('selectedMap', JSON.stringify(selectedMap));
            
            // Redirect langsung
            window.location.href = 'main.html';
        }
    };
}

// ==================== MODAL FUNCTIONS ====================
function showLeaderboard() {
    if (leaderboardModal) {
        leaderboardModal.classList.add('active');
        loadLeaderboardData();
    }
}
window.showLeaderboard = showLeaderboard;

function closeLeaderboardModal() {
    if (leaderboardModal) leaderboardModal.classList.remove('active');
}
window.closeLeaderboardModal = closeLeaderboardModal;

function closeSessionModal() {
    if (sessionModal) sessionModal.classList.remove('active');
    // Redirect ke main setelah modal ditutup
    const sessionCode = sessionCodeInput ? sessionCodeInput.value : '';
    if (sessionCode) {
        window.location.href = `main.html?session=${sessionCode}`;
    }
}
window.closeSessionModal = closeSessionModal;

function copySessionCode() {
    if (!sessionCodeInput) return;
    sessionCodeInput.select();
    document.execCommand('copy');
    const langKey = window.currentLanguage || 'id';
    showToast(window.TRANSLATIONS[langKey]['sessionCodeCopied'] || 'Kode session disalin!', 'success');
    
    // Tawarkan untuk langsung main
    if (confirm(window.TRANSLATIONS[langKey]['sessionCodeConfirmStart'] || 'Kode sudah disalin. Mulai game sekarang?')) {
        closeSessionModal();
    }
}
window.copySessionCode = copySessionCode;

function showLastSession() {
    const lastSessionId = localStorage.getItem('lastSessionId');
    const lastSessionCode = localStorage.getItem('lastSessionCode');
    const langKey = window.currentLanguage || 'id';
    
    if (lastSessionId && lastSessionCode) {
        const msg = (window.TRANSLATIONS[langKey]['lastSessionMsg'] || 'Session terakhir: ') + lastSessionCode;
        showToast(msg, 'info');
        if (confirm(window.TRANSLATIONS[langKey]['confirmLastSession'] || 'Lanjutkan session terakhir?')) {
            window.location.href = `main.html?session=${lastSessionCode}`;
        }
    } else {
        showToast(window.TRANSLATIONS[langKey]['noLastSession'] || 'Belum ada session sebelumnya', 'info');
    }
}
window.showLastSession = showLastSession;

async function loadLeaderboardData() {
    if (!leaderboardList) return;
    try {
        const data = await gameDB.getGlobalLeaderboard(20);
        const langKey = window.currentLanguage || 'id';
        
        if (data.length === 0) {
            const noDataText = window.TRANSLATIONS[langKey]['noLeaderboardData'] || 'Belum ada data leaderboard';
            leaderboardList.innerHTML = `<div class="text-center py-8 text-slate-500">${noDataText}</div>`;
            return;
        }
        
        const winsText = window.TRANSLATIONS[langKey]['wins'] || 'menang';
        leaderboardList.innerHTML = data.map((player, index) => `
            <div class="glass p-3 rounded-xl flex items-center gap-3 hover:scale-102 transition">
                <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold 
                    ${index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-700' : 'bg-slate-700'}">
                    #${index + 1}
                </div>
                <div class="text-2xl">${player.player_emoji || '👤'}</div>
                <div class="flex-1">
                    <div class="font-bold text-sm">${player.player_name}</div>
                    <div class="text-[10px] text-slate-400">${new Date(player.created_at).toLocaleDateString(langKey === 'id' ? 'id-ID' : 'en-US')}</div>
                </div>
                <div class="text-right">
                    <div class="text-lg font-bold text-indigo-400">${player.total_wins}</div>
                    <div class="text-[10px] text-slate-400">${winsText}</div>
                </div>
            </div>
        `).join('');
        
    } catch (error) {
        console.error('Error loading leaderboard:', error);
        const langKey = window.currentLanguage || 'id';
        const failedText = window.TRANSLATIONS[langKey]['failedLoadLeaderboard'] || 'Gagal memuat leaderboard';
        leaderboardList.innerHTML = `<div class="text-center py-8 text-red-400">${failedText}</div>`;
    }
}

// ==================== INITIALIZATION ====================
// Apply language translation on load
window.updateLanguage();

// Load maps on page load
loadMaps();

// Load contestants on page load
loadContestants();

// Initialize with empty preview
updateSelection();

// Cek apakah ada session code di URL
const urlParams = new URLSearchParams(window.location.search);
const sessionFromUrl = urlParams.get('session');

if (sessionFromUrl) {
    // Tampilkan info bahwa ini adalah join game
    showToast(`Bergabung dengan session: ${sessionFromUrl}`, 'info');
}

// Auto-refresh leaderboard setiap 30 detik jika modal terbuka
setInterval(() => {
    if (leaderboardModal && leaderboardModal.classList.contains('active')) {
        loadLeaderboardData();
    }
}, 30000);
