import { Router, Request, Response } from 'express'
import { Users } from '../database/models.js'
import { ApiError } from '../middleware/index.js'

const router = Router()

// Get user by wallet (auto-creates if doesn't exist)
router.get('/:wallet', async (req: Request, res: Response) => {
  try {
    const { wallet } = req.params

    // Auto-create user if doesn't exist
    const user = await Users.getOrCreate(wallet)

    res.json(user)
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    })
  }
})

// Create or get user
router.post('/', async (req: Request, res: Response) => {
  try {
    const { wallet_address } = req.body

    if (!wallet_address) {
      throw new ApiError(400, 'wallet_address is required')
    }

    const user = await Users.getOrCreate(wallet_address)

    res.status(201).json(user)
  } catch (error: any) {
    res.status(error.statusCode || 500).json({
      error: error.message,
    })
  }
})

export default router
