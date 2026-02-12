import React from 'react'
import { motion } from 'framer-motion'
import type { Ranking } from '../types'
import VoteProgress from './VoteProgress'

export default function NFTCard({ ranking }: { ranking: Ranking }) {
  return (
    <motion.div
      layout
      whileHover={{ scale: 1.02 }}
      className="bg-glass/60 backdrop-blur-md border border-gradient-neon rounded-2xl p-4 shadow-glow transition-transform"
    >
      <div className="flex gap-4 items-center">
        <div className="w-32 h-32 rounded-xl perspective">
          <motion.img
            src={ranking.nft_image_url || ''}
            alt={ranking.nft_name}
            className="w-full h-full object-cover rounded-xl transform-gpu hover:rotate-3 hover:-translate-y-1 transition-transform duration-500 shadow-2xl"
            whileHover={{ rotateY: 6 }}
          />
        </div>

        <div className="flex-1">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-xl font-extrabold text-white tracking-wide">{ranking.nft_name}</h3>
              <p className="text-sm text-gray-300 mt-1">{ranking.location_name}</p>
            </div>
            <div className="text-right">
              <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">{ranking.vote_count}</div>
              <div className="text-xs text-gray-400">Votes</div>
            </div>
          </div>

          <div className="mt-3">
            <VoteProgress votes={ranking.vote_count || 0} maxVotes={Math.max(1, ranking.vote_count || 1)} />
          </div>

          <div className="mt-4 flex items-center gap-3">
            <motion.button whileTap={{ scale: 0.96 }} className="btn-neon px-4 py-2 rounded-lg font-bold">💚 Vote</motion.button>
            <button className="btn-outline px-3 py-2 rounded-lg">Details</button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
