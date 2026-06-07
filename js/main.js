// ==================== MAIN.JS ====================
// Supabase is initialized in utils.js
// Variable 'supabase' is globally available from utils.js

const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const replayBtn = document.getElementById('replayBtn');
const nextRoundBtn = document.getElementById('nextRoundBtn');
const exitBtn = document.getElementById('exitBtn');
const leaderboardBtn = document.getElementById('leaderboardBtn');
const leaderboardEl = document.getElementById('leaderboard');
const historyBoard = document.getElementById('historyBoard');
const historyPanel = document.getElementById('historyPanel');
const contestantCounter = document.getElementById('contestantCounter');
const currentRound = document.getElementById('currentRound');
const totalEscaped = document.getElementById('totalEscaped');
const remainingCount = document.getElementById('remainingCount');
const modeDisplay = document.getElementById('modeDisplay');
const roundCounter = document.getElementById('roundCounter');
const mapInfo = document.getElementById('mapInfo');
const mapDifficulty = document.getElementById('mapDifficulty');
const timer = document.getElementById('timer');
const speedTimer = document.getElementById('speedTimer');
const toast = document.getElementById('toast');
const toastMessage = document.getElementById('toastMessage');
const speedIndicator = document.getElementById('speedIndicator');
const speedIndicatorIcon = document.getElementById('speedIndicatorIcon');
const speedValue = document.getElementById('speedValue');
const speedWave = document.getElementById('speedWave');

const rotInput = document.getElementById('rotSpeed');
const speedInput = document.getElementById('ballSpeed');

// Modal elements
const resultModal = document.getElementById('resultModal');
const winnerEmoji = document.getElementById('winnerEmoji');
const winnerName = document.getElementById('winnerName');
const totalTime = document.getElementById('totalTime');
const totalRounds = document.getElementById('totalRounds');
const totalParticipants = document.getElementById('totalParticipants');

// Config panel elements
const configPanel = document.getElementById('configPanel');
const cycleOffBtn = document.getElementById('cycleOffBtn');
const cycleOnBtn = document.getElementById('cycleOnBtn');
const fastSpeed = document.getElementById('fastSpeed');
const fastSpeedValue = document.getElementById('fastSpeedValue');
const fastDuration = document.getElementById('fastDuration');
const fastDurationValue = document.getElementById('fastDurationValue');
const slowSpeed = document.getElementById('slowSpeed');
const slowSpeedValue = document.getElementById('slowSpeedValue');
const slowDuration = document.getElementById('slowDuration');
const slowDurationValue = document.getElementById('slowDurationValue');
const normalSpeed = document.getElementById('normalSpeed');
const normalSpeedValue = document.getElementById('normalSpeedValue');
const cycleStatus = document.getElementById('cycleStatus');
const cycleCount = document.getElementById('cycleCount');
const currentCycleMode = document.getElementById('currentCycleMode');
const cycleTimeRemaining = document.getElementById('cycleTimeRemaining');

let isMuted = localStorage.getItem('gameMuted') === 'true';
let reduceMotion = localStorage.getItem('reduceMotion') === 'true';

// Helper to get active language key ('en' or 'id')
function getLangKey() {
    return (window.currentLanguage || 'id').toLowerCase();
}

function getActiveTranslations() {
    const key = getLangKey();
    return window.TRANSLATIONS[key] || window.TRANSLATIONS['id'];
}

function toggleLanguage() {
    if (typeof window.toggleLanguage === 'function') {
        window.toggleLanguage();
    }
}

function toggleAudio() {
    isMuted = !isMuted;
    localStorage.setItem('gameMuted', isMuted);
    updateAudioButton();
    if (isMuted) {
        if (audioCtx && audioCtx.state === 'running') {
            audioCtx.suspend();
        }
    } else {
        initAudio();
        if (audioCtx && audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    }
}

function updateAudioButton() {
    const audioToggleBtn = document.getElementById('audioToggleBtn');
    const audioIcon = document.getElementById('audioIcon');
    const isEn = getLangKey() === 'en';
    if (audioIcon) {
        audioIcon.textContent = isMuted ? '🔇' : '🔊';
    }
    if (audioToggleBtn) {
        audioToggleBtn.title = isMuted ? 
            (isEn ? 'Unmute (M)' : 'Aktifkan Suara (M)') : 
            (isEn ? 'Mute (M)' : 'Senyap (M)');
    }
}

function togglePause() {
    if (gameCompleted) return;
    gamePaused = !gamePaused;
    updatePauseButton();
    if (!gamePaused) {
        draw();
    }
}

function updatePauseButton() {
    const pauseIcon = document.getElementById('pauseIcon');
    const pauseToggleBtn = document.getElementById('pauseToggleBtn');
    const isEn = getLangKey() === 'en';
    if (pauseIcon) {
        pauseIcon.textContent = gamePaused ? '▶️' : '⏸️';
    }
    if (pauseToggleBtn) {
        pauseToggleBtn.title = gamePaused ?
            (isEn ? 'Resume (Space)' : 'Lanjutkan (Spasi)') :
            (isEn ? 'Pause (Space)' : 'Jeda (Spasi)');
    }
}

function toggleReduceMotion(checked) {
    reduceMotion = checked;
    localStorage.setItem('reduceMotion', reduceMotion);
    
    // Sync checkbox checked state
    const checkbox = document.getElementById('reduceMotionCheckbox');
    if (checkbox) checkbox.checked = reduceMotion;
    
    if (reduceMotion) {
        document.body.classList.add('reduce-motion');
        stopModalConfetti();
    } else {
        document.body.classList.remove('reduce-motion');
        if (resultModal && resultModal.classList.contains('active')) {
            initModalConfetti();
        }
    }
}

function updateLabelsAndSliders() {
    const isEn = getLangKey() === 'en';
    const secondText = isEn ? ' sec' : ' detik';
    
    // Slider display texts
    if (fastDurationValue) fastDurationValue.textContent = fastDuration_config + secondText;
    if (slowDurationValue) slowDurationValue.textContent = slowDuration_config + secondText;
    
    // Cycle status
    if (cycleStatus) {
        if (speedCycleActive) {
            cycleStatus.textContent = isEn ? 'Active' : 'Aktif';
            cycleStatus.className = "text-green-400 font-bold";
        } else {
            cycleStatus.textContent = isEn ? 'Disabled' : 'Nonaktif';
            cycleStatus.className = "text-slate-400 font-bold";
        }
    }
    
    // Current cycle mode
    if (currentCycleMode) {
        if (cyclePhase === 'normal') {
            currentCycleMode.textContent = isEn ? 'Normal' : 'Normal';
        } else if (cyclePhase === 'fast') {
            currentCycleMode.textContent = isEn ? 'Fast' : 'Cepat';
        } else if (cyclePhase === 'slow') {
            currentCycleMode.textContent = isEn ? 'Slow' : 'Lambat';
        }
    }
}

function updateDatabaseIndicator() {
    const dbStatusIndicator = document.getElementById('dbStatusIndicator');
    if (!dbStatusIndicator) return;
    
    const isOffline = window.gameDB ? window.gameDB.isOffline : true;
    const isEn = getLangKey() === 'en';
    
    if (isOffline) {
        dbStatusIndicator.className = "flex items-center gap-1.5 px-2 py-1 rounded-lg bg-yellow-500/10 border border-yellow-500/20 text-xs font-semibold text-yellow-400 transition-all duration-300";
        dbStatusIndicator.querySelector('span:not(.w-2)').textContent = isEn ? "Local 💾" : "Lokal 💾";
        dbStatusIndicator.querySelector('span.w-2').className = "w-2 h-2 rounded-full bg-yellow-500 animate-pulse";
    } else {
        dbStatusIndicator.className = "flex items-center gap-1.5 px-2 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/20 text-xs font-semibold text-emerald-400 transition-all duration-300 shadow-[0_0_10px_rgba(16,185,129,0.2)]";
        dbStatusIndicator.querySelector('span:not(.w-2)').textContent = isEn ? "Online 🟢" : "Online 🟢";
        dbStatusIndicator.querySelector('span.w-2').className = "w-2 h-2 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_8px_#10b981]";
    }
}

// --- Confetti Modal system ---
let confettiCanvas = null;
let confettiCtx = null;
let confettiParticles = [];
let confettiAnimation = null;
let confettiActive = false;

function initModalConfetti() {
    if (reduceMotion) return; // Skip if reduce motion is active
    
    confettiCanvas = document.getElementById('modalConfettiCanvas');
    if (!confettiCanvas) return;
    
    confettiCtx = confettiCanvas.getContext('2d');
    confettiActive = true;
    
    const parent = confettiCanvas.parentElement;
    confettiCanvas.width = parent.clientWidth;
    confettiCanvas.height = parent.clientHeight;
    
    confettiParticles = [];
    for (let i = 0; i < 150; i++) {
        confettiParticles.push(createConfettiParticle(confettiCanvas.width, confettiCanvas.height));
    }
    
    if (confettiAnimation) cancelAnimationFrame(confettiAnimation);
    confettiLoop();
}

function createConfettiParticle(width, height) {
    const colors = ['#f43f5e', '#ec4899', '#d946ef', '#a855f7', '#8b5cf6', '#6366f1', '#3b82f6', '#0ea5e9', '#06b6d4', '#14b8a6', '#10b981', '#22c55e', '#84cc16', '#eab308', '#f97316', '#ef4444'];
    return {
        x: Math.random() * width,
        y: Math.random() * -height,
        vx: (Math.random() - 0.5) * 6,
        vy: Math.random() * 4 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: Math.random() * 6 + 4,
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10
    };
}

function confettiLoop() {
    if (!confettiActive || reduceMotion) {
        if (confettiCtx && confettiCanvas) {
            confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
        }
        return;
    }
    
    confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    
    confettiParticles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        
        confettiCtx.save();
        confettiCtx.translate(p.x, p.y);
        confettiCtx.rotate(p.rotation * Math.PI / 180);
        confettiCtx.fillStyle = p.color;
        confettiCtx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        confettiCtx.restore();
        
        if (p.y > confettiCanvas.height) {
            p.y = Math.random() * -20;
            p.x = Math.random() * confettiCanvas.width;
            p.vx = (Math.random() - 0.5) * 6;
            p.vy = Math.random() * 4 + 4;
        }
    });
    
    confettiAnimation = requestAnimationFrame(confettiLoop);
}

function stopModalConfetti() {
    confettiActive = false;
    if (confettiAnimation) {
        cancelAnimationFrame(confettiAnimation);
        confettiAnimation = null;
    }
    if (confettiCtx && confettiCanvas) {
        confettiCtx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
    }
}

// Global Keyboard Shortcuts
window.addEventListener('keydown', (e) => {
    if (e.code === 'Space') {
        e.preventDefault();
        togglePause();
    }
    if (e.key === 'm' || e.key === 'M') {
        e.preventDefault();
        toggleAudio();
    }
    if (e.key === 'l' || e.key === 'L') {
        e.preventDefault();
        toggleLanguage();
    }
});

// Game variables
let width, height, centerX, centerY, radius = 100;
let gapAngle = 0;
let animationFrame;
let gameTime = 0;
let timerInterval;

// Game state
let selectedContestants = [];
let selectedMap = null;
let balls = [];
let particles = [];
let escapedOrder = [];
let roundHistory = [];
let currentRoundNum = 1;
let totalEscapedCount = 0;
let gameMode = 'once';
let maxRounds = 1;
let audioCtx = null;
let colorCycle = 0;
let gamePaused = false;
let gameCompleted = false;

// Session data
let currentSessionId = null;
let currentSessionCode = null;

// Speed management
let currentSpeed = 6;
let baseSpeed = 6;
let speedChangeTimeout = null;

// Speed cycle variables
let speedCycleActive = false;
let cycleInterval = null;
let cyclePhase = 'normal'; // 'normal', 'fast', 'slow'
let cyclePhaseTimeLeft = 0;
let cyclePhaseDuration = 0;
let cycleCounter = 0;

// Speed cycle config
let fastSpeedValue_config = 10;
let fastDuration_config = 3;
let slowSpeedValue_config = 3;
let slowDuration_config = 2;
let normalSpeedValue_config = 6;

