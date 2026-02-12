-- Heritage Chain Database Schema

-- Users table
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  wallet_address VARCHAR(255) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  total_nfts INTEGER DEFAULT 0,
  total_votes INTEGER DEFAULT 0,
  last_active TIMESTAMP
);

-- Locations (Tourist Places) table
CREATE TABLE IF NOT EXISTS locations (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  radius_meters INTEGER DEFAULT 500,
  nft_name VARCHAR(255) NOT NULL,
  nft_image_url TEXT,
  nft_image_cid VARCHAR(255),
  metadata_uri TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User NFTs (collected NFTs) table
CREATE TABLE IF NOT EXISTS user_nfts (
  id SERIAL PRIMARY KEY,
  user_wallet VARCHAR(255) NOT NULL,
  location_id INTEGER NOT NULL,
  mint_address VARCHAR(255) NOT NULL,
  minted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_wallet) REFERENCES users(wallet_address) ON DELETE CASCADE,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE CASCADE,
  UNIQUE(user_wallet, location_id)
);

-- Votes table
CREATE TABLE IF NOT EXISTS votes (
  id SERIAL PRIMARY KEY,
  voter_wallet VARCHAR(255) NOT NULL,
  location_id INTEGER NOT NULL,
  voted_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (voter_wallet) REFERENCES users(wallet_address) ON DELETE CASCADE,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE CASCADE,
  UNIQUE(voter_wallet, location_id)
);

-- Rankings table (cached/denormalized for performance)
CREATE TABLE IF NOT EXISTS rankings (
  id SERIAL PRIMARY KEY,
  location_id INTEGER NOT NULL,
  vote_count INTEGER DEFAULT 0,
  rank_position INTEGER,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE CASCADE,
  UNIQUE(location_id)
);

-- User rankings (cached/denormalized)
CREATE TABLE IF NOT EXISTS user_rankings (
  id SERIAL PRIMARY KEY,
  user_wallet VARCHAR(255) NOT NULL,
  nft_count INTEGER DEFAULT 0,
  vote_count INTEGER DEFAULT 0,
  rank_position INTEGER,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_wallet) REFERENCES users(wallet_address) ON DELETE CASCADE,
  UNIQUE(user_wallet)
);

-- Location verification logs (for security/auditing)
CREATE TABLE IF NOT EXISTS verification_logs (
  id SERIAL PRIMARY KEY,
  user_wallet VARCHAR(255) NOT NULL,
  location_id INTEGER NOT NULL,
  latitude DECIMAL(10, 8),
  longitude DECIMAL(11, 8),
  distance_meters DECIMAL(10, 2),
  verified BOOLEAN DEFAULT FALSE,
  verification_timestamp TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_wallet) REFERENCES users(wallet_address) ON DELETE CASCADE,
  FOREIGN KEY (location_id) REFERENCES locations(id) ON DELETE CASCADE
);

-- Create indexes for common queries
CREATE INDEX idx_users_wallet ON users(wallet_address);
CREATE INDEX idx_user_nfts_wallet ON user_nfts(user_wallet);
CREATE INDEX idx_user_nfts_location ON user_nfts(location_id);
CREATE INDEX idx_votes_voter ON votes(voter_wallet);
CREATE INDEX idx_votes_location ON votes(location_id);
CREATE INDEX idx_rankings_position ON rankings(rank_position);
CREATE INDEX idx_user_rankings_position ON user_rankings(rank_position);
CREATE INDEX idx_verification_logs_wallet ON verification_logs(user_wallet);
CREATE INDEX idx_verification_logs_location ON verification_logs(location_id);
