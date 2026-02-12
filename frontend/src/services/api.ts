// API client for communicating with backend
import axios, { AxiosInstance } from 'axios'
import type {
  User,
  Location,
  UserNFT,
  Vote,
  Ranking,
  UserRanking,
  VerificationLog,
} from '../types'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001/api'

class ApiClient {
  private client: AxiosInstance

  constructor() {
    this.client = axios.create({
      baseURL: API_BASE_URL,
      headers: {
        'Content-Type': 'application/json',
      },
    })
  }

  // User endpoints
  async getUser(walletAddress: string): Promise<User> {
    const response = await this.client.get(`/users/${walletAddress}`)
    return response.data
  }

  async createOrUpdateUser(walletAddress: string): Promise<User> {
    const response = await this.client.post('/users', { wallet_address: walletAddress })
    return response.data
  }

  // Location endpoints
  async getLocations(): Promise<Location[]> {
    const response = await this.client.get('/locations')
    return response.data
  }

  async getLocation(id: number): Promise<Location> {
    const response = await this.client.get(`/locations/${id}`)
    return response.data
  }

  // NFT endpoints
  async getUserNFTs(walletAddress: string): Promise<UserNFT[]> {
    const response = await this.client.get(`/nfts/user/${walletAddress}`)
    return response.data
  }

  async getNFT(id: number): Promise<UserNFT> {
    const response = await this.client.get(`/nfts/${id}`)
    return response.data
  }

  async createNFTMintingRequest(
    walletAddress: string,
    locationId: number,
    latitude: number,
    longitude: number,
    timestamp: number
  ): Promise<{ transaction: string }> {
    const response = await this.client.post('/nfts/mint-request', {
      wallet_address: walletAddress,
      location_id: locationId,
      latitude,
      longitude,
      timestamp,
    })
    return response.data
  }

  async recordNFTMint(
    walletAddress: string,
    locationId: number,
    mintAddress: string,
    signature: string
  ): Promise<UserNFT> {
    const response = await this.client.post('/nfts/record-mint', {
      user_wallet: walletAddress,
      location_id: locationId,
      mint_address: mintAddress,
      signature,
    })
    return response.data
  }

  // Vote endpoints
  async getVotesForLocation(locationId: number): Promise<Vote[]> {
    const response = await this.client.get(`/votes/location/${locationId}`)
    return response.data
  }

  async getUserVotes(walletAddress: string): Promise<Vote[]> {
    const response = await this.client.get(`/votes/user/${walletAddress}`)
    return response.data
  }

  async submitVote(walletAddress: string, locationId: number): Promise<Vote> {
    const response = await this.client.post('/votes', {
      voter_wallet: walletAddress,
      location_id: locationId,
    })
    return response.data
  }

  // Ranking endpoints
  async getNFTRankings(): Promise<Ranking[]> {
    const response = await this.client.get('/rankings/nfts')
    return response.data
  }

  async getUserRankings(): Promise<UserRanking[]> {
    const response = await this.client.get('/rankings/users')
    return response.data
  }

  // Verification endpoints
  async verifyLocation(
    walletAddress: string,
    locationId: number,
    latitude: number,
    longitude: number,
    timestamp: number
  ): Promise<{ verified: boolean; distance: number; message: string }> {
    const response = await this.client.post('/verify/location', {
      wallet_address: walletAddress,
      location_id: locationId,
      latitude,
      longitude,
      timestamp,
    })
    return response.data
  }

  async getVerificationLogs(walletAddress: string): Promise<VerificationLog[]> {
    const response = await this.client.get(`/verify/logs/${walletAddress}`)
    return response.data
  }

  // Check if user can mint at location
  async canMintAtLocation(
    walletAddress: string,
    locationId: number
  ): Promise<{ can_mint: boolean; reason?: string }> {
    const response = await this.client.get(
      `/nfts/can-mint/${walletAddress}/${locationId}`
    )
    return response.data
  }

  // Collect NFT at location
  async collectNFT(
    walletAddress: string,
    locationId: number,
    latitude: number,
    longitude: number,
    timestamp: number
  ): Promise<UserNFT> {
    const response = await this.client.post('/nfts/collect', {
      user_wallet: walletAddress,
      location_id: locationId,
      latitude,
      longitude,
      timestamp,
    })
    return response.data
  }
}

export const apiClient = new ApiClient()
export default apiClient
