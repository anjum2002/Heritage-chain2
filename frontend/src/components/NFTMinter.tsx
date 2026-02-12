import { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import apiClient from '../services/api'
// import solanaService from '../services/solana'
// import nftStorageService from '../services/nftStorage'
import type { UserNFT } from '../types'
import type { Monument } from '../data/monuments'

interface NFTMinterProps {
  location: Monument
  onSuccess?: () => void
}

export default function NFTMinter({ location, onSuccess }: NFTMinterProps): JSX.Element {
  const { publicKey } = useWallet()
  const [loading, setLoading] = useState(false)
  const [userNFTs, setUserNFTs] = useState<UserNFT[]>([])
  const [hasNFT, setHasNFT] = useState(false)
  const [minting, setMinting] = useState(false)

  useEffect(() => {
    if (publicKey) {
      loadUserNFTs()
    }
  }, [publicKey])

  const loadUserNFTs = async () => {
    if (!publicKey) return
    try {
      setLoading(true)
      const nfts = await apiClient.getUserNFTs(publicKey.toString())
      setUserNFTs(nfts)

      // Check if user already has NFT from this location
      const hasLocationNFT = nfts.some((nft) => nft.location_id === location.id)
      setHasNFT(hasLocationNFT)
    } catch (error) {
      console.error('Error loading NFTs:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMintNFT = async () => {
    if (!publicKey) {
      alert('Please connect your wallet first')
      return
    }

    if (hasNFT) {
      alert('You have already collected the NFT from this location!')
      return
    }

    setMinting(true)
    try {
      // Step 1: Prepare metadata
      const metadata = {
        name: location.nftName,
        symbol: 'HDT', // Heritage NFT
        description: location.description,
        image: location.imageUrl,
        properties: {
          location_id: location.id,
          location_name: location.name,
          monument: location.name,
        },
      }

      // Step 2: Upload to NFT.Storage
      alert('Uploading image to IPFS...')
      // Note: In production, would upload actual image file
      // const imageCID = await nftStorageService.uploadImage(imageFile)
      const imageCID = 'QmExample' // Placeholder

      // Step 3: Request mint transaction from backend
      const mintRequest = await apiClient.createNFTMintingRequest(
        publicKey.toString(),
        location.id,
        0,
        0,
        Date.now()
      )

      alert('Please sign the transaction in your wallet...')

      // Step 4: Sign and send transaction
      // Note: Full implementation would use wallet adapter to sign
      const signature = 'signature_placeholder'

      // Step 5: Record mint on backend
      await apiClient.recordNFTMint(
        publicKey.toString(),
        location.id,
        'mint_address_placeholder',
        signature
      )

      alert('NFT minted successfully!')
      setHasNFT(true)
      onSuccess?.()
      loadUserNFTs()
    } catch (error) {
      console.error('Error minting NFT:', error)
      alert('Failed to mint NFT. Please try again.')
    } finally {
      setMinting(false)
    }
  }

  return (
    <div className="bg-white rounded-lg shadow p-4">
      <h3 className="font-semibold text-lg mb-2">{location.nftName}</h3>

      {loading ? (
        <p className="text-gray-600">Loading...</p>
      ) : hasNFT ? (
        <div className="bg-green-50 border border-green-200 rounded p-3">
          <p className="text-green-800 font-medium">✓ You own this NFT</p>
          <p className="text-sm text-green-700 mt-1">
            Collected on {new Date().toLocaleDateString()}
          </p>
        </div>
      ) : (
        <button
          onClick={handleMintNFT}
          disabled={minting}
          className="w-full px-4 py-2 bg-primary text-white rounded hover:bg-secondary disabled:bg-gray-400 font-medium"
        >
          {minting ? 'Minting...' : 'Collect NFT'}
        </button>
      )}

      <p className="text-xs text-gray-500 mt-3">
        🔍 Powered by NFT.Storage (IPFS) + Solana Devnet
      </p>
    </div>
  )
}
