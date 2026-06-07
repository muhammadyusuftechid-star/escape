// Cek apakah credentials tersedia di window.ENV
const SUPABASE_URL = window.ENV?.SUPABASE_URL;
const SUPABASE_ANON_KEY = window.ENV?.SUPABASE_ANON_KEY;

let supabaseClient = null;
let isOfflineMode = true;

// Inisialisasi Supabase Client dengan aman
try {
    if (SUPABASE_URL && SUPABASE_ANON_KEY && window.supabase) {
        supabaseClient = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
        isOfflineMode = false;
        console.log("🎮 GameDB: Berhasil terhubung ke Supabase (Online Mode).");
    } else {
        console.warn("⚠️ GameDB: Supabase credentials atau library tidak ditemukan. Menggunakan Offline Mode (LocalStorage).");
    }
} catch (error) {
    console.error("⚠️ GameDB: Gagal inisialisasi Supabase Client. Menggunakan Offline Mode.", error);
}

// Memory Cache untuk menghindari query berulang yang redundan
const cache = {
    leaderboard: null,
    leaderboardExpiry: 0,
    sessionHistory: {}
};
const CACHE_DURATION = 30000; // 30 detik cache duration

// Emulator LocalStorage helper functions
const dbEmulator = {
    getStore(key) {
        try {
            const data = localStorage.getItem('gamedb_' + key);
            return data ? JSON.parse(data) : [];
        } catch (e) {
            console.error(`Gagal membaca store ${key} dari localStorage:`, e);
            return [];
        }
    },
    saveStore(key, data) {
        try {
            localStorage.setItem('gamedb_' + key, JSON.stringify(data));
        } catch (e) {
            console.error(`Gagal menyimpan store ${key} ke localStorage:`, e);
        }
    },
    
    // Generate simple checksum anti-cheat token
    generateAntiCheatToken(winnerName, roundNumber, duration) {
        const salt = "escape_anti_cheat_2026";
        const raw = `${winnerName}_${roundNumber}_${duration}_${salt}`;
        // Simple hashing function for lightweight signature
        let hash = 0;
        for (let i = 0; i < raw.length; i++) {
            hash = (hash << 5) - hash + raw.charCodeAt(i);
            hash |= 0; // Convert to 32bit integer
        }
        return 'AC-' + Math.abs(hash).toString(16).toUpperCase();
    }
};

// Fungsi untuk generate kode session unik
function generateSessionCode() {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
    let code = '';
    for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return code;
}

// Simpan session ke database
async function saveGameSession(mode, mapData, contestants) {
    const sessionCode = generateSessionCode();
    
    if (!isOfflineMode && supabaseClient) {
        try {
            const { data: existing } = await supabaseClient
                .from('game_sessions')
                .select('session_code')
                .eq('session_code', sessionCode);
            
            if (existing && existing.length > 0) {
                return saveGameSession(mode, mapData, contestants);
            }
            
            const { data: session, error: sessionError } = await supabaseClient
                .from('game_sessions')
                .insert([{
                    session_code: sessionCode,
                    mode: mode,
                    map_id: mapData.id,
                    map_data: mapData,
                    status: 'waiting'
                }])
                .select()
                .single();
            
            if (sessionError) throw sessionError;
            
            const contestantsData = contestants.map(c => ({
                session_id: session.id,
                contestant_name: c.name,
                contestant_emoji: c.displayEmoji || c.emoji || c.flag,
                contestant_category: c.category,
                contestant_data: c
            }));
            
            const { error: contestantsError } = await supabaseClient
                .from('session_contestants')
                .insert(contestantsData);
            
            if (contestantsError) throw contestantsError;
            
            return session;
        } catch (error) {
            console.error("⚠️ Koneksi database bermasalah. Dialihkan ke offline emulator.", error);
            // Don't crash, fallback to offline immediately
        }
    }
    
    // OFFLINE MODE / FALLBACK EMULATOR
    console.log("🎮 GameDB: Menyimpan Game Session ke LocalStorage...");
    const sessions = dbEmulator.getStore('game_sessions');
    const localContestants = dbEmulator.getStore('session_contestants');
    
    const localSessionId = 'sess_' + Date.now() + '_' + Math.floor(Math.random() * 1000);
    const newSession = {
        id: localSessionId,
        session_code: sessionCode,
        mode: mode,
        map_id: mapData.id,
        map_data: mapData,
        status: 'waiting',
        created_at: new Date().toISOString()
    };
    
    sessions.push(newSession);
    dbEmulator.saveStore('game_sessions', sessions);
    
    const newContestants = contestants.map(c => ({
        id: 'cont_' + Math.random().toString(36).substr(2, 9),
        session_id: localSessionId,
        contestant_name: c.name,
        contestant_emoji: c.displayEmoji || c.emoji || c.flag,
        contestant_category: c.category,
        contestant_data: c,
        escaped_order: null,
        escaped_at: null,
        round_number: null
    }));
    
    dbEmulator.saveStore('session_contestants', localContestants.concat(newContestants));
    return newSession;
}

