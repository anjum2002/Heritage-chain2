import { Link, useLocation } from 'react-router-dom'
import WalletConnect from './WalletConnect'

export default function NavBar(): JSX.Element {
  const location = useLocation()

  const isActive = (path: string) => {
    return location.pathname === path
      ? 'text-yellow-400 border-b-3 border-yellow-400 font-black'
      : 'text-gray-300 hover:text-cyan-400 font-bold transition-colors duration-300'
  }

  return (
    <nav className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 shadow-2xl shadow-purple-500/50 border-b-2 border-purple-500">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-black glow-text hover:scale-110 transition-transform duration-300 uppercase"
        >
          🏛️ Heritage Chain
        </Link>

        {/* Menu */}
        <div className="hidden md:flex items-center gap-8">
          <Link
            to="/"
            className={`pb-2 border-b-3 transition-all duration-300 text-lg uppercase ${isActive('/')}`}
          >
            🗺️ Map
          </Link>
          <Link
            to="/leaderboard"
            className={`pb-2 border-b-3 transition-all duration-300 text-lg uppercase ${isActive('/leaderboard')}`}
          >
            🏆 Leaderboards
          </Link>
          <Link
            to="/nfts"
            className={`pb-2 border-b-3 transition-all duration-300 text-lg uppercase ${isActive('/nfts')}`}
          >
            🎨 Vote
          </Link>
        </div>

        {/* Wallet */}
        <WalletConnect />
      </div>
    </nav>
  )
}
