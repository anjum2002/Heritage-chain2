import { useState, useEffect } from 'react'
import { useWallet } from '@solana/wallet-adapter-react'
import apiClient from '../services/api'
import type { Ranking, UserNFT } from '../types'

interface VotingInterfaceProps {
  onVoteSuccess?: () => void
}

export default function VotingInterface({ onVoteSuccess }: VotingInterfaceProps): JSX.Element {
  const { publicKey } = useWallet()
  const [rankings, setRankings] = useState<Ranking[]>([])
  const [userNFTs, setUserNFTs] = useState<UserNFT[]>([])
  const [userVotes, setUserVotes] = useState<number[]>([])
  const [loading, setLoading] = useState(false)
  const [voting, setVoting] = useState<number | null>(null)

  useEffect(() => {
    loadData()
  }, [publicKey])

  const loadData = async () => {
    setLoading(true)
    try {
      const [rankingsData, nftsData, votesData] = await Promise.all([
        apiClient.getNFTRankings(),
        publicKey ? apiClient.getUserNFTs(publicKey.toString()) : Promise.resolve([]),
        publicKey ? apiClient.getUserVotes(publicKey.toString()) : Promise.resolve([]),
      ])

      setRankings(rankingsData)
      setUserNFTs(nftsData)
      setUserVotes(votesData.map((v) => v.location_id))
    } catch (error) {
      console.error('Error loading voting data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleVote = async (locationId: number) => {
    if (!publicKey) {
      alert('Please connect your wallet to vote')
      return
    }

    if (userNFTs.length === 0) {
      alert('You must own at least 1 NFT to vote')
      return
    }

    if (userVotes.includes(locationId)) {
      alert('You have already voted for this NFT')
      return
    }

    setVoting(locationId)
    try {
      await apiClient.submitVote(publicKey.toString(), locationId)
      setUserVotes([...userVotes, locationId])
      alert('🎉 Vote submitted successfully!')
      onVoteSuccess?.()
      loadData()
    } catch (error) {
      console.error('Error voting:', error)
      alert('❌ Failed to submit vote')
    } finally {
      setVoting(null)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-purple-500 border-t-cyan-400 mb-4"></div>
          <p className="text-xl font-bold glow-text">🎮 Loading NFTs...</p>
        </div>
      </div>
    )
  }

  const canVote = userNFTs.length > 0

  return (
    <div className="w-full max-w-5xl mx-auto">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-4xl font-black glow-text mb-3 uppercase">🎨 NFT Rankings</h2>
        <p className={`text-lg font-bold ${canVote ? 'text-cyan-400' : 'text-orange-400'}`}>
          {canVote ? '✅ Vote for your favorite NFTs' : '⚠️ Collect an NFT to vote'}
        </p>
      </div>

      {/* NFT Cards Grid */}
      <div className="grid grid-cols-1 gap-8">
        {rankings.length === 0 ? (
          <div className="card-game p-12 text-center">
            <p className="text-2xl font-bold glow-text">🎭 No NFTs ranked yet</p>
          </div>
        ) : (
          rankings.map((ranking, index) => (
            <div
              key={ranking.location_id}
              className="card-nft p-6 group transform transition-all duration-300 hover:-translate-y-2"
            >
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
                {/* NFT Image - Large Display */}
                <div className="flex justify-center">
                  {ranking.nft_image_url ? (
                    <div className="relative">
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl blur-xl opacity-50 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <img
                        src={ranking.nft_image_url}
                        alt={ranking.nft_name}
                        className="w-40 h-40 rounded-xl object-cover border-4 border-yellow-400 relative z-10 group-hover:scale-110 transition-transform duration-300 shadow-2xl shadow-yellow-500/50"
                      />
                      <div className="absolute -top-4 -right-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-slate-900 rounded-full w-12 h-12 flex items-center justify-center font-black text-lg border-2 border-yellow-300 z-20">
                        #{index + 1}
                      </div>
                    </div>
                  ) : (
                    <div className="w-40 h-40 rounded-xl bg-gradient-to-br from-purple-600 to-pink-600 flex items-center justify-center border-4 border-yellow-400">
                      <span className="text-5xl">🎨</span>
                    </div>
                  )}
                </div>

                {/* NFT Info */}
                <div className="md:col-span-2">
                  <div className="mb-4">
                    <h3 className="text-3xl font-black text-yellow-300 mb-2 uppercase">
                      {ranking.nft_name}
                    </h3>
                    <div className="text-lg font-bold text-cyan-400 mb-4">
                      🗳️ {ranking.vote_count} VOTES
                    </div>
                  </div>

                  {/* Vote Stats */}
                  <div className="flex gap-4 mb-6">
                    <div className="bg-slate-900/50 px-4 py-2 rounded-lg border-2 border-purple-500">
                      <p className="text-xs text-gray-400 uppercase font-bold">Rank Position</p>
                      <p className="text-2xl font-black bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent">
                        #{ranking.rank_position}
                      </p>
                    </div>
                    <div className="bg-slate-900/50 px-4 py-2 rounded-lg border-2 border-cyan-500">
                      <p className="text-xs text-gray-400 uppercase font-bold">Total Votes</p>
                      <p className="text-2xl font-black text-cyan-400">{ranking.vote_count}</p>
                    </div>
                  </div>

                  {/* Vote Button */}
                  {canVote && (
                    <button
                      onClick={() => handleVote(ranking.location_id)}
                      disabled={voting === ranking.location_id || userVotes.includes(ranking.location_id)}
                      className={`btn-primary w-full text-lg py-4 font-black transform transition-all duration-300 ${
                        userVotes.includes(ranking.location_id)
                          ? 'opacity-50 cursor-not-allowed'
                          : 'hover:scale-105 active:scale-95'
                      }`}
                    >
                      {voting === ranking.location_id ? (
                        '⏳ VOTING...'
                      ) : userVotes.includes(ranking.location_id) ? (
                        '✅ VOTED'
                      ) : (
                        '⭐ VOTE NOW'
                      )}
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Footer Info */}
      <div className="card-game p-6 mt-8 text-center">
        <div className="space-y-2 text-sm font-bold">
          <p className="text-cyan-400">🔄 Rankings update every hour</p>
          <p className="text-yellow-400">❌ No self-voting allowed (you can't vote for your own NFTs)</p>
          <p className="text-pink-400">🎯 Each NFT collected = 1 vote power</p>
        </div>
      </div>
    </div>
  )
}
