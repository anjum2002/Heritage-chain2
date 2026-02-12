import { Router } from 'express';
import { VerificationLogs } from '../database/models.js';
import { ApiError } from '../middleware/index.js';
const GEOFENCE_RADIUS_METERS = 500;
// Haversine formula for distance calculation
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371000; // Earth radius in meters
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
            Math.cos(toRad(lat2)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}
function toRad(degrees) {
    return degrees * (Math.PI / 180);
}
const router = Router();
// Verify user location
router.post('/location', async (req, res) => {
    try {
        const { wallet_address, location_id, latitude, longitude, timestamp, } = req.body;
        if (!wallet_address || !location_id || latitude === undefined || longitude === undefined) {
            throw new ApiError(400, 'Missing required fields');
        }
        // Get location details
        const { Locations: LocationsModel } = await import('../database/models.js');
        const location = await LocationsModel.getById(location_id);
        if (!location) {
            throw new ApiError(404, 'Location not found');
        }
        // Calculate distance
        const distance = calculateDistance(latitude, longitude, location.latitude, location.longitude);
        // Check if within geofence
        const verified = distance <= GEOFENCE_RADIUS_METERS;
        // Log verification attempt
        await VerificationLogs.create({
            user_wallet: wallet_address,
            location_id,
            latitude,
            longitude,
            distance_meters: distance,
            verified,
        });
        res.json({
            verified,
            distance,
            message: verified
                ? 'Location verified! You are within the geofence.'
                : `Location not verified. You are ${distance.toFixed(2)}m away (need to be within ${GEOFENCE_RADIUS_METERS}m)`,
        });
    }
    catch (error) {
        res.status(error.statusCode || 500).json({ error: error.message });
    }
});
// Get verification logs for a user
router.get('/logs/:wallet', async (req, res) => {
    try {
        const { wallet } = req.params;
        const logs = await VerificationLogs.getByWallet(wallet);
        res.json(logs);
    }
    catch (error) {
        res.status(500).json({ error: error.message });
    }
});
export default router;
//# sourceMappingURL=verification.js.map