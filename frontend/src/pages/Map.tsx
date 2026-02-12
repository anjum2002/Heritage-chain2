import { useEffect } from 'react'
import NavBar from '../components/NavBar'
import MapComponent from '../components/MapComponent'
import { useApp } from '../context/AppContext'
import apiClient from '../services/api'

export default function MapPage(): JSX.Element {
  const { setLocations } = useApp()

  useEffect(() => {
    const loadLocations = async () => {
      try {
        const data = await apiClient.getLocations()
        setLocations(data)
      } catch (error) {
        console.error('Error loading locations:', error)
      }
    }

    loadLocations()
  }, [setLocations])

  return (
    <div className="flex flex-col h-screen bg-white">
      <NavBar />
      <div className="flex-1">
        <MapComponent />
      </div>
    </div>
  )
}
