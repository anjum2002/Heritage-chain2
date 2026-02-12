import { useState, useEffect, useRef } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import apiClient from '../services/api'
import { useApp } from '../context/AppContext'
import type { Ranking, UserRanking } from '../types'
import NFTCard from './NFTCard'
import FilterSort from './FilterSort'
import WalletStatus from './WalletStatus'
import ParticleBackground from './ParticleBackground'

export default function Leaderboards(): JSX.Element {
  const navigate = useNavigate()
  const { nftRankings, userRankings, setNftRankings, setUserRankings } = useApp()
  const [loading, setLoading] = useState(true)
  const [selectedTab, setSelectedTab] = useState<'nfts' | 'users'>('nfts')
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null)
  const cacheRef = useRef({ nfts: null as Ranking[] | null, users: null as UserRanking[] | null, timestamp: 0 })
  const CACHE_DURATION = 5000 // Cache for 5 seconds to avoid rapid refetches

  // Load rankings on mount and setup auto-refresh
  useEffect(() => {
    loadRankings(true) // Initial load with loading state
    
    // Auto-refresh rankings every 15 seconds (reduced from 2s for better performance)
    const refreshInterval = setInterval(() => {
      loadRankings(false) // Background refresh without loading state
    }, 15000)

    return () => clearInterval(refreshInterval)
  }, [])

  const loadRankings = async (showLoading = true) => {
    if (showLoading) setLoading(true)
    try {
      // Use cached data if still fresh
      const now = Date.now()
      if (cacheRef.current.nfts && cacheRef.current.users && (now - cacheRef.current.timestamp) < CACHE_DURATION) {
        setNftRankings(cacheRef.current.nfts)
        setUserRankings(cacheRef.current.users)
        if (showLoading) setLoading(false)
        return
      }

      const [nfts, users] = await Promise.all([
        apiClient.getNFTRankings(),
        apiClient.getUserRankings(),
      ])
      
      // Update cache
      cacheRef.current = { nfts, users, timestamp: Date.now() }
      
      setNftRankings(nfts)
      setUserRankings(users)
      setLastUpdated(new Date())
      if (showLoading) setLoading(false)
    } catch (error) {
      console.error('Error loading rankings:', error)
      if (showLoading) setLoading(false)
    }
  }

  const getRankBadge = (rank: number) => {
    if (rank === 1) return '🥇'
    if (rank === 2) return '🥈'
    if (rank === 3) return '🥉'
    return '⭐'
  }

  return (
    <div className="w-full max-w-7xl mx-auto relative">
      <ParticleBackground />

      <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="py-8 px-6">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-4xl md:text-5xl font-black text-white tracking-tight uppercase flex items-center gap-3">
              <span className="text-yellow-400 drop-shadow-glow">🏆</span>
              <span>Heritage Leaderboards</span>
              <span className="ml-2 text-sm text-cyan-400">Live</span>
            </h1>
            <p className="text-sm text-gray-300 mt-1">
              Last updated: {lastUpdated ? lastUpdated.toLocaleTimeString() : 'Loading...'}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <FilterSort value={'most_voted'} onChange={() => {}} />
            <WalletStatus />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {loading ? (
                <div className="col-span-full p-8 bg-glass/60 rounded-2xl">Loading...</div>
              ) : nftRankings.length === 0 ? (
                <div className="col-span-full p-8 bg-glass/60 rounded-2xl text-center">No NFTs ranked yet</div>
              ) : (
                nftRankings.slice(0, 8).map((r: Ranking, idx: number) => (
                  <div key={r.location_id} className="relative">
                    <div className={`absolute -top-3 -left-3 z-10 ${idx === 0 ? 'text-yellow-400 text-2xl' : idx === 1 ? 'text-slate-300 text-xl' : idx === 2 ? 'text-amber-300 text-xl' : 'text-gray-400'}`}>#{r.rank_position}</div>
                    <NFTCard ranking={r} />
                  </div>
                ))
              )}
            </motion.div>
          </div>

          <aside className="space-y-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="bg-glass/60 backdrop-blur-md border border-gradient-neon rounded-2xl p-4 shadow-glow">
              <div className="flex items-center justify-between mb-2">
                <h3 className="text-lg font-bold text-white">Top Collectors</h3>
                {loading && <span className="text-xs text-cyan-400 animate-pulse">Updating...</span>}
              </div>
              <div className="space-y-3 max-h-96 overflow-auto">
                {userRankings.length === 0 && loading ? (
                  <div className="space-y-2">
                    {[1, 2, 3].map(i => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-lg bg-slate-800/30 animate-pulse">
                        <div className="w-12 h-12 rounded-lg bg-slate-700" />
                        <div className="flex-1">
                          <div className="h-3 bg-slate-700 rounded w-24 mb-1" />
                          <div className="h-2 bg-slate-700 rounded w-32" />
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  userRankings.slice(0, 10).map((u: UserRanking, idx: number) => (
                    <div key={u.user_wallet} className="flex items-center justify-between p-3 rounded-lg hover:scale-[1.01] transition-transform bg-gradient-to-r from-transparent to-transparent">
                      <div className="flex items-center gap-3">
                        <div className={`w-12 h-12 rounded-lg flex items-center justify-center font-bold text-lg ${idx === 0 ? 'bg-gold' : idx === 1 ? 'bg-silver' : idx === 2 ? 'bg-bronze' : 'bg-slate-800'}`}>{idx + 1}</div>
                        <div>
                          <div className="text-sm text-gray-200 font-mono">{u.user_wallet.slice(0, 8)}...{u.user_wallet.slice(-4)}</div>
                          <div className="text-xs text-gray-400">{u.nft_count} NFTs • {u.vote_count} votes</div>
                        </div>
                      </div>
                      <button className="btn-outline text-sm px-3 py-1" onClick={() => navigate(`/profile/${u.user_wallet}`)}>View</button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 }} className="bg-glass/60 backdrop-blur-md border border-slate-700 rounded-2xl p-4">
              <h4 className="text-sm text-gray-300 mb-2">Leaderboard Stats</h4>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-bold text-white">{userRankings.reduce((a, b) => a + (b.nft_count || 0), 0)}</p>
                  <p className="text-xs text-gray-400">Total NFTs Collected</p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{nftRankings.reduce((a, b) => a + (b.vote_count || 0), 0)}</p>
                  <p className="text-xs text-gray-400">Total Votes</p>
                </div>
              </div>
            </motion.div>
          </aside>
        </div>
      </motion.div>
    </div>
  )
}
