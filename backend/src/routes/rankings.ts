import { Router, Request, Response } from 'express'
import { Rankings, UserRankingsTable } from '../database/models.js'

const router = Router()

// Get NFT rankings
router.get('/nfts', async (req: Request, res: Response) => {
  try {
    const rankings = await Rankings.getAll()
    res.json(rankings)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

// Get user rankings
router.get('/users', async (req: Request, res: Response) => {
  try {
    const rankings = await UserRankingsTable.getAll()
    res.json(rankings)
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

// Manually trigger ranking update (admin only)
router.post('/update', async (req: Request, res: Response) => {
  try {
    await Rankings.updateRankings()
    await UserRankingsTable.updateRankings()
    res.json({ message: 'Rankings updated successfully' })
  } catch (error: any) {
    res.status(500).json({ error: error.message })
  }
})

export default router
