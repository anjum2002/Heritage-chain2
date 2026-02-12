import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../services/api'
import { useApp } from '../context/AppContext'
import type { Ranking, UserRanking } from '../types'

export default function Leaderboards(): JSX.Element {
  const navigate = useNavigate()
  const { nftRankings, userRankings, setNftRankings, setUserRankings } = useApp()
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState<'nfts' | 'users'>('nfts')

  // Load rankings on mount and setup auto-refresh
  useEffect(() => {
    loadRankings()
    
    // Auto-refresh rankings every 2 seconds (faster updates)
    const refreshInterval = setInterval(() => {
      loadRankings()
    }, 2000)

    return () => clearInterval(refreshInterval)
  }, [])

  const loadRankings = async () => {
    try {
      const [nfts, users] = await Promise.all([
        apiClient.getNFTRankings(),
        apiClient.getUserRankings(),
      ])
      console.log(`📊 Leaderboard updated with ${users.length} users`)
      users.forEach(u => {
        console.log(`   ${u.user_wallet.slice(0, 8)}...${u.user_wallet.slice(-4)}: ${u.nft_count} NFTs`)
      })
      setNftRankings(nfts)
      setUserRankings(users)
      setLoading(false)
    } catch (error) {
      console.error('Error loading rankings:', error)
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return '⭐'
  }

  return (
    <div className="w-full max-w-6xl">
      {/* Main Header */}
      <div className="text-center mb-12">
        <h1 className="text-5xl font-black glow-text mb-2 uppercase">
          🏆 Heritage Leaderboards 🏆
        </h1>
        <p className="text-cyan-400 text-lg font-bold animate-pulse">
          Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>

      {/* Tab Buttons - Centered */}
      <div className="flex gap-6 justify-center mb-12">
        <button
          onClick={() => setSelectedTab('nfts')}
          className={`px-8 py-4 font-black text-lg rounded-xl transform transition-all duration-300 uppercase ${
            selectedTab === 'nfts'
              ? 'btn-primary scale-110 shadow-2xl shadow-purple-500/50'
              : 'bg-slate-800 text-gray-400 hover:text-white border-2 border-slate-700 hover:border-purple-500 hover:scale-105'
          }`}
        >
          🎨 NFTs by Votes
        </button>
        <button
          onClick={() => setSelectedTab('users')}
          className={`px-8 py-4 font-black text-lg rounded-xl transform transition-all duration-300 uppercase ${
            selectedTab === 'users'
              ? 'btn-secondary scale-110 shadow-2xl shadow-pink-500/50'
              : 'bg-slate-800 text-gray-400 hover:text-white border-2 border-slate-700 hover:border-pink-500 hover:scale-105'
          }`}
        >
          👥 Users by NFTs
        </button>
      </div>

      {/* Content Area */}
      <div className="h-96 overflow-auto px-4">
        {loading ? (
          <div className="flex items-center justify-center h-full">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-cyan-400"></div>
              <p className="mt-4 text-lg font-bold glow-text">🎮 Loading...</p>
            </div>
          </div>
        ) : selectedTab === 'nfts' ? (
          <div className="space-y-4">
            {nftRankings.length === 0 ? (
              <p className="text-center text-gray-500 text-lg font-bold">No NFTs ranked yet</p>
            ) : (
              nftRankings.map((ranking) => (
                <div
                  key={ranking.location_id}
                  className="leaderboard-item group"
                >
                  <div className="flex items-center gap-6">
                    {/* Rank Badge */}
                    <div className="text-4xl">
                      {getRankBadge(ranking.rank_position)}
                    </div>

                    {/* NFT Image */}
                    {ranking.nft_image_url && (
                      <div className="relative">
                        <img
                          src={ranking.nft_image_url}
                          alt={ranking.nft_name}
                          className="w-24 h-24 rounded-lg object-cover border-4 border-yellow-400 transform group-hover:scale-110 transition-transform duration-300 shadow-2xl shadow-yellow-500/30"
                        />
                        <div className="absolute -top-2 -right-2 bg-yellow-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-black text-lg">
                          #{ranking.rank_position}
                        </div>
                      </div>
                    )}

                    {/* NFT Info */}
                    <div className="flex-1">
                      <h3 className="text-2xl font-black text-yellow-300 uppercase mb-2">
                        {ranking.nft_name}
                      </h3>
                      <div className="flex items-center gap-3">
                        <span className="text-lg font-bold text-cyan-400">
                          🗳️ {ranking.vote_count} VOTES
                        </span>
                      </div>
                    </div>

                    {/* Vote Count Badge */}
                    <div className="text-right">
                      <div className="text-4xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                        {ranking.vote_count}
                      </div>
                      <p className="text-sm font-bold text-gray-400 uppercase">Votes</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        ) : (
          <div className="space-y-4">
            {userRankings.length === 0 ? (
              <p className="text-center text-gray-500 text-lg font-bold">No users yet</p>
            ) : (
              userRankings.map((ranking) => (
                <div
                  key={ranking.user_wallet}
                  className="leaderboard-item group cursor-pointer"
                  onClick={() => navigate(`/profile/${ranking.user_wallet}`)}
                >
                  <div className="flex items-center gap-6">
                    {/* Rank Badge */}
                    <div className="text-4xl">
                      {getRankBadge(ranking.rank_position)}
                    </div>

                    {/* User Avatar (using first letter) */}
                    <div className="relative">
                      <div className="w-24 h-24 rounded-lg bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center text-3xl font-black border-4 border-cyan-400 transform group-hover:scale-110 transition-transform duration-300 shadow-2xl shadow-cyan-500/30">
                        {ranking.user_wallet[0].toUpperCase()}
                      </div>
                      <div className="absolute -top-2 -right-2 bg-cyan-400 text-slate-900 rounded-full w-8 h-8 flex items-center justify-center font-black text-lg">
                        #{ranking.rank_position}
                      </div>
                    </div>

                    {/* User Info */}
                    <div className="flex-1">
                      <h3 className="text-xl font-black text-cyan-300 uppercase font-mono mb-2">
                        {ranking.user_wallet.slice(0, 8)}...{ranking.user_wallet.slice(-4)}
                      </h3>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="badge-gold">🎨 {ranking.nft_count} NFTs</span>
                        <span className="badge-silver">🗳️ {ranking.vote_count} VOTES</span>
                      </div>
                    </div>

                    {/* View Profile Button */}
                    <div className="text-right">
                      <button
                        className="btn-accent transform hover:scale-110"
                        onClick={(e) => {
                          e.stopPropagation()
                          navigate(`/profile/${ranking.user_wallet}`)
                        }}
                      >
                        View Profile →
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}