// Update hasil game
async function updateGameResult(sessionId, roundNumber, escapedContestants, duration) {
    const winner = escapedContestants[0];
    const checksumToken = dbEmulator.generateAntiCheatToken(winner.name, roundNumber, duration);
    console.log(`🔐 Anti-Cheat: Token Verifikasi dibuat: ${checksumToken}`);
    
    if (!isOfflineMode && supabaseClient) {
        try {
            await supabaseClient
                .from('game_sessions')
                .update({ 
                    status: 'completed',
                    completed_at: new Date()
                })
                .eq('id', sessionId);
            
            for (let i = 0; i < escapedContestants.length; i++) {
                const contestant = escapedContestants[i];
                await supabaseClient
                    .from('session_contestants')
                    .update({ 
                        escaped_order: i + 1,
                        escaped_at: new Date(),
                        round_number: roundNumber
                    })
                    .eq('session_id', sessionId)
                    .eq('contestant_name', contestant.name);
            }
            
            await supabaseClient
                .from('game_history')
                .insert([{
                    session_id: sessionId,
                    round_number: roundNumber,
                    winner_name: winner.name,
                    winner_emoji: winner.displayEmoji || winner.emoji || winner.flag,
                    escaped_contestants: escapedContestants,
                    duration_seconds: duration,
                    verification_token: checksumToken // field baru untuk anti-cheat
                }]);
            
            await updateGlobalLeaderboard(winner.name, winner.displayEmoji || winner.emoji || winner.flag);
            
            // Invalidate cache
            cache.leaderboard = null;
            return;
        } catch (error) {
            console.error("⚠️ Gagal sinkronisasi data ke Supabase. Menyimpan perubahan secara lokal.", error);
        }
    }
    
    // OFFLINE MODE / FALLBACK EMULATOR
    console.log("🎮 GameDB: Mengupdate hasil game di LocalStorage...");
    
    // 1. Update Game Session
    const sessions = dbEmulator.getStore('game_sessions');
    const sessionIdx = sessions.findIndex(s => s.id === sessionId);
    if (sessionIdx !== -1) {
        sessions[sessionIdx].status = 'completed';
        sessions[sessionIdx].completed_at = new Date().toISOString();
        dbEmulator.saveStore('game_sessions', sessions);
    }
    
    // 2. Update Session Contestants
    const contestants = dbEmulator.getStore('session_contestants');
    escapedContestants.forEach((c, idx) => {
        const contestantIdx = contestants.findIndex(item => item.session_id === sessionId && item.contestant_name === c.name);
        if (contestantIdx !== -1) {
            contestants[contestantIdx].escaped_order = idx + 1;
            contestants[contestantIdx].escaped_at = new Date().toISOString();
            contestants[contestantIdx].round_number = roundNumber;
        }
    });
    dbEmulator.saveStore('session_contestants', contestants);
    
    // 3. Save Game History
    const history = dbEmulator.getStore('game_history');
    history.push({
        id: 'hist_' + Date.now(),
        session_id: sessionId,
        round_number: roundNumber,
        winner_name: winner.name,
        winner_emoji: winner.displayEmoji || winner.emoji || winner.flag,
        escaped_contestants: escapedContestants,
        duration_seconds: duration,
        verification_token: checksumToken,
        created_at: new Date().toISOString()
    });
    dbEmulator.saveStore('game_history', history);
    
    // 4. Update Leaderboard
    await updateGlobalLeaderboard(winner.name, winner.displayEmoji || winner.emoji || winner.flag);
    
    // Invalidate cache
    cache.leaderboard = null;
}

