import React from 'react'

export default function WalletStatus() {
  // placeholder — integrate with wallet adapter / context for real status
  const connected = true
  const wallet = 'Dq3x...9Abc'

  return (
    <div className="flex items-center gap-3 bg-slate-900/50 px-3 py-2 rounded-lg border border-slate-700">
      <div className="w-3 h-3 rounded-full" style={{ boxShadow: connected ? '0 0 8px #00ffd5' : '0 0 6px #ff9f43', background: connected ? '#00ffd5' : '#ff9f43' }} />
      <div className="text-sm text-gray-200 font-mono">{connected ? wallet : 'Not connected'}</div>
    </div>
  )
}
