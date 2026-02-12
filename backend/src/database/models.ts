import db from '../database/connection.js'

// Initialize database with schema
export async function initializeDatabase(): Promise<void> {
  try {
    console.log('🔧 Initializing database...')

    // Check if users table exists (if not, we need to run schema.sql)
    const result = await db.query(`
      SELECT EXISTS (
        SELECT FROM information_schema.tables 
        WHERE table_name = 'users'
      );
    `)

    if (!result.rows[0].exists) {
      console.log('⚠️ Database schema not found. Please run:')
      console.log('psql -U postgres -d heritage_chain -f database/schema.sql')
      throw new Error('Database schema needs to be initialized')
    }

    console.log('✅ Database schema verified')
  } catch (error) {
    console.error('❌ Database initialization error:', error)
    throw error
  }
}

// User operations
export const Users = {
  async getByWallet(wallet: string) {
    const result = await db.query('SELECT * FROM users WHERE wallet_address = $1', [wallet])
    return result.rows[0]
  },

  async create(wallet: string) {
    const result = await db.query(
      'INSERT INTO users (wallet_address, created_at, updated_at) VALUES ($1, NOW(), NOW()) RETURNING *',
      [wallet]
    )
    return result.rows[0]
  },

  async getOrCreate(wallet: string) {
    let user = await this.getByWallet(wallet)
    if (!user) {
      user = await this.create(wallet)
    }
    return user
  },

  async updateNFTCount(wallet: string) {
    const result = await db.query(
      'UPDATE users SET total_nfts = (SELECT COUNT(*) FROM user_nfts WHERE user_wallet = $1), updated_at = NOW() WHERE wallet_address = $1 RETURNING *',
      [wallet]
    )
    return result.rows[0]
  },
}

// Location operations
export const Locations = {
  async getAll() {
    const result = await db.query('SELECT * FROM locations ORDER BY id')
    return result.rows
  },

  async getById(id: number) {
    const result = await db.query('SELECT * FROM locations WHERE id = $1', [id])
    return result.rows[0]
  },

  async create(data: any) {
    const {
      name,
      description,
      latitude,
      longitude,
      nft_name,
      nft_image_url,
      nft_image_cid,
      metadata_uri,
    } = data

    const result = await db.query(
      `INSERT INTO locations (name, description, latitude, longitude, nft_name, nft_image_url, nft_image_cid, metadata_uri, created_at, updated_at)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, NOW(), NOW())
       RETURNING *`,
      [name, description, latitude, longitude, nft_name, nft_image_url, nft_image_cid, metadata_uri]
    )
    return result.rows[0]
  },
}

// NFT operations
export const UserNFTs = {
  async getByWallet(wallet: string) {
    const result = await db.query(
      'SELECT * FROM user_nfts WHERE user_wallet = $1 ORDER BY minted_at DESC',
      [wallet]
    )
    return result.rows
  },

  async getByLocationAndWallet(location_id: number, wallet: string) {
    const result = await db.query(
      'SELECT * FROM user_nfts WHERE location_id = $1 AND user_wallet = $2',
      [location_id, wallet]
    )
    return result.rows[0]
  },

  async create(wallet: string, location_id: number, mint_address: string) {
    const result = await db.query(
      `INSERT INTO user_nfts (user_wallet, location_id, mint_address, minted_at, created_at)
       VALUES ($1, $2, $3, NOW(), NOW())
       RETURNING *`,
      [wallet, location_id, mint_address]
    )
    return result.rows[0]
  },

  async getAll() {
    const result = await db.query('SELECT * FROM user_nfts')
    return result.rows
  },
}

// Vote operations
export const Votes = {
  async getByLocation(location_id: number) {
    const result = await db.query(
      'SELECT * FROM votes WHERE location_id = $1 ORDER BY voted_at DESC',
      [location_id]
    )
    return result.rows
  },

  async getByWallet(wallet: string) {
    const result = await db.query(
      'SELECT * FROM votes WHERE voter_wallet = $1 ORDER BY voted_at DESC',
      [wallet]
    )
    return result.rows
  },

  async getByWalletAndLocation(wallet: string, location_id: number) {
    const result = await db.query(
      'SELECT * FROM votes WHERE voter_wallet = $1 AND location_id = $2',
      [wallet, location_id]
    )
    return result.rows[0]
  },

  async create(voter_wallet: string, location_id: number) {
    const result = await db.query(
      `INSERT INTO votes (voter_wallet, location_id, voted_at, created_at)
       VALUES ($1, $2, NOW(), NOW())
       RETURNING *`,
      [voter_wallet, location_id]
    )
    return result.rows[0]
  },

  async countByLocation(location_id: number) {
    const result = await db.query(
      'SELECT COUNT(*) as count FROM votes WHERE location_id = $1',
      [location_id]
    )
    return parseInt(result.rows[0].count)
  },
}