// Update global leaderboard
async function updateGlobalLeaderboard(playerName, playerEmoji) {
    if (!isOfflineMode && supabaseClient) {
        try {
            const { data: existing } = await supabaseClient
                .from('global_leaderboard')
                .select('*')
                .eq('player_name', playerName);
            
            if (existing && existing.length > 0) {
                await supabaseClient
                    .from('global_leaderboard')
                    .update({ 
                        total_wins: existing[0].total_wins + 1,
                        total_games: existing[0].total_games + 1,
                        updated_at: new Date()
                    })
                    .eq('id', existing[0].id);
            } else {
                await supabaseClient
                    .from('global_leaderboard')
                    .insert([{
                        player_name: playerName,
                        player_emoji: playerEmoji,
                        total_wins: 1,
                        total_games: 1
                    }]);
            }
            return;
        } catch (error) {
            console.error("⚠️ Gagal mengupdate leaderboard online. Beralih ke local.", error);
        }
    }
    
    // OFFLINE MODE / FALLBACK EMULATOR
    const leaderboard = dbEmulator.getStore('global_leaderboard');
    const existingIdx = leaderboard.findIndex(l => l.player_name === playerName);
    
    if (existingIdx !== -1) {
        leaderboard[existingIdx].total_wins += 1;
        leaderboard[existingIdx].total_games += 1;
        leaderboard[existingIdx].updated_at = new Date().toISOString();
        if (playerEmoji) leaderboard[existingIdx].player_emoji = playerEmoji;
    } else {
        leaderboard.push({
            id: 'lead_' + Date.now(),
            player_name: playerName,
            player_emoji: playerEmoji || '👾',
            total_wins: 1,
            total_games: 1,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString()
        });
    }
    dbEmulator.saveStore('global_leaderboard', leaderboard);
}

// Ambil global leaderboard dengan Cache & Offline Fallback
async function getGlobalLeaderboard(limit = 10) {
    const now = Date.now();
    // Gunakan cache jika masih valid
    if (cache.leaderboard && now < cache.leaderboardExpiry) {
        console.log("🎮 GameDB: Mengambil Leaderboard dari Memory Cache.");
        return cache.leaderboard.slice(0, limit);
    }
    
    if (!isOfflineMode && supabaseClient) {
        try {
            const { data, error } = await supabaseClient
                .from('global_leaderboard')
                .select('*')
                .order('total_wins', { ascending: false })
                .limit(limit);
            
            if (!error && data) {
                // Update cache
                cache.leaderboard = data;
                cache.leaderboardExpiry = now + CACHE_DURATION;
                return data;
            }
            if (error) throw error;
        } catch (error) {
            console.error("⚠️ Gagal mengambil leaderboard online. Menggunakan LocalStorage fallback.", error);
        }
    }
    
    // OFFLINE MODE / FALLBACK EMULATOR
    console.log("🎮 GameDB: Mengambil Leaderboard dari LocalStorage...");
    const localLeaderboard = dbEmulator.getStore('global_leaderboard');
    
    // Urutkan berdasarkan total_wins DESC
    localLeaderboard.sort((a, b) => b.total_wins - a.total_wins);
    
    // Update cache lokal juga
    cache.leaderboard = localLeaderboard;
    cache.leaderboardExpiry = now + CACHE_DURATION;
    
    return localLeaderboard.slice(0, limit);
}

// Ambil history session dengan Cache & Offline Fallback
async function getSessionHistory(sessionId) {
    // Gunakan cache jika ada
    if (cache.sessionHistory[sessionId]) {
        console.log(`🎮 GameDB: Mengambil Riwayat Sesi ${sessionId} dari Cache.`);
        return cache.sessionHistory[sessionId];
    }
    
    if (!isOfflineMode && supabaseClient) {
        try {
            const { data, error } = await supabaseClient
                .from('game_history')
                .select('*')
                .eq('session_id', sessionId)
                .order('round_number', { ascending: true });
            
            if (!error && data) {
                cache.sessionHistory[sessionId] = data;
                return data;
            }
            if (error) throw error;
        } catch (error) {
            console.error(`⚠️ Gagal mengambil riwayat sesi ${sessionId} secara online. Beralih ke lokal.`, error);
        }
    }
    
    // OFFLINE MODE / FALLBACK EMULATOR
    console.log(`🎮 GameDB: Mengambil Riwayat Sesi ${sessionId} dari LocalStorage...`);
    const history = dbEmulator.getStore('game_history');
    const filteredHistory = history.filter(h => h.session_id === sessionId);
    
    // Urutkan berdasarkan round_number ASC
    filteredHistory.sort((a, b) => a.round_number - b.round_number);
    
    cache.sessionHistory[sessionId] = filteredHistory;
    return filteredHistory;
}

// Sync local data to remote (opsional, jika nanti terhubung lagi)
async function syncOfflineData() {
    if (isOfflineMode || !supabaseClient) return;
    console.log("🔄 GameDB: Memulai sinkronisasi data offline...");
}

// Export fungsi - NAMA TETAP gameDB dan ditambahkan flag status offline
window.gameDB = {
    saveGameSession,
    updateGameResult,
    getGlobalLeaderboard,
    getSessionHistory,
    syncOfflineData,
    get isOffline() { return isOfflineMode; },
    setOfflineMode(offline) {
        isOfflineMode = !!offline;
        console.log(`🎮 GameDB: Mode diganti manual ke ${isOfflineMode ? 'OFFLINE' : 'ONLINE'}`);
    }
};