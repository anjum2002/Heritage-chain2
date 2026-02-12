import React from 'react'

export default function FilterSort({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="bg-slate-900/60 border border-slate-700 text-white px-4 py-2 rounded-lg shadow-sm"
      >
        <option value="most_voted">Most Voted</option>
        <option value="recent">Recent</option>
        <option value="trending">Trending</option>
      </select>
    </div>
  )
}
