import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import NavBar from '../components/NavBar'
import apiClient from '../services/api'
import type { User, UserNFT, Ranking } from '../types'
import { MONUMENTS, type Monument } from '../data/monuments'

export default function ProfilePage(): JSX.Element {
  const { walletAddress } = useParams<{ walletAddress: string }>()
  const [user, setUser] = useState<User | null>(null)
  const [nfts, setNfts] = useState<UserNFT[]>([])
  const [rankings, setRankings] = useState<Map<number, Ranking>>(new Map())
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const loadProfile = async () => {
      if (!walletAddress) return

      try {
        setLoading(true)
        const [userData, nftData, rankingsData] = await Promise.all([
          apiClient.getUser(walletAddress),
          apiClient.getUserNFTs(walletAddress),
          apiClient.getNFTRankings(),
        ])

        setUser(userData)
        setNfts(nftData)

        // Create a map of rankings by location_id for quick lookup
        const rankingMap = new Map(rankingsData.map((r) => [r.location_id, r]))
        setRankings(rankingMap)
      } catch (error) {
        console.error('Error loading profile:', error)
      } finally {
        setLoading(false)
      }
    }

    if (walletAddress) {
      loadProfile()
    }
  }, [walletAddress])

  if (loading) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
        <NavBar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-cyan-400 mb-4"></div>
            <p className="text-lg font-bold glow-text">🎮 Loading profile...</p>
          </div>
        </div>
      </div>
    )
  }

  if (!user) {
    return (
      <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
        <NavBar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <p className="text-xl font-bold text-red-400">❌ User not found</p>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      <NavBar />

      <div className="flex-1 overflow-auto py-8">
        {/* Profile Header */}
        <div className="mb-12">
          <div className="max-w-6xl mx-auto">
            {/* Hero Section */}
            <div className="card-game p-8 mb-8">
              <div className="flex items-center gap-8">
                {/* Avatar */}
                <div className="w-32 h-32 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-6xl font-black border-4 border-cyan-400 shadow-2xl shadow-cyan-500/50">
                  {walletAddress && walletAddress[0].toUpperCase()}
                </div>

                {/* Info */}
                <div className="flex-1">
                  <h1 className="text-4xl font-black glow-text uppercase mb-3">Pioneer Collector</h1>
                  <p className="font-mono text-cyan-400 text-lg font-bold mb-6 break-all">
                    {walletAddress}
                  </p>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-slate-900/50 border-2 border-yellow-400 rounded-lg p-4">
                      <p className="text-xs text-gray-400 uppercase font-bold">NFTs Collected</p>
                      <p className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                        {nfts.length}
                      </p>
                    </div>
                    <div className="bg-slate-900/50 border-2 border-pink-400 rounded-lg p-4">
                      <p className="text-xs text-gray-400 uppercase font-bold">Votes Received</p>
                      <p className="text-4xl font-black bg-gradient-to-r from-pink-400 to-rose-500 bg-clip-text text-transparent">
                        {user.total_votes || 0}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* NFT Collection Header */}
            <h2 className="text-3xl font-black glow-text uppercase mb-8">🎨 NFT Collection</h2>

            {nfts.length === 0 ? (
              <div className="card-game p-12 text-center">
                <p className="text-2xl font-bold text-gray-400">🎭 No NFTs collected yet</p>
                <p className="text-gray-500 mt-2">Visit monuments to collect NFTs!</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {nfts.map((nft, index) => {
                  const monument = MONUMENTS.find((m) => m.id === nft.location_id)
                  const ranking = rankings.get(nft.location_id)

                  return (
                    <div
                      key={nft.id}
                      className="card-nft group p-0 overflow-hidden transform transition-all duration-300 hover:-translate-y-2"
                    >
                      {/* NFT Image */}
                      {monument?.imageUrl && (
                        <div className="relative h-56 overflow-hidden">
                          <img
                            src={monument.imageUrl}
                            alt={monument.name}
                            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end">
                            <div className="absolute -top-2 -right-2 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 rounded-full w-10 h-10 flex items-center justify-center font-black text-lg">
                              #{index + 1}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* NFT Info */}
                      <div className="p-6">
                        <h3 className="font-black text-xl text-yellow-300 uppercase mb-2">
                          {monument?.nftName || 'Heritage NFT'}
                        </h3>
                        <p className="text-sm text-cyan-300 font-bold mb-4">
                          📍 {monument?.name}
                        </p>

                        {/* Ranking Info */}
                        {ranking && (
                          <div className="bg-slate-900/50 border-2 border-purple-500 rounded-lg p-3 mb-4">
                            <p className="text-sm font-bold">
                              <span className="text-yellow-400 text-lg">🏆 #{ranking.rank_position}</span>
                              <span className="text-cyan-400 ml-2">• {ranking.vote_count} 🗳️</span>
                            </p>
                          </div>
                        )}

                        {/* Minted Date */}
                        <p className="text-xs text-gray-400 font-bold uppercase">
                          ⏰ Minted {new Date(nft.minted_at).toLocaleDateString()}
                        </p>

                        {/* Mint Address */}
                        <p className="text-xs text-gray-500 font-mono mt-2 truncate">
                          {nft.mint_address}
                        </p>
                      </div>
                    </div>
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
