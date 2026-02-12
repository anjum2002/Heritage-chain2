import { Router } from 'express';
import { UserNFTs, Users } from '../database/models.js';
import { ApiError } from '../middleware/index.js';
const router = Router();
// Get user NFTs
router.get('/user/:wallet', async (req, res) => {
    try {
        const { wallet } = req.params;
        const nfts = await UserNFTs.getByWallet(wallet);
        res.json(nfts);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Check if user can mint at location
router.get('/can-mint/:wallet/:locationId', async (req, res) => {
    try {
        const { wallet, locationId } = req.params;
        const nft = await UserNFTs.getByLocationAndWallet(parseInt(locationId), wallet);
        res.json({
            can_mint: !nft,
            reason: nft ? 'User has already minted at this location' : undefined,
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
// Create mint request
router.post('/mint-request', async (req, res) => {
    try {
        const { wallet_address, location_id, latitude, longitude, timestamp, } = req.body;
        if (!wallet_address || !location_id) {
            throw new ApiError(400, 'Missing required fields');
        }
        // Verify user hasn't already minted here
        const existing = await UserNFTs.getByLocationAndWallet(location_id, wallet_address);
        if (existing) {
            throw new ApiError(400, 'User has already minted at this location');
        }
        // In production, this would generate a transaction from the smart contract
        const transaction = {
            transaction: 'base64_encoded_transaction_here',
            instructions: [
                {
                    program: 'heritage-nft',
                    data: {
                        instruction: 'mint_location_nft',
                        location_id,
                        user: wallet_address,
                    },
                },
            ],
        };
        res.json(transaction);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
});
// Record successful mint
router.post('/record-mint', async (req, res) => {
    try {
        const { user_wallet, location_id, mint_address, signature, } = req.body;
        if (!user_wallet || !location_id || !mint_address) {
            throw new ApiError(400, 'Missing required fields');
        }
        // Verify the transaction signature (in production)
        // For now, we'll just record it
        const nft = await UserNFTs.create(user_wallet, location_id, mint_address);
        // Update user NFT count
        await Users.updateNFTCount(user_wallet);
        res.status(201).json(nft);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
});
// Get NFT by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        // Basic implementation - in production, fetch from blockchain or DB
        res.json({
            id,
            message: 'NFT details would be fetched here',
        });
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
export default router;
//# sourceMappingURL=nfts.js.map