import NavBar from '../components/NavBar'
import VotingInterface from '../components/VotingInterface'

export default function NFTGalleryPage(): JSX.Element {
  return (
    <div className="flex flex-col min-h-screen bg-gradient-to-br from-slate-950 via-purple-900 to-slate-950">
      <NavBar />

      <div className="flex-1 overflow-auto py-8">
        <div className="max-w-6xl mx-auto px-4">
          <VotingInterface />
        </div>
      </div>
    </div>
  )
}
