import React from 'react'
import { motion } from 'framer-motion'

export default function VoteProgress({ votes, maxVotes }: { votes: number; maxVotes: number }) {
  const pct = Math.min(100, Math.round((votes / Math.max(1, maxVotes)) * 100))
  return (
    <div className="w-full">
      <div className="w-full bg-slate-800/50 rounded-full h-3 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.8 }}
          className="h-3 bg-gradient-to-r from-cyan-400 via-purple-500 to-pink-500"
        />
      </div>
      <div className="flex items-center justify-between mt-2 text-xs text-gray-400">
        <span>{votes} votes</span>
        <span>{pct}%</span>
      </div>
    </div>
  )
}
