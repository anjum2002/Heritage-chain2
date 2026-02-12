// TypeScript types for the application

export interface User {
  wallet_address: string
  total_nfts: number
  total_votes: number
  created_at: string
  updated_at: string
}

export interface Location {
  id: number
  name: string
  description: string
  latitude: number
  longitude: number
  radius_meters?: number
  nft_name: string
  nft_description?: string
  nft_image_url?: string
  nft_image_cid?: string
  metadata_uri?: string
}

export interface UserNFT {
  id: number
  user_wallet: string
  location_id: number
  mint_address: string
  minted_at: string
}

export interface Vote {
  id: number
  voter_wallet: string
  location_id: number
  voted_at: string
}

export interface Ranking {
  location_id: number
  nft_name: string
  vote_count: number
  rank_position: number
  nft_image_url?: string
}

export interface UserRanking {
  user_wallet: string
  nft_count: number
  rank_position: number
  vote_count: number
}

export interface VerificationLog {
  user_wallet: string
  location_id: number
  latitude: number
  longitude: number
  distance_meters: number
  verified: boolean
  verification_timestamp: string
}

export interface LocationVerificationResult {
  verified: boolean
  distance: number
  message: string
}

export interface NFTMetadata {
  name: string
  symbol: string
  description: string
  image: string
  properties: {
    location_id: number
    location_name: string
    monument: string
  }
}

export interface MintingResponse {
  success: boolean
  mintAddress?: string
  signature?: string
  txHash?: string
  error?: string
}
