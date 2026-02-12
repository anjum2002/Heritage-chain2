import express, { Express, Request, Response, NextFunction } from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import http from 'http'
import db from './database/connection.js'
import { errorHandler, requestLogger } from './middleware/index.js'
import userRoutes from './routes/users.js'
import locationRoutes from './routes/locations.js'
import nftRoutes from './routes/nfts.js'
import voteRoutes from './routes/votes.js'
import rankingRoutes from './routes/rankings.js'
import verificationRoutes from './routes/verification.js'
import { startRankingScheduler } from './services/rankingService.js'

dotenv.config()

const app: Express = express()
const PORT = process.env.PORT || 3001

// Middleware
app.use(cors({ origin: process.env.CORS_ORIGIN || '*' }))
app.use(express.json())
app.use(express.urlencoded({ extended: true }))
app.use(requestLogger)

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() })
})

// API Routes
app.use('/api/users', userRoutes)
app.use('/api/locations', locationRoutes)
app.use('/api/nfts', nftRoutes)
app.use('/api/votes', voteRoutes)
app.use('/api/rankings', rankingRoutes)
app.use('/api/verify', verificationRoutes)

// 404 handler
app.use((req: Request, res: Response) => {
  res.status(404).json({
    error: 'Not Found',
    message: `Route ${req.method} ${req.path} not found`,
  })
})

// Error handler
app.use(errorHandler)

// Start ranking scheduler
startRankingScheduler()

// Start server with automatic retry for TIME_WAIT connections
const server = http.createServer(app)

let isListening = false

function startServer() {
  server.listen(PORT, () => {
    isListening = true
    console.log(`✅ Heritage Chain Backend running on http://localhost:${PORT}`)
    console.log(`📊 API Documentation at http://localhost:${PORT}/api/docs`)
  })
}

server.on('error', (err: any) => {
  if (err.code === 'EADDRINUSE' && !isListening) {
    console.log(`⏳ Port ${PORT} in TIME_WAIT state, retrying in 5 seconds...`)
    setTimeout(startServer, 5000)
  } else {
    console.error('Server error:', err)
    process.exit(1)
  }
})

startServer()

export default app
