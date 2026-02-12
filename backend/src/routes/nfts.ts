import { Router, Request, Response } from 'express'
import { UserNFTs, Users, UserRankingsTable } from '../database/models.js'
import { ApiError } from '../middleware/index.js'

const router = Router()

// Get user NFTs
router.get('/user/:wallet', async (req: Request, res: Response) => {
  try {
    const { wallet } = req.params
    const nfts = await UserNFTs.getByWallet(wallet)
    res.json(nfts)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

// Check if user can mint at location
router.get('/can-mint/:wallet/:locationId', async (req: Request, res: Response) => {
  try {
    const { wallet, locationId } = req.params

    const nft = await UserNFTs.getByLocationAndWallet(parseInt(locationId), wallet)

    res.json({
      can_mint: !nft,
      reason: nft ? 'User has already minted at this location' : undefined,
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

// Create mint request
router.post('/mint-request', async (req: Request, res: Response) => {
  try {
    const {
      wallet_address,
      location_id,
      latitude,
      longitude,
      timestamp,
    } = req.body

    if (!wallet_address || !location_id) {
      throw new ApiError(400, 'Missing required fields')
    }

    // Verify user hasn't already minted here
    const existing = await UserNFTs.getByLocationAndWallet(location_id, wallet_address)
    if (existing) {
      throw new ApiError(400, 'User has already minted at this location')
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
    }

    res.json(transaction)
  } catch (error: any) {
    res.status(error.statusCode || 500).json({ error: error.message })
  }
})

// Record successful mint
router.post('/record-mint', async (req: Request, res: Response) => {
  try {
    const {
      user_wallet,
      location_id,
      mint_address,
      signature,
    } = req.body

    if (!user_wallet || !location_id || !mint_address) {
      throw new ApiError(400, 'Missing required fields')
    }

    // Verify the transaction signature (in production)
    // For now, we'll just record it

    const nft = await UserNFTs.create(user_wallet, location_id, mint_address)

    // Update user NFT count
    await Users.updateNFTCount(user_wallet)

    res.status(201).json(nft)
  } catch (error: any) {
    res.status(error.statusCode || 500).json({ error: error.message })
  }
})

// Collect NFT at location (simplified endpoint that combines verification and collection)
router.post('/collect', async (req: Request, res: Response) => {
  try {
    const {
      user_wallet,
      location_id,
      latitude,
      longitude,
      timestamp,
    } = req.body

    if (!user_wallet || !location_id || latitude === undefined || longitude === undefined) {
      throw new ApiError(400, 'Missing required fields: user_wallet, location_id, latitude, longitude')
    }

    // Validate timestamp is within the last 30 minutes (1800000ms)
    // Longer window since notifications don't auto-dismiss
    const currentTime = Date.now()
    const requestTimestamp = timestamp || currentTime
    const timeDifference = Math.abs(currentTime - requestTimestamp)
    const maxAllowedTimeDifference = 1800000 // 30 minutes in milliseconds

    if (timeDifference > maxAllowedTimeDifference) {
      const minutesAgo = Math.floor(timeDifference / 60000)
      throw new ApiError(400, `Request timestamp is ${minutesAgo} minutes old. Collection requests must be made within 30 minutes.`)
    }

    console.log(`⏱️ Timestamp validation: Request is ${Math.floor(timeDifference / 1000)}s old (max 1800s allowed)`)

    // Import Locations model to check location details
    const { Locations } = await import('../database/models.js')

    // Get location details
    const location = await Locations.getById(location_id)
    if (!location) {
      throw new ApiError(404, 'Location not found')
    }

    // Check if user already minted here
    const existing = await UserNFTs.getByLocationAndWallet(location_id, user_wallet)
    if (existing) {
      throw new ApiError(400, 'You have already collected the NFT at this location!')
    }

    // Simple distance check (Haversine formula)
    const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number): number => {
      const R = 6371000 // Earth radius in meters
      const dLat = ((lat2 - lat1) * Math.PI) / 180
      const dLon = ((lon2 - lon1) * Math.PI) / 180
      const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos((lat1 * Math.PI) / 180) *
          Math.cos((lat2 * Math.PI) / 180) *
          Math.sin(dLon / 2) *
          Math.sin(dLon / 2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
      return R * c
    }

    const distance = calculateDistance(
      latitude,
      longitude,
      parseFloat(location.latitude as any),
      parseFloat(location.longitude as any)
    )

    const geofenceRadius = location.radius_meters || 500

    if (distance > geofenceRadius) {
      throw new ApiError(400, `You are ${distance.toFixed(0)}m away. Must be within ${geofenceRadius}m to collect.`)
    }

    // Create NFT record with a simulated mint address
    const mintAddress = `${location_id}-${user_wallet.slice(0, 8)}-${Date.now()}`
    const nft = await UserNFTs.create(user_wallet, location_id, mintAddress)

    // Update user NFT count
    await Users.updateNFTCount(user_wallet)
    
    // Update user rankings leaderboard
    await UserRankingsTable.updateRankings()

    res.status(201).json({
      id: nft.id,
      user_wallet: nft.user_wallet,
      location_id: nft.location_id,
      mint_address: nft.mint_address,
      minted_at: nft.minted_at,
      location_name: location.name,
      message: `✅ NFT collected successfully at ${location.name}!`,
    })
  } catch (error: any) {
    res.status(error.statusCode || 500).json({ error: error.message })
  }
})

// Get NFT by ID
router.get('/:id', async (req: Request, res: Response) => {
  try {
    const { id } = req.params

    // Basic implementation - in production, fetch from blockchain or DB
    res.json({
      id,
      message: 'NFT details would be fetched here',
    })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

export default router
