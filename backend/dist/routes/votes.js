import { Router } from 'express';
import { Votes, UserNFTs } from '../database/models.js';
import { ApiError } from '../middleware/index.js';
const router = Router();
// Get votes for a location
router.get('/location/:locationId', async (req, res) => {
    try {
        const { locationId } = req.params;
        const votes = await Votes.getByLocation(parseInt(locationId));
        res.json(votes);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Get votes by user
router.get('/user/:wallet', async (req, res) => {
    try {
        const { wallet } = req.params;
        const votes = await Votes.getByWallet(wallet);
        res.json(votes);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Submit a vote
router.post('/', async (req, res) => {
    try {
        const { voter_wallet, location_id } = req.body;
        if (!voter_wallet || !location_id) {
            throw new ApiError(400, 'Missing required fields');
        }
        // Check if user has at least 1 NFT
        const userNFTs = await UserNFTs.getByWallet(voter_wallet);
        if (userNFTs.length === 0) {
            throw new ApiError(400, 'User must own at least 1 NFT to vote');
        }
        // Check if user has already voted for this NFT (location)
        const existingVote = await Votes.getByWalletAndLocation(voter_wallet, location_id);
        if (existingVote) {
            throw new ApiError(400, 'User has already voted for this NFT');
        }
        const vote = await Votes.create(voter_wallet, location_id);
        res.status(201).json(vote);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
});
export default router;
//# sourceMappingURL=votes.js.map