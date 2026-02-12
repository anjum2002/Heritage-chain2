import { createContext, useContext, useState, ReactNode } from 'react'
import type { User, Location, Ranking, UserRanking } from '../types'

interface AppContextType {
  user: User | null
  setUser: (user: User | null) => void
  locations: Location[]
  setLocations: (locations: Location[]) => void
  nftRankings: Ranking[]
  setNftRankings: (rankings: Ranking[]) => void
  userRankings: UserRanking[]
  setUserRankings: (rankings: UserRanking[]) => void
  loading: boolean
  setLoading: (loading: boolean) => void
  error: string | null
  setError: (error: string | null) => void
}

const AppContext = createContext<AppContextType | undefined>(undefined)

interface AppProviderProps {
  children: ReactNode
}

export function AppProvider({ children }: AppProviderProps): JSX.Element {
  const [user, setUser] = useState<User | null>(null)
  const [locations, setLocations] = useState<Location[]>([])
  const [nftRankings, setNftRankings] = useState<Ranking[]>([])
  const [userRankings, setUserRankings] = useState<UserRanking[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const value: AppContextType = {
    user,
    setUser,
    locations,
    setLocations,
    nftRankings,
    setNftRankings,
    userRankings,
    setUserRankings,
    loading,
    setLoading,
    error,
    setError,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp(): AppContextType {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
