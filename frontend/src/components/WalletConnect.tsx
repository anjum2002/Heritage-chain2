import { useEffect, useState } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui'
import apiClient from '../services/api'
import { useApp } from '../context/AppContext'
import type { User } from '../types'

export default function WalletConnect(): JSX.Element {
  const { publicKey, connected } = useWallet()
  const { user, setUser } = useApp()
  const [loadingUser, setLoadingUser] = useState(false)

  useEffect(() => {
    if (connected && publicKey) {
      loadUser(publicKey.toString())
    } else {
      setUser(null)
    }
  }, [connected, publicKey])

  const loadUser = async (walletAddress: string) => {
    setLoadingUser(true)
    try {
      // Try to get existing user, if not found, create new one
      let userData: User
      try {
        userData = await apiClient.getUser(walletAddress)
      } catch (error: any) {
        if (error.response?.status === 404) {
          // User doesn't exist, create new one
          userData = await apiClient.createOrUpdateUser(walletAddress)
        } else {
          throw error
        }
      }
      setUser(userData)
    } catch (error) {
      console.error('Error loading user:', error)
    } finally {
      setLoadingUser(false)
    }
  }

  return (
    <div className="flex items-center gap-4">
      {connected && user && (
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg px-4 py-2 border-2 border-cyan-400 shadow-lg shadow-purple-500/50">
          <p className="text-sm font-black text-yellow-300 uppercase">
            {publicKey?.toString().slice(0, 8)}...
          </p>
          <p className="text-xs text-cyan-300 font-bold">🎨 {user.total_nfts} NFTs</p>
        </div>
      )}
      {loadingUser && (
        <span className="text-sm font-bold text-cyan-400 animate-pulse">⏳ Loading...</span>
      )}
      <style>{`
        .wallet-adapter-button {
          background: linear-gradient(135deg, #7c3aed 0%, #ec4899 100%) !important;
          border: 2px solid #06b6d4 !important;
          color: white !important;
          font-weight: 900 !important;
          font-size: 0.875rem !important;
          border-radius: 0.5rem !important;
          padding: 0.5rem 1rem !important;
          text-transform: uppercase !important;
          box-shadow: 0 0 20px rgba(236, 72, 153, 0.5) !important;
          transition: all 0.3s ease !important;
        }
        .wallet-adapter-button:hover {
          transform: scale(1.05) !important;
          box-shadow: 0 0 30px rgba(236, 72, 153, 0.8) !important;
        }
        .wallet-adapter-button:active {
          transform: scale(0.95) !important;
        }
      `}</style>
      <WalletMultiButton />
    </div>
  )
}
