import { Router } from 'express';
import { Locations } from '../database/models.js';
import { ApiError } from '../middleware/index.js';
import { MONUMENTS } from './monumentsData.js';
const router = Router();
// Get all locations
router.get('/', async (req, res) => {
    try {
        let locations = await Locations.getAll();
        // If no locations in DB, seed with monuments data
        if (locations.length === 0) {
            console.log('Seeding locations with monuments data...');
            for (const monument of MONUMENTS) {
                await Locations.create({
                    name: monument.name,
                    description: monument.description,
                    latitude: monument.latitude,
                    longitude: monument.longitude,
                    nft_name: monument.nftName,
                    nft_image_url: monument.imageUrl,
                    nft_image_cid: null,
                    metadata_uri: null,
                });
            }
            locations = await Locations.getAll();
        }
        res.json(locations);
    }
    catch (error) {
        res.status(500).json({
            error: error.message,
        });
    }
});
// Get location by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const location = await Locations.getById(parseInt(id));
        if (!location) {
            throw new ApiError(404, 'Location not found');
        }
        res.json(location);
    }
    catch (error) {
        res.status(error.statusCode || 500).json({
            error: error.message,
        });
    }
});
export default router;
//# sourceMappingURL=locations.js.map