// ==================== DATABASE FUNCTIONS ====================
async function updateGameResult() {
    if (!currentSessionId || escapedOrder.length === 0) return;
    
    try {
        await gameDB.updateGameResult(
            currentSessionId, 
            currentRoundNum, 
            escapedOrder, 
            gameTime
        );
        
        console.log('✅ Game result saved to database');
        
    } catch (error) {
        console.error('Error saving game result:', error);
    }
}

async function loadSessionFromCode(sessionCode) {
    try {
        const { data: session, error } = await supabase
            .from('game_sessions')
            .select('*, session_contestants(*)')
            .eq('session_code', sessionCode)
            .single();
        
        if (error) throw error;
        
        if (session) {
            selectedMap = session.map_data;
            gameMode = session.mode;
            selectedContestants = session.session_contestants.map(c => c.contestant_data);
            currentSessionId = session.id;
            currentSessionCode = session.session_code;
            
            // Update session status
            await supabase
                .from('game_sessions')
                .update({ status: 'playing' })
                .eq('id', session.id);
            
            const trans = getActiveTranslations();
            const joinedMsg = trans.toastJoinedSession || 'Bergabung dengan sesi: ';
            showToast(joinedMsg + sessionCode, 'success');
            return true;
        }
        return false;
        
    } catch (error) {
        console.error('Error loading session:', error);
        return false;
    }
}

// ==================== LOAD DATA ====================
async function loadGameData() {
    try {
        // Cek session code dari URL
        const urlParams = new URLSearchParams(window.location.search);
        const sessionCode = urlParams.get('session');
        
        if (sessionCode) {
            // Load dari database
            const success = await loadSessionFromCode(sessionCode);
            if (!success) {
                const trans = getActiveTranslations();
                const notFoundMsg = trans.toastSessionNotFound || 'Sesi tidak ditemukan, menggunakan mode offline';
                showToast(notFoundMsg, 'error');
                loadFromLocalStorage();
            }
        } else {
            // Load dari localStorage
            loadFromLocalStorage();
        }
        
    } catch (e) {
        console.error('Error loading game data:', e);
        loadFromLocalStorage();
    }
    
    // Set mode display
    const isEn = getLangKey() === 'en';
    const trans = getActiveTranslations();
    if (gameMode === 'once') {
        modeDisplay.textContent = trans['once'] || (isEn ? 'Once' : 'Sekali');
        maxRounds = 1;
    } else if (gameMode === 'loop') {
        modeDisplay.textContent = 'Loop';
        maxRounds = Infinity;
    } else if (gameMode === 'competitive') {
        modeDisplay.textContent = trans['competitive'] || (isEn ? 'Competitive' : 'Kompetitif');
        maxRounds = 3;
    }
    
    // Set current speed from slider
    currentSpeed = parseInt(speedInput.value);
    baseSpeed = currentSpeed;
    speedValue.textContent = currentSpeed;
    
    // Update map info
    updateMapInfo();
    
    // Check if no contestants
    if (selectedContestants.length === 0) {
        console.log('⚠️ Tidak ada kontestan, kembali ke start.html');
        const noContestantsMsg = trans.toastNoContestants || (isEn ? 'No contestants selected!' : 'Tidak ada kontestan dipilih!');
        showToast(noContestantsMsg, 'error');
        setTimeout(() => {
            window.location.href = 'start.html';
        }, 2000);
    }
}

function loadFromLocalStorage() {
    const savedContestants = localStorage.getItem('selectedContestants');
    const savedMode = localStorage.getItem('gameMode');
    const savedMap = localStorage.getItem('selectedMap');
    const savedSessionId = localStorage.getItem('lastSessionId');
    const savedSessionCode = localStorage.getItem('lastSessionCode');
    
    if (savedContestants) {
        selectedContestants = JSON.parse(savedContestants);
        console.log('✅ Kontestan dimuat dari localStorage:', selectedContestants.length);
    }
    
    if (savedMode) {
        gameMode = savedMode;
    }
    
    if (savedMap) {
        selectedMap = JSON.parse(savedMap);
    } else {
        selectedMap = {
            id: 'classic',
            name: 'Classic Arena',
            description: 'Arena standar dengan celah yang bergerak',
            icon: '⚪',
            color: '#4f46e5',
            background: 'radial-gradient(circle, #1e293b 0%, #0f172a 100%)',
            gapSize: 0.35,
            wallColor: '#6366f1',
            shadowColor: 'rgba(99, 102, 241, 0.4)',
            difficulty: 'Normal',
            speed: 1.0,
            isDual: false,
            isChaos: false,
            isFrozen: false,
            isRainbow: false
        };
    }
    
    if (savedSessionId) {
        currentSessionId = savedSessionId;
    }
    
    if (savedSessionCode) {
        currentSessionCode = savedSessionCode;
    }
}

// ========== SPEED CYCLE FUNCTIONS ==========

function initSpeedCycleControls() {
    // Fast speed slider
    fastSpeed.addEventListener('input', (e) => {
        fastSpeedValue_config = parseInt(e.target.value);
        fastSpeedValue.textContent = fastSpeedValue_config;
    });
    
    // Fast duration slider
    fastDuration.addEventListener('input', (e) => {
        fastDuration_config = parseInt(e.target.value);
        updateLabelsAndSliders();
    });
    
    // Slow speed slider
    slowSpeed.addEventListener('input', (e) => {
        slowSpeedValue_config = parseInt(e.target.value);
        slowSpeedValue.textContent = slowSpeedValue_config;
    });
    
    // Slow duration slider
    slowDuration.addEventListener('input', (e) => {
        slowDuration_config = parseInt(e.target.value);
        updateLabelsAndSliders();
    });
    
    // Normal speed slider
    normalSpeed.addEventListener('input', (e) => {
        normalSpeedValue_config = parseInt(e.target.value);
        normalSpeedValue.textContent = normalSpeedValue_config;
        if (!speedCycleActive) {
            currentSpeed = normalSpeedValue_config;
            baseSpeed = normalSpeedValue_config;
            speedInput.value = normalSpeedValue_config;
            speedValue.textContent = normalSpeedValue_config;
            updateAllBallsSpeed(currentSpeed);
        }
    });
    
    // Cycle off button
    cycleOffBtn.addEventListener('click', () => {
        stopSpeedCycle();
        cycleOffBtn.classList.add('bg-indigo-600');
        cycleOffBtn.classList.remove('bg-slate-700');
        cycleOnBtn.classList.remove('bg-indigo-600');
        cycleOnBtn.classList.add('bg-slate-700');
        
        // Reset to normal speed
        currentSpeed = normalSpeedValue_config;
        baseSpeed = normalSpeedValue_config;
        speedInput.value = normalSpeedValue_config;
        speedValue.textContent = normalSpeedValue_config;
        updateAllBallsSpeed(currentSpeed);
        
        updateLabelsAndSliders();
        
        const isEn = getLangKey() === 'en';
        const toastMsg = isEn ? 'Speed cycle disabled' : 'Siklus kecepatan dimatikan';
        showToast(toastMsg, 'info');
    });
    
    // Cycle on button
    cycleOnBtn.addEventListener('click', () => {
        startSpeedCycle();
        cycleOnBtn.classList.add('bg-indigo-600');
        cycleOnBtn.classList.remove('bg-slate-700');
        cycleOffBtn.classList.remove('bg-indigo-600');
        cycleOffBtn.classList.add('bg-slate-700');
        
        updateLabelsAndSliders();
        
        const isEn = getLangKey() === 'en';
        const toastMsg = isEn ? 'Speed cycle enabled' : 'Siklus kecepatan diaktifkan';
        showToast(toastMsg, 'success');
    });
    
    // Set initial values
    fastSpeedValue.textContent = fastSpeedValue_config;
    slowSpeedValue.textContent = slowSpeedValue_config;
    normalSpeedValue.textContent = normalSpeedValue_config;
    updateLabelsAndSliders();
}

function startSpeedCycle() {
    if (speedCycleActive) return;
    
    speedCycleActive = true;
    cycleCounter = 0;
    cyclePhase = 'normal';
    cyclePhaseTimeLeft = 0;
    
    // Clear any existing interval
    if (cycleInterval) {
        clearInterval(cycleInterval);
    }
    
    // Start cycle
    nextCyclePhase();
    
    // Update cycle every second
    cycleInterval = setInterval(() => {
        if (gamePaused || gameCompleted) return;
        
        cyclePhaseTimeLeft--;
        cycleTimeRemaining.textContent = cyclePhaseTimeLeft + 's';
        
        if (cyclePhaseTimeLeft <= 0) {
            nextCyclePhase();
        }
    }, 1000);
}

function stopSpeedCycle() {
    speedCycleActive = false;
    if (cycleInterval) {
        clearInterval(cycleInterval);
        cycleInterval = null;
    }
    cyclePhase = 'normal';
    cyclePhaseTimeLeft = 0;
    cycleCount.textContent = '0';
    currentCycleMode.textContent = 'Normal';
    cycleTimeRemaining.textContent = '0s';
}

function nextCyclePhase() {
    if (!speedCycleActive) return;
    
    cycleCounter++;
    cycleCount.textContent = cycleCounter;
    
    // Cycle through phases: normal -> fast -> normal -> slow -> repeat
    if (cyclePhase === 'normal') {
        // Randomly choose fast or slow
        if (Math.random() > 0.5) {
            cyclePhase = 'fast';
            currentSpeed = fastSpeedValue_config;
            cyclePhaseDuration = fastDuration_config;
            currentCycleMode.textContent = 'Cepat ⚡';
            speedIndicatorIcon.innerHTML = '⚡';
            showSpeedChange('Cepat!', fastSpeedValue_config);
            createSpeedWave('fast');
        } else {
            cyclePhase = 'slow';
            currentSpeed = slowSpeedValue_config;
            cyclePhaseDuration = slowDuration_config;
            currentCycleMode.textContent = 'Lambat 🐢';
            speedIndicatorIcon.innerHTML = '🐢';
            showSpeedChange('Lambat!', slowSpeedValue_config);
            createSpeedWave('slow');
        }
    } else {
        cyclePhase = 'normal';
        currentSpeed = normalSpeedValue_config;
        cyclePhaseDuration = Math.floor((fastDuration_config + slowDuration_config) / 2);
        currentCycleMode.textContent = 'Normal ⚪';
        speedIndicatorIcon.innerHTML = '⚪';
        showSpeedChange('Normal', normalSpeedValue_config);
        createSpeedWave('normal');
    }
    
    cyclePhaseTimeLeft = cyclePhaseDuration;
    cycleTimeRemaining.textContent = cyclePhaseTimeLeft + 's';
    
    // Update actual speed
    speedValue.textContent = currentSpeed;
    updateAllBallsSpeed(currentSpeed);
    
    // Update manual slider to match
    speedInput.value = currentSpeed;
}

function showSpeedChange(mode, speed) {
    speedIndicator.classList.remove('hidden');
    speedIndicator.innerHTML = `<span>${mode} ${speed}</span>`;
    
    if (speedChangeTimeout) {
        clearTimeout(speedChangeTimeout);
    }
    
    speedChangeTimeout = setTimeout(() => {
        speedIndicator.classList.add('hidden');
    }, 1500);
}

function createSpeedWave(type) {
    speedWave.classList.remove('hidden');
    speedWave.style.background = type === 'fast' ? 'rgba(239, 68, 68, 0.3)' : 
                                type === 'slow' ? 'rgba(16, 185, 129, 0.3)' : 
                                'rgba(79, 70, 229, 0.3)';
    
    setTimeout(() => {
        speedWave.classList.add('hidden');
    }, 1000);
}

// ========== EXISTING SPEED FUNCTIONS ==========

function updateAllBallsSpeed(newSpeed) {
    balls.forEach(ball => {
        if (!ball.escaped) {
            const currentV = Math.sqrt(ball.vx * ball.vx + ball.vy * ball.vy);
            if (currentV > 0) {
                const ratio = newSpeed / currentV;
                ball.vx *= ratio;
                ball.vy *= ratio;
            } else {
                ball.vx = (Math.random() - 0.5) * newSpeed;
                ball.vy = (Math.random() - 0.5) * newSpeed;
            }
        }
    });
}

function resetBalls() {
    if (speedCycleActive) {
        currentSpeed = normalSpeedValue_config;
        cyclePhase = 'normal';
        cyclePhaseTimeLeft = 0;
        currentCycleMode.textContent = 'Normal';
    } else {
        currentSpeed = parseInt(speedInput.value);
    }
    
    speedValue.textContent = currentSpeed;
    
    balls = selectedContestants.map((contestant) => ({
        ...contestant,
        x: centerX + (Math.random() - 0.5) * (radius * 0.8),
        y: centerY + (Math.random() - 0.5) * (radius * 0.8),
        vx: (Math.random() - 0.5) * currentSpeed,
        vy: (Math.random() - 0.5) * currentSpeed,
        r: 18,
        escaped: false,
        trail: []
    }));
    
    resolveOverlaps();
}

// Event listener untuk speed slider manual
speedInput.addEventListener('input', (e) => {
    if (speedCycleActive) {
        stopSpeedCycle();
        cycleOffBtn.classList.add('bg-indigo-600');
        cycleOffBtn.classList.remove('bg-slate-700');
        cycleOnBtn.classList.remove('bg-indigo-600');
        cycleOnBtn.classList.add('bg-slate-700');
        updateLabelsAndSliders();
        
        const isEn = getLangKey() === 'en';
        const toastMsg = isEn ? 'Cycle disabled (manual control)' : 'Siklus dimatikan (manual control)';
        showToast(toastMsg, 'info');
    }
    
    const newSpeed = parseInt(e.target.value);
    currentSpeed = newSpeed;
    baseSpeed = newSpeed;
    speedValue.textContent = newSpeed;
    
    speedIndicator.classList.remove('hidden');
    updateAllBallsSpeed(newSpeed);
    
    if (speedChangeTimeout) {
        clearTimeout(speedChangeTimeout);
    }
    
    speedChangeTimeout = setTimeout(() => {
        speedIndicator.classList.add('hidden');
    }, 1500);
    
    playSound(200 + newSpeed * 20, 'sine', 0.05);
});

// Toggle config panel
window.toggleConfigPanel = function() {
    configPanel.classList.toggle('minimized');
};

// Helper Functions
function showToast(message, type = 'info') {
    toastMessage.textContent = message;
    toast.classList.remove('hidden');
    setTimeout(() => {
        toast.classList.add('hidden');
    }, 3000);
}

function updateMapInfo() {
    if (!selectedMap) return;
    
    mapInfo.innerHTML = `
        <span class="text-xl">${selectedMap.icon}</span>
        <span class="font-bold">${window.t(selectedMap.name)}</span>
    `;
    
    mapDifficulty.textContent = window.t(selectedMap.difficulty);
    mapDifficulty.className = `difficulty-badge difficulty-${selectedMap.difficulty.toLowerCase()}`;
    
    document.documentElement.style.setProperty('--shadow-color', selectedMap.shadowColor);
}

// Timer
function startTimer() {
    gameTime = 0;
    if (timerInterval) clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (!gamePaused && !gameCompleted) {
            gameTime++;
            const minutes = Math.floor(gameTime / 60);
            const seconds = gameTime % 60;
            timer.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
            
            // Update speed timer display
            if (speedCycleActive) {
                speedTimer.textContent = `⚡ ${cyclePhaseTimeLeft}s`;
                speedTimer.className = cyclePhase === 'fast' ? 'font-mono text-xs text-red-400' :
                                      cyclePhase === 'slow' ? 'font-mono text-xs text-green-400' :
                                      'font-mono text-xs text-indigo-400';
            } else {
                speedTimer.textContent = '⚡ --';
            }
        }
    }, 1000);
}

// Audio
function initAudio() {
    try {
        if (!audioCtx) {
            audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
        if (audioCtx.state === 'suspended') {
            audioCtx.resume();
        }
    } catch (e) {
        console.log('Audio not supported');
    }
}

function playSound(freq, type = 'sine', duration = 0.1) {
    try {
        if (isMuted || !audioCtx || audioCtx.state !== 'running') return;
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + duration);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start();
        osc.stop(audioCtx.currentTime + duration);
    } catch (e) { }
}

// Particles
function createParticles(x, y, count = 20) {
    if (reduceMotion) {
        count = Math.floor(count / 5); // Reduce particles by 80% for motion accessibility
    }
    if (count <= 0) return;
    for (let i = 0; i < count; i++) {
        particles.push({
            x, y,
            vx: (Math.random() - 0.5) * 12,
            vy: (Math.random() - 0.5) * 12,
            life: 1.0,
            size: Math.random() * 4 + 1,
            color: selectedMap?.color || '#4f46e5'
        });
    }
}

function createCelebrationParticles() {
    if (reduceMotion) return; // Skip entirely for motion accessibility
    for (let i = 0; i < 50; i++) {
        particles.push({
            x: centerX + (Math.random() - 0.5) * radius * 2,
            y: centerY + (Math.random() - 0.5) * radius * 2,
            vx: (Math.random() - 0.5) * 10,
            vy: (Math.random() - 0.5) * 10,
            life: 1.0,
            size: Math.random() * 6 + 2,
            color: `hsl(${Math.random() * 360}, 100%, 60%)`
        });
    }
}

// Counters
function updateCounters() {
    const escaped = balls.filter(b => b.escaped).length;
    const remaining = balls.length - escaped;
    contestantCounter.textContent = `${escaped}/${balls.length}`;
    remainingCount.textContent = remaining;
    totalEscaped.textContent = totalEscapedCount;
}

// History
function saveRoundToHistory() {
    if (escapedOrder.length === 0) return;
    
    roundHistory.push({
        round: currentRoundNum,
        contestants: [...escapedOrder]
    });
    
    roundCounter.textContent = roundHistory.length;
    historyPanel.classList.remove('hidden');
    
    updateHistoryBoard();
}

