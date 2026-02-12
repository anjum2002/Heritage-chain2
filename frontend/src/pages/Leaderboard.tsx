
import NavBar from '../components/NavBar'
import Leaderboards from '../components/Leaderboards'

export default function LeaderboardPage(): JSX.Element {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      <NavBar />
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <Leaderboards />
      </div>
    </div>
  )
}
