import cron from 'node-cron';
import { Rankings, UserRankingsTable } from '../database/models.js';
/**
 * Start the ranking update scheduler
 * Updates rankings every hour (at the start of each hour)
 */
export function startRankingScheduler() {
    // Run at the start of every hour (HH:00:00)
    const job = cron.schedule('0 * * * *', async () => {
        try {
            console.log('⏰ Running scheduled ranking update...');
            await Rankings.updateRankings();
            await UserRankingsTable.updateRankings();
            console.log('✅ Rankings updated successfully');
        }
        catch (error) {
            console.error('❌ Error updating rankings:', error);
        }
    });
    (async () => {
        try {
            console.log('🚀 Running initial ranking update...');
            await Rankings.updateRankings();
            await UserRankingsTable.updateRankings();
            console.log('✅ Initial ranking update completed');
        }
        catch (error) {
            console.error('❌ Error in initial ranking update:', error);
        }
    })();
    console.log('📅 Ranking scheduler started (updates every hour)');
}
export default {
    startRankingScheduler,
};
//# sourceMappingURL=rankingService.js.map