function updateHistoryBoard() {
    historyBoard.innerHTML = '';
    const recentHistory = roundHistory.slice(-5).reverse();
    
    recentHistory.forEach(round => {
        const roundDiv = document.createElement('li');
        roundDiv.className = "glass-dark p-2 rounded-lg mb-2 animate-float";
        
        const roundTitle = document.createElement('div');
        roundTitle.className = "text-[10px] font-bold text-purple-400 mb-1";
        roundTitle.textContent = `Round ${round.round}`;
        roundDiv.appendChild(roundTitle);
        
        const emojisDiv = document.createElement('div');
        emojisDiv.className = "flex flex-wrap gap-1";
        
        round.contestants.forEach((contestant, index) => {
            const emojiSpan = document.createElement('span');
            emojiSpan.className = "text-lg relative group cursor-help";
            emojiSpan.innerHTML = contestant.displayEmoji || contestant.emoji || contestant.flag || '🟢';
            
            const tooltip = document.createElement('span');
            tooltip.className = "absolute bottom-full left-1/2 transform -translate-x-1/2 mb-1 px-2 py-1 bg-slate-900 text-[8px] rounded opacity-0 group-hover:opacity-100 transition whitespace-nowrap z-40";
            tooltip.textContent = `${index + 1}. ${contestant.name}`;
            emojiSpan.appendChild(tooltip);
            
            emojisDiv.appendChild(emojiSpan);
        });
        
        roundDiv.appendChild(emojisDiv);
        historyBoard.appendChild(roundDiv);
    });
}

// Round Management
function nextRound() {
    if (gameCompleted) return;
    
    saveRoundToHistory();
    
    escapedOrder = [];
    currentRoundNum++;
    
    // Reset balls
    resetBalls();
    
    // Update UI
    const isEn = getLangKey() === 'en';
    const trans = getActiveTranslations();
    const newRoundText = trans.roundStartedText || 'New round starting...';
    leaderboardEl.innerHTML = `<li class="text-slate-500 italic animate-pulse-slow">${newRoundText}</li>`;
    
    const roundText = trans.round || 'Round';
    currentRound.textContent = `${roundText} ${currentRoundNum}`;
    updateCounters();
    
    nextRoundBtn.classList.add('hidden');
    
    // Celebration
    createCelebrationParticles();
    playSound(400, 'sine', 0.3);
    
    const startTemplate = trans.toastRoundStarted || "Round {num} started!";
    showToast(startTemplate.replace('{num}', currentRoundNum), 'success');
}

function checkRoundComplete() {
    const remainingBalls = balls.filter(b => !b.escaped).length;
    
    if (remainingBalls === 0 && !gameCompleted) {
        const trans = getActiveTranslations();
        if (gameMode === 'loop') {
            const loopTemplate = trans.toastRoundCompleteNew || "Round {num} complete! Starting new round...";
            showToast(loopTemplate.replace('{num}', currentRoundNum), 'info');
            setTimeout(() => {
                nextRound();
            }, 2000);
        } else if (gameMode === 'competitive' && currentRoundNum < maxRounds) {
            nextRoundBtn.classList.remove('hidden');
            createCelebrationParticles();
            playSound(800, 'sine', 0.5);
            const compTemplate = trans.toastRoundCompleteNext || "Round {num} complete! Click for next round";
            showToast(compTemplate.replace('{num}', currentRoundNum), 'success');
        } else {
            // Game complete
            gameCompleted = true;
            
            if (currentSessionId) {
                updateGameResult();
            }
            
            stopSpeedCycle();
            createCelebrationParticles();
            playSound(1000, 'sine', 0.8);
            
            // Tampilkan modal hasil
            showResultModal();
            
            const summary = document.createElement('li');
            summary.className = "text-center text-indigo-400 font-bold mt-2 pt-2 border-t border-white/10 animate-pulse-slow";
            summary.innerHTML = `🏆 Permainan Selesai! 🏆`;
            leaderboardEl.appendChild(summary);
        }
    }
}

// Modal functions
function showResultModal() {
    if (escapedOrder.length > 0) {
        const winner = escapedOrder[0];
        winnerEmoji.textContent = winner.displayEmoji || winner.emoji || winner.flag || '🏆';
        winnerName.textContent = winner.name;
    }
    
    const minutes = Math.floor(gameTime / 60);
    const seconds = gameTime % 60;
    totalTime.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
    
    totalRounds.textContent = currentRoundNum;
    totalParticipants.textContent = selectedContestants.length;
    
    resultModal.classList.add('active');
    initModalConfetti();
}

function closeResultModal() {
    resultModal.classList.remove('active');
    stopModalConfetti();
}

function shareToWhatsApp() {
    const winner = escapedOrder[0];
    const isEn = getLangKey() === 'en';
    
    const title = isEn ? '🎮 *Escape Challenge Results* 🎮' : '🎮 *Hasil Permainan Escape Challenge* 🎮';
    const winnerLabel = isEn ? '*Winner:*' : '*Pemenang:*';
    const timeLabel = isEn ? '*Time:*' : '*Waktu:*';
    const roundLabel = isEn ? '*Round:*' : '*Putaran:*';
    const contestantsLabel = isEn ? '*Total Contestants:*' : '*Total Kontestan:*';
    const orderLabel = isEn ? '*Escape Order:*' : '*Urutan Keluar:*';
    
    const text = `${title}\n\n` +
                `🏆 ${winnerLabel} ${winner.name} ${winner.displayEmoji || winner.emoji || winner.flag}\n` +
                `⏱️ ${timeLabel} ${totalTime.textContent}\n` +
                `🔄 ${roundLabel} ${currentRoundNum}\n` +
                `👥 ${contestantsLabel} ${selectedContestants.length}\n\n` +
                `🌟 ${orderLabel}\n` +
                escapedOrder.map((c, i) => `${i+1}. ${c.name} ${c.displayEmoji || c.emoji || c.flag}`).join('\n');
    
    window.open(`https://wa.me/?text=${encodeURIComponent(text)}`, '_blank');
}

// Physics
function resolveOverlaps() {
    for (let i = 0; i < 30; i++) {
        for (let a = 0; a < balls.length; a++) {
            for (let b = a + 1; b < balls.length; b++) {
                let dx = balls[b].x - balls[a].x;
                let dy = balls[b].y - balls[a].y;
                let distance = Math.sqrt(dx * dx + dy * dy);
                let minDistance = balls[a].r + balls[b].r;
                
                if (distance < minDistance) {
                    if (distance === 0) {
                        balls[a].x += (Math.random() - 0.5) * 2;
                        balls[a].y += (Math.random() - 0.5) * 2;
                        continue;
                    }
                    
                    let overlap = minDistance - distance;
                    let nx = dx / distance;
                    let ny = dy / distance;
                    
                    balls[a].x -= nx * (overlap / 2);
                    balls[a].y -= ny * (overlap / 2);
                    balls[b].x += nx * (overlap / 2);
                    balls[b].y += ny * (overlap / 2);
                }
            }
        }
    }
}

// Initialize game
function init() {
    if (animationFrame) {
        cancelAnimationFrame(animationFrame);
    }

    width = Math.max(Math.min(window.innerWidth * 0.9, 500), 200);
    height = width;
    canvas.width = width;
    canvas.height = height;
    centerX = width / 2;
    centerY = height / 2;
    radius = Math.max((width / 2) - 30, 50);

    if (selectedContestants.length === 0) {
        console.log('Tidak ada kontestan, kembali ke start');
        window.location.href = 'start.html';
        return;
    }

    gameCompleted = false;
    gamePaused = false;
    particles = [];
    escapedOrder = [];
    totalEscapedCount = 0;
    
    resetBalls();
    updateCounters();
    
    startTimer();
    
    draw();
}

