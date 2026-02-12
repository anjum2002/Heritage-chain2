import { Router } from 'express';
import { Rankings, UserRankingsTable } from '../database/models.js';
const router = Router();
// Get NFT rankings
router.get('/nfts', async (req, res) => {
    try {
        const rankings = await Rankings.getAll();
        res.json(rankings);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get user rankings
router.get('/users', async (req, res) => {
    try {
        const rankings = await UserRankingsTable.getAll();
        res.json(rankings);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Manually trigger ranking update (admin only)
router.post('/update', async (req, res) => {
    try {
        await Rankings.updateRankings();
        await UserRankingsTable.updateRankings();
        res.json({ message: 'Rankings updated successfully' });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
export default router;
//# sourceMappingURL=rankings.js.map