// Ranking operations
export const Rankings = {
  async getAll() {
    const result = await db.query(
      'SELECT r.*, l.nft_name, l.nft_image_url FROM rankings r JOIN locations l ON r.location_id = l.id ORDER BY rank_position ASC'
    )
    return result.rows
  },

  async getByLocation(location_id: number) {
    const result = await db.query(
      'SELECT r.*, l.nft_name, l.nft_image_url FROM rankings r JOIN locations l ON r.location_id = l.id WHERE r.location_id = $1',
      [location_id]
    )
    return result.rows[0]
  },

  async updateRankings() {
    // Get all locations with vote counts
    const result = await db.query(`
      SELECT l.id, COUNT(v.id) as vote_count
      FROM locations l
      LEFT JOIN votes v ON l.id = v.location_id
      GROUP BY l.id
      ORDER BY vote_count DESC
    `)

    // Update rankings with positions
    for (let i = 0; i < result.rows.length; i++) {
      const { id, vote_count } = result.rows[i]
      await db.query(
        `INSERT INTO rankings (location_id, vote_count, rank_position, updated_at)
         VALUES ($1, $2, $3, NOW())
         ON CONFLICT (location_id) DO UPDATE
         SET vote_count = $2, rank_position = $3, updated_at = NOW()`,
        [id, vote_count, i + 1]
      )
    }

    console.log('✅ Rankings updated')
  },
}

// User ranking operations
export const UserRankingsTable = {
  async getAll() {
    const result = await db.query(
      'SELECT * FROM user_rankings ORDER BY rank_position ASC'
    )
    return result.rows
  },

  async getByWallet(wallet: string) {
    const result = await db.query(
      'SELECT * FROM user_rankings WHERE user_wallet = $1',
      [wallet]
    )
    return result.rows[0]
  },

  async updateRankings() {
    // Get all users with their NFT counts
    const result = await db.query(`
      SELECT u.wallet_address, COUNT(un.id) as nft_count, COUNT(DISTINCT v.id) as vote_count
      FROM users u
      LEFT JOIN user_nfts un ON u.wallet_address = un.user_wallet
      LEFT JOIN votes v ON u.wallet_address = v.voter_wallet
      GROUP BY u.wallet_address
      ORDER BY nft_count DESC
    `)

    // Update user rankings
    for (let i = 0; i < result.rows.length; i++) {
      const { wallet_address, nft_count, vote_count } = result.rows[i]
      await db.query(
        `INSERT INTO user_rankings (user_wallet, nft_count, vote_count, rank_position, updated_at)
         VALUES ($1, $2, $3, $4, NOW())
         ON CONFLICT (user_wallet) DO UPDATE
         SET nft_count = $2, vote_count = $3, rank_position = $4, updated_at = NOW()`,
        [wallet_address, nft_count, vote_count, i + 1]
      )
    }

    console.log('✅ User rankings updated')
  },
}

// Verification logs
export const VerificationLogs = {
  async create(data: any) {
    const {
      user_wallet,
      location_id,
      latitude,
      longitude,
      distance_meters,
      verified,
    } = data

    const result = await db.query(
      `INSERT INTO verification_logs (user_wallet, location_id, latitude, longitude, distance_meters, verified, verification_timestamp, created_at)
       VALUES ($1, $2, $3, $4, $5, $6, NOW(), NOW())
       RETURNING *`,
      [user_wallet, location_id, latitude, longitude, distance_meters, verified]
    )
    return result.rows[0]
  },

  async getByWallet(wallet: string) {
    const result = await db.query(
      'SELECT * FROM verification_logs WHERE user_wallet = $1 ORDER BY created_at DESC',
      [wallet]
    )
    return result.rows
  },
}

export default {
  Users,
  Locations,
  UserNFTs,
  Votes,
  Rankings,
  UserRankingsTable,
  VerificationLogs,
}