// Drawing
function draw() {
    if (gamePaused) {
        animationFrame = requestAnimationFrame(draw);
        return;
    }

    ctx.clearRect(0, 0, width, height);
    
    // Set canvas background
    if (selectedMap) {
        canvas.style.background = selectedMap.background;
    }
    
    // Update rainbow color
    if (selectedMap && selectedMap.isRainbow) {
        colorCycle = (colorCycle + 0.005) % 1;
        const hue = colorCycle * 360;
        selectedMap.color = `hsl(${hue}, 100%, 60%)`;
        selectedMap.wallColor = selectedMap.color;
        selectedMap.shadowColor = `hsla(${hue}, 100%, 60%, 0.4)`;
    }
    
    // Draw outer circle
    if (radius > 0 && selectedMap) {
        ctx.shadowBlur = 20;
        ctx.shadowColor = selectedMap.shadowColor;
        ctx.beginPath();
        
        if (selectedMap.isDual) {
            ctx.arc(centerX, centerY, radius, gapAngle + selectedMap.gapSize, gapAngle - selectedMap.gapSize + (Math.PI * 2));
            ctx.arc(centerX, centerY, radius, gapAngle + Math.PI + selectedMap.gapSize, gapAngle + Math.PI - selectedMap.gapSize + (Math.PI * 2));
        } else {
            ctx.arc(centerX, centerY, radius, gapAngle + selectedMap.gapSize, gapAngle - selectedMap.gapSize + (Math.PI * 2));
        }
        
        ctx.lineWidth = 12;
        ctx.strokeStyle = selectedMap.wallColor;
        ctx.lineCap = 'round';
        ctx.stroke();
        
        ctx.shadowBlur = 0;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }

    // Update particles
    particles = particles.filter(p => p.life > 0);
    particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.02;
        p.vx *= 0.98;
        p.vy *= 0.98;
        
        ctx.globalAlpha = p.life;
        ctx.fillStyle = p.color || `rgba(255, 255, 255, ${p.life})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
    });

    // Update gap angle
    if (selectedMap) {
        if (selectedMap.isChaos) {
            gapAngle += (Math.random() - 0.5) * 0.1;
        } else if (selectedMap.isFrozen) {
            // No movement
        } else {
            gapAngle += (parseInt(rotInput.value) / 180) * (selectedMap.speed || 1);
        }
    }
    
    ctx.globalAlpha = 1.0;
    
    // Draw balls
    for (let i = 0; i < balls.length; i++) {
        const ball = balls[i];
        
        if (!ball.escaped && !gameCompleted) {
            ball.x += ball.vx;
            ball.y += ball.vy;

            const dx = ball.x - centerX;
            const dy = ball.y - centerY;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist + ball.r > radius) {
                let ballAngle = Math.atan2(dy, dx);
                if (ballAngle < 0) ballAngle += Math.PI * 2;
                let currentGap = gapAngle % (Math.PI * 2);
                if (currentGap < 0) currentGap += Math.PI * 2;

                let isAtGap = false;
                
                if (selectedMap && selectedMap.isDual) {
                    const diff1 = Math.min(
                        Math.abs(ballAngle - currentGap),
                        Math.abs(ballAngle - (currentGap + Math.PI * 2)),
                        Math.abs(ballAngle - (currentGap - Math.PI * 2))
                    );
                    const diff2 = Math.min(
                        Math.abs(ballAngle - (currentGap + Math.PI)),
                        Math.abs(ballAngle - (currentGap + Math.PI * 2)),
                        Math.abs(ballAngle - (currentGap - Math.PI))
                    );
                    isAtGap = diff1 < (selectedMap.gapSize || 0.35) || diff2 < (selectedMap.gapSize || 0.35);
                } else {
                    const diff = Math.min(
                        Math.abs(ballAngle - currentGap),
                        Math.abs(ballAngle - (currentGap + Math.PI * 2)),
                        Math.abs(ballAngle - (currentGap - Math.PI * 2))
                    );
                    isAtGap = diff < (selectedMap ? selectedMap.gapSize : 0.35);
                }

                if (isAtGap) {
                    ball.escaped = true;
                    escapedOrder.push(ball);
                    totalEscapedCount++;
                    updateLeaderboard(ball);
                    createParticles(ball.x, ball.y, 30);
                    initAudio();
                    playSound(600, 'triangle', 0.2);
                    
                    updateCounters();
                    
                    if (dist > 0) {
                        ball.vx = (ball.vx * 0.5) + (dx / dist) * 5;
                        ball.vy = (ball.vy * 0.5) + (dy / dist) * 5;
                    }
                    
                    checkRoundComplete();
                } else {
                    if (dist > 0) {
                        const nx = dx / dist;
                        const ny = dy / dist;
                        const dot = ball.vx * nx + ball.vy * ny;
                        
                        if (dot > 0) {
                            ball.vx -= 1.8 * dot * nx;
                            ball.vy -= 1.8 * dot * ny;
                        }
                        
                        const overlap = (dist + ball.r) - radius;
                        ball.x -= nx * overlap;
                        ball.y -= ny * overlap;
                        
                        ball.vx += (Math.random() - 0.5) * 0.3 * (currentSpeed / 6);
                        ball.vy += (Math.random() - 0.5) * 0.3 * (currentSpeed / 6);
                        
                        playSound(120 + Math.random() * 40 * (currentSpeed / 6), 'sine', 0.03);
                    }
                }
            }

            for (let j = i + 1; j < balls.length; j++) {
                const other = balls[j];
                if (other.escaped) continue;
                
                let dx = other.x - ball.x;
                let dy = other.y - ball.y;
                let dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < ball.r + other.r && dist > 0) {
                    let nx = dx / dist;
                    let ny = dy / dist;
                    
                    let v1n = ball.vx * nx + ball.vy * ny;
                    let v2n = other.vx * nx + other.vy * ny;
                    
                    if (v1n - v2n > 0) {
                        let v1nAfter = v2n;
                        let v2nAfter = v1n;
                        
                        ball.vx += (v1nAfter - v1n) * nx;
                        ball.vy += (v1nAfter - v1n) * ny;
                        other.vx += (v2nAfter - v2n) * nx;
                        other.vy += (v2nAfter - v2n) * ny;
                    }
                    
                    let overlap = (ball.r + other.r) - dist;
                    ball.x -= nx * (overlap / 2);
                    ball.y -= ny * (overlap / 2);
                    other.x += nx * (overlap / 2);
                    other.y += ny * (overlap / 2);
                    
                    playSound(200 * (currentSpeed / 6), 'sine', 0.02);
                }
            }

            ball.trail.push({x: ball.x, y: ball.y});
            if (ball.trail.length > 10) ball.trail.shift();
        } else {
            ball.x += ball.vx;
            ball.y += ball.vy;
        }

        if (ball.trail && ball.trail.length > 0 && !ball.escaped) {
            for (let tIdx = 0; tIdx < ball.trail.length; tIdx++) {
                const t = ball.trail[tIdx];
                ctx.globalAlpha = (tIdx / ball.trail.length) * 0.2;
                ctx.font = "28px Arial";
                ctx.fillStyle = "white";
                ctx.fillText(ball.displayEmoji || ball.emoji || ball.flag || '🟢', t.x, t.y);
            }
        }

        ctx.globalAlpha = ball.escaped ? 0.3 : 1.0;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.font = "36px Arial";
        ctx.fillStyle = "white";
        
        if (!ball.escaped && !gameCompleted) {
            ctx.shadowBlur = 20;
            ctx.shadowColor = selectedMap ? selectedMap.color : '#4f46e5';
        } else {
            ctx.shadowBlur = 0;
        }
        
        ctx.fillText(ball.displayEmoji || ball.emoji || ball.flag || '🟢', ball.x, ball.y);
        ctx.shadowBlur = 0;
    }

    ctx.globalAlpha = 1.0;
    animationFrame = requestAnimationFrame(draw);
}

// Leaderboard
function updateLeaderboard(escapedBall) {
    if (!escapedBall) return;
    
    if (leaderboardEl.children.length === 1 && leaderboardEl.children[0].classList.contains('italic')) {
        leaderboardEl.innerHTML = '';
    }
    
    const li = document.createElement('li');
    li.className = "flex items-center gap-2 p-2 glass rounded-lg mb-1.5 animate-bounce";
    li.innerHTML = `<span class="font-bold text-blue-400 min-w-[28px] text-base">${escapedOrder.length}.</span>
                   <span class="text-2xl">${escapedBall.displayEmoji || escapedBall.emoji || escapedBall.flag || '🟢'}</span>
                   <span class="truncate text-sm font-medium">${escapedBall.name}</span>`;
    leaderboardEl.appendChild(li);
    
    leaderboardEl.scrollTop = leaderboardEl.scrollHeight;
    setTimeout(() => li.classList.remove('animate-bounce'), 500);
}

// Event Listeners
exitBtn.onclick = () => {
    const isEn = getLangKey() === 'en';
    const confirmMsg = isEn ? 'Exit to lobby? Current progress will be lost.' : 'Keluar ke menu utama? Progress saat ini akan hilang.';
    if (confirm(confirmMsg)) {
        gamePaused = true;
        stopSpeedCycle();
        if (timerInterval) clearInterval(timerInterval);
        window.location.href = 'start.html';
    }
};

leaderboardBtn.onclick = () => {
    window.location.href = 'leaderboard.html';
};

replayBtn.onclick = () => {
    initAudio();
    
    escapedOrder = [];
    totalEscapedCount = totalEscapedCount - (balls.filter(b => b.escaped).length);
    resetBalls();
    
    const trans = getActiveTranslations();
    const waitingText = trans.waiting || 'Waiting...';
    leaderboardEl.innerHTML = `<li class="text-slate-500 italic">${waitingText}</li>`;
    updateCounters();
    
    createCelebrationParticles();
    showToast(trans.toastPositionReset || 'Positions reset!', 'info');
};

nextRoundBtn.onclick = () => {
    nextRound();
};

window.onresize = () => {
    init();
};

window.onbeforeunload = () => {
    stopSpeedCycle();
    if (timerInterval) clearInterval(timerInterval);
};

// Initialize speed cycle controls
initSpeedCycleControls();

// Load game data and initialize
loadGameData().then(() => {
    init();
    updateLanguage();
    toggleReduceMotion(reduceMotion);
    updateDatabaseIndicator();
});

// Click on canvas to init audio
canvas.addEventListener('click', () => {
    initAudio();
});

// Expose internal functions that translations.js expects on window
window.updateAudioButton = updateAudioButton;
window.updateLabelsAndSliders = updateLabelsAndSliders;
window.updateDatabaseIndicator = updateDatabaseIndicator;
window.updateMapInfo = updateMapInfo;
