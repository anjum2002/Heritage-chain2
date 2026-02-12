// NFT Storage service for uploading and retrieving images
import type { NFTMetadata } from '../types'

const NFT_STORAGE_API_KEY = import.meta.env.VITE_NFT_STORAGE_API_KEY
const NFT_STORAGE_API_URL = 'https://api.nft.storage'

class NFTStorageService {
  private apiKey: string

  constructor() {
    this.apiKey = NFT_STORAGE_API_KEY || ''
  }

  /**
   * Upload an image file to NFT.Storage
   * Returns the content ID (CID)
   */
  async uploadImage(file: File): Promise<string> {
    if (!this.apiKey) {
      throw new Error('NFT Storage API key not configured')
    }

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch(`${NFT_STORAGE_API_URL}/upload`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${this.apiKey}`,
        },
        body: formData,
      })

      if (!response.ok) {
        throw new Error(`Upload failed: ${response.statusText}`)
      }

      const data = await response.json()
      return data.value.cid
    } catch (error) {
      console.error('Error uploading to NFT Storage:', error)
      throw error
    }
  }

  /**
   * Upload metadata JSON to NFT.Storage
   */
  async uploadMetadata(metadata: NFTMetadata): Promise<string> {
    if (!this.apiKey) {
      throw new Error('NFT Storage API key not configured')
    }

    try {
      const blob = new Blob([JSON.stringify(metadata)], { type: 'application/json' })
      const file = new File([blob], 'metadata.json', { type: 'application/json' })

      return await this.uploadImage(file)
    } catch (error) {
      console.error('Error uploading metadata:', error)
      throw error
    }
  }

  /**
   * Get image URL from CID
   */
  getImageUrl(cid: string): string {
    return `https://ipfs.io/ipfs/${cid}`
  }

  /**
   * Get metadata from CID
   */
  async getMetadata(cid: string): Promise<NFTMetadata> {
    try {
      const response = await fetch(this.getImageUrl(cid))
      if (!response.ok) {
        throw new Error(`Failed to fetch metadata: ${response.statusText}`)
      }
      return await response.json()
    } catch (error) {
      console.error('Error fetching metadata:', error)
      throw error
    }
  }
}

export const nftStorageService = new NFTStorageService()
export default nftStorageService
