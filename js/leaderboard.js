// ==================== ESCAPE CHALLENGE LEADERBOARD CONTROLLER ====================

async function loadLeaderboard() {
    try {
        const data = await gameDB.getGlobalLeaderboard(20)
        const container = document.getElementById('leaderboardList')
        
        if (data.length === 0) {
            container.innerHTML = '<div class="text-center py-8 text-slate-500">Belum ada data</div>'
            return
        }
        
        container.innerHTML = data.map((player, index) => `
            <div class="glass p-4 rounded-xl flex items-center gap-4 transform hover:scale-102 transition">
                <div class="w-8 h-8 rounded-full flex items-center justify-center font-bold 
                    ${index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : 'bg-slate-700'}">
                    #${index + 1}
                </div>
                <div class="text-3xl">${player.player_emoji || '👤'}</div>
                <div class="flex-1">
                    <div class="font-bold">${player.player_name}</div>
                    <div class="text-xs text-slate-400">Bergabung: ${new Date(player.created_at).toLocaleDateString('id-ID')}</div>
                </div>
                <div class="text-right">
                    <div class="text-2xl font-bold text-indigo-400">${player.total_wins}</div>
                    <div class="text-xs text-slate-400">dari ${player.total_games} game</div>
                </div>
            </div>
        `).join('')
        
    } catch (error) {
        console.error('Error loading leaderboard:', error)
        document.getElementById('leaderboardList').innerHTML = 
            '<div class="text-center py-8 text-red-400">Gagal memuat leaderboard</div>'
    }
}

// Initial load
loadLeaderboard();

// Refresh every 30 seconds
setInterval(loadLeaderboard, 30000);
