import React from 'react'

export default function ParticleBackground() {
  const particles = new Array(12).fill(0)
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-black to-slate-800 opacity-90" />
      {particles.map((_, i) => (
        <div
          key={i}
          className={`particle particle-${i} bg-gradient-to-r from-purple-600/30 via-cyan-400/20 to-pink-400/20 rounded-full blur-3xl`}
          style={{
            position: 'absolute',
            width: `${80 + (i % 5) * 30}px`,
            height: `${80 + (i % 5) * 30}px`,
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
            transform: `translate(-50%, -50%)`,
            opacity: 0.25,
            animation: `float ${6 + (i % 5)}s ease-in-out ${i % 4}s infinite`,
          }}
        />
      ))}

      <style>{`
        @keyframes float {
          0% { transform: translate(-50%, -50%) translateY(0) }
          50% { transform: translate(-50%, -50%) translateY(-30px) }
          100% { transform: translate(-50%, -50%) translateY(0) }
        }
      `}</style>
    </div>
  )
}
