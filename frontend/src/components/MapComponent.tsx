import { useEffect, useRef, useState, useCallback } from 'react'
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet'
import L from 'leaflet'
import { isWithinGeofence } from '../utils/geolocation'
import apiClient from '../services/api'
import { useWallet } from '@solana/wallet-adapter-react'
import { useApp } from '../context/AppContext'
import type { Location } from '../types'

// Fix for Leaflet marker icons
delete (L.Icon.Default.prototype as any)._getIconUrl

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-icon.png',
  shadowUrl:
    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.3.1/images/marker-shadow.png',
})

interface GeolocationState {
  loading: boolean
  position: { latitude: number; longitude: number } | null
  error: string | null
  nearbyLocations: number[]
}

interface Notification {
  id: string
  locationId: number
  locationName: string
  message: string
  timestamp: number
  expiresAt: number
}

function NotificationCountdown({ expiresAt }: { expiresAt: number }) {
  const [timeLeft, setTimeLeft] = useState(Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000)))

  useEffect(() => {
    const interval = setInterval(() => {
      const remaining = Math.max(0, Math.ceil((expiresAt - Date.now()) / 1000))
      setTimeLeft(remaining)
    }, 100)

    return () => clearInterval(interval)
  }, [expiresAt])

  // Format time as MM:SS
  const minutes = Math.floor(timeLeft / 60)
  const seconds = timeLeft % 60

  return (
    <div className="text-xs text-cyan-200 mt-1">
      ⏱️ Auto-dismisses in {minutes}:{seconds.toString().padStart(2, '0')}
    </div>
  )
}

export default function MapComponent(): JSX.Element {
  const mapRef = useRef(null)
  const { publicKey } = useWallet()
  const { locations, setNftRankings, setUserRankings } = useApp()
  const [geolocation, setGeolocation] = useState<GeolocationState>({
    loading: false,
    position: null,
    error: null,
    nearbyLocations: [],
  })
  const [selectedLocation, setSelectedLocation] = useState<Location | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [collecting, setCollecting] = useState<number | null>(null)
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [collectedNFTs, setCollectedNFTs] = useState<number[]>([])
  const previousNearbyRef = useRef<number[]>([])
  const activeNotificationsRef = useRef<Set<number>>(new Set()) // Track which locations have active notifications

  // Debug: Log notifications changes
  useEffect(() => {
    console.log(`📢 Notifications changed. Current count: ${notifications.length}`, notifications.map(n => ({
      name: n.locationName,
      expiresIn: Math.ceil((n.expiresAt - Date.now()) / 1000),
      expiresAt: new Date(n.expiresAt).toLocaleTimeString()
    })))
  }, [notifications])

  // Load already collected NFTs when wallet connects
  useEffect(() => {
    const loadCollectedNFTs = async () => {
      if (!publicKey) {
        setCollectedNFTs([])
        return
      }

      try {
        const userNFTs = await apiClient.getUserNFTs(publicKey.toString())
        const collectedLocationIds = userNFTs.map((nft) => nft.location_id)
        setCollectedNFTs(collectedLocationIds)
        console.log(`📥 Loaded ${collectedLocationIds.length} already collected NFTs`)
      } catch (error) {
        console.error('Error loading collected NFTs:', error)
      }
    }

    loadCollectedNFTs()
  }, [publicKey])

  // Global interval to auto-dismiss expired notifications
  useEffect(() => {
    const interval = setInterval(() => {
      setNotifications(prev => {
        const now = Date.now()
        console.log(`\n🔍 Cleanup check at ${new Date(now).toLocaleTimeString()}`)
        console.log(`   Notifications in state: ${prev.length}`)
        
        prev.forEach((n, idx) => {
          const isExpired = n.expiresAt <= now
          const timeLeft = Math.ceil((n.expiresAt - now) / 1000)
          console.log(`   [${idx}] ${n.locationName}: expires at ${new Date(n.expiresAt).toLocaleTimeString()}, ${timeLeft}s left, ${isExpired ? '❌ EXPIRED' : '✅ ACTIVE'}`)
        })
        
        const active = prev.filter(n => n.expiresAt > now)
        const expired = prev.filter(n => n.expiresAt <= now)
        
        if (expired.length > 0) {
          expired.forEach(n => {
            activeNotificationsRef.current.delete(n.locationId)
            console.log(`🗑️ Removing expired: ${n.locationName}`)
          })
        }
        
        return active
      })
    }, 1000) // check every second

    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    // Only start geolocation when locations are loaded
    if (locations.length > 0) {
      console.log(`📦 Loaded ${locations.length} locations, starting geolocation...`)
      const cleanup = startGeolocation()
      return cleanup // Properly cleanup watch when effect re-runs
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [locations.length, publicKey])

  const startGeolocation = useCallback(() => {
    if (!navigator.geolocation) {
      setGeolocation((prev) => ({
        ...prev,
        error: 'Geolocation is not supported by your browser',
      }))
      return
    }

    if (locations.length === 0) {
      console.log('⏳ Waiting for locations to load...')
      return
    }

    setGeolocation((prev) => ({ ...prev, loading: true }))

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords

        console.log(`📍 Your position: ${latitude.toFixed(6)}, ${longitude.toFixed(6)}`)

        // Check which locations are nearby
        const nearby: number[] = []
        locations.forEach((location) => {
          const radius = location.radius_meters || 500
          
          // Calculate distance for debugging
          const R = 6371000 // Earth radius in meters
          const dLat = ((location.latitude - latitude) * Math.PI) / 180
          const dLon = ((location.longitude - longitude) * Math.PI) / 180
          const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos((latitude * Math.PI) / 180) *
              Math.cos((location.latitude * Math.PI) / 180) *
              Math.sin(dLon / 2) *
              Math.sin(dLon / 2)
          const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
          const distance = R * c

          console.log(`📏 Distance to ${location.name}: ${distance.toFixed(0)}m (radius: ${radius}m)`)

          if (
            isWithinGeofence(
              latitude,
              longitude,
              location.latitude,
              location.longitude,
              radius
            )
          ) {
            nearby.push(location.id)
            console.log(`✅ ${location.name} is NEARBY!`)
          }
        })

        console.log(`🎯 Nearby locations: ${nearby.length}`)

        // Detect NEW nearby locations (entered geofence)
        // On first load (previousNearbyRef is empty), show notifications for ALL nearby locations
        // After that, only show for NEW entries
        const isFirstDetection = previousNearbyRef.current.length === 0
        const newLocations = isFirstDetection 
          ? nearby 
          : nearby.filter((id) => !previousNearbyRef.current.includes(id))

        // Show notification for newly entered geofences (only if not already collected)
        newLocations.forEach((locId) => {
          // Skip if already collected
          if (collectedNFTs.includes(locId)) {
            console.log(`⏭️ Skipping notification for already collected NFT at location ${locId}`)
            return
          }

          // Skip if notification already exists for this location
          if (activeNotificationsRef.current.has(locId)) {
            console.log(`⏭️ Notification already active for location ${locId}`)
            return
          }

          const location = locations.find((l) => l.id === locId)
          if (location) {
            const notificationId = `${location.id}-${Date.now()}`
            const expiresAt = Date.now() + 3 * 60 * 1000 // 3 minutes from now
            const notification: Notification = {
              id: notificationId,
              locationId: location.id,
              locationName: location.name,
              message: isFirstDetection
                ? `🎯 You are at ${location.name}! Collect the NFT now!`
                : `🎉 You have entered the geofence for ${location.name}! Collect the NFT now!`,
              timestamp: Date.now(),
              expiresAt: expiresAt,
            }
            setNotifications((prev) => [...prev, notification])
            
            // Mark this location as having an active notification
            activeNotificationsRef.current.add(locId)
            
            const expiresIn = Math.ceil((expiresAt - Date.now()) / 1000)
            console.log(`🔔 Notification created for ${location.name}`)
            console.log(`   ID: ${notificationId}`)
            console.log(`   Expires at: ${new Date(expiresAt).toLocaleTimeString()}`)
            console.log(`   Expires in: ${expiresIn} seconds`)
            // User can accept/reject anytime to dismiss immediately
          }
        })

        previousNearbyRef.current = nearby

        setGeolocation((prev) => ({
          ...prev,
          loading: false,
          position: { latitude, longitude },
          nearbyLocations: nearby,
          error: null,
        }))
      },
      (error) => {
        setGeolocation((prev) => ({
          ...prev,
          loading: false,
          error: `Geolocation error: ${error.message}`,
        }))
      },
      {
        enableHighAccuracy: true,
        timeout: 10000,
        maximumAge: 0,
      }
    )

    return () => navigator.geolocation.clearWatch(watchId)
  }, [locations, collectedNFTs])

  const handleAcceptNFT = async (notificationId: string, locationId: number) => {
    console.log(`✅ User accepted notification for location ID ${locationId}`)
    
    if (!publicKey || !geolocation.position) {
      alert('Wallet not connected or location not available')
      return
    }

    const location = locations.find((l) => l.id === locationId)
    if (!location) return

    setCollecting(locationId)
    try {
      // First verify the location
      const verifyResult = await apiClient.verifyLocation(
        publicKey.toString(),
        locationId,
        geolocation.position.latitude,
        geolocation.position.longitude,
        Date.now()
      )

      if (!verifyResult.verified) {
        alert(`Verification failed: ${verifyResult.message}`)
        setCollecting(null)
        return
      }

      // Record NFT collection
      const response = await apiClient.collectNFT(
        publicKey.toString(),
        locationId,
        geolocation.position.latitude,
        geolocation.position.longitude,
        Date.now()
      )

      console.log(`📦 NFT collected at ${location.name}`)

      // Remove the original notification
      setNotifications((prev) => prev.filter((n) => n.id !== notificationId))
      activeNotificationsRef.current.delete(locationId) // Allow new notifications for this location

      // Show success notification (auto-dismissed by the global interval after 5s)
      const successId = `success-${locationId}-${Date.now()}`
      setNotifications((prev) => [
        ...prev,
        {
          id: successId,
          locationId: locationId,
          locationName: location.name,
          message: `✅ NFT is collected at ${location.name}!`,
          timestamp: Date.now(),
          expiresAt: Date.now() + 5000, // will be auto-removed by interval
        },
      ])

      setCollectedNFTs((prev) => [...prev, locationId])
      
      // Refresh leaderboard to show updated NFT counts
      console.log(`🔄 Refreshing leaderboard after collection...`)
      await refreshLeaderboard()
      console.log(`✅ Leaderboard refresh complete`)
    } catch (error) {
      console.error('NFT collection error:', error)
      alert('Failed to collect NFT. Please try again.')
    } finally {
      setCollecting(null)
    }
  }

  const handleRejectNFT = (notificationId: string) => {
    // Find the notification to get the location ID before removing
    const notification = notifications.find((n) => n.id === notificationId)
    if (notification) {
      console.log(`❌ User rejected notification for ${notification.locationName}`)
      activeNotificationsRef.current.delete(notification.locationId)
    }
    setNotifications((prev) => prev.filter((n) => n.id !== notificationId))
  }

  const refreshLeaderboard = async () => {
    try {
      const [nfts, users] = await Promise.all([
        apiClient.getNFTRankings(),
        apiClient.getUserRankings(),
      ])
      console.log(`🔄 Leaderboard refreshed after NFT collection`)
      console.log(`   Total users: ${users.length}`)
      users.forEach(u => {
        console.log(`   ${u.user_wallet.slice(0, 8)}...${u.user_wallet.slice(-4)}: ${u.nft_count} NFTs, Rank #${u.rank_position}`)
      })
      setNftRankings(nfts)
      setUserRankings(users)
    } catch (error) {
      console.error('Error refreshing leaderboard:', error)
    }
  }

  const handleCollectNFT = async (location: Location) => {
    if (!publicKey || !geolocation.position) {
      alert('Wallet not connected or location not available')
      return
    }

    setCollecting(location.id)
    try {
      // First verify the location
      const verifyResult = await apiClient.verifyLocation(
        publicKey.toString(),
        location.id,
        geolocation.position.latitude,
        geolocation.position.longitude,
        Date.now()
      )

      if (!verifyResult.verified) {
        alert(`Verification failed: ${verifyResult.message}`)
        setCollecting(null)
        return
      }

      // Record NFT collection
      const response = await apiClient.collectNFT(
        publicKey.toString(),
        location.id,
        geolocation.position.latitude,
        geolocation.position.longitude,
        Date.now()
      )

      // Show success notification (auto-dismissed by the global interval after 5s)
      const notificationId = `collect-${location.id}-${Date.now()}`
      setNotifications((prev) => [
        ...prev,
        {
          id: notificationId,
          locationId: location.id,
          locationName: location.name,
          message: `✅ NFT is collected at ${location.name}!`,
          timestamp: Date.now(),
          expiresAt: Date.now() + 5000, // will be auto-removed by interval
        },
      ])

      setCollectedNFTs((prev) => [...prev, location.id])
      setSelectedLocation(null)
      
      // Refresh leaderboard to show updated NFT counts
      await refreshLeaderboard()
    } catch (error) {
      console.error('NFT collection error:', error)
      alert('Failed to collect NFT. Please try again.')
    } finally {
      setCollecting(null)
    }
  }

  const handleVerifyLocation = async (location: Location) => {
    if (!publicKey || !geolocation.position) {
      alert('Wallet not connected or location not available')
      return
    }

    setVerifying(true)
    try {
      const result = await apiClient.verifyLocation(
        publicKey.toString(),
        location.id,
        geolocation.position.latitude,
        geolocation.position.longitude,
        Date.now()
      )

      if (result.verified) {
        alert(`Location verified! Distance: ${result.distance.toFixed(2)}m. You can now mint the NFT!`)
      } else {
        alert(`Verification failed: ${result.message}`)
      }
    } catch (error) {
      console.error('Verification error:', error)
      alert('Failed to verify location. Please try again.')
    } finally {
      setVerifying(false)
    }
  }

  const center: [number, number] = [20.5937, 78.9629] // Center of India

  return (
    <div className="relative w-full h-full bg-gray-100">
      <MapContainer center={center} zoom={5} style={{ height: '100%', width: '100%' }} ref={mapRef}>
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />

        {/* User position */}
        {geolocation.position && (
          <>
            <Marker
              position={[geolocation.position.latitude, geolocation.position.longitude]}
              icon={
                new L.Icon({
                  iconUrl:
                    'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-blue.png',
                  shadowUrl:
                    'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
                  iconSize: [25, 41],
                  iconAnchor: [12, 41],
                  popupAnchor: [1, -34],
                })
              }
            >
              <Popup>Your Location</Popup>
            </Marker>
          </>
        )}

        {/* Location markers and geofences */}
        {locations.map((location) => (
          <div key={location.id}>
            {/* Geofence circle */}
            <Circle
              center={[location.latitude, location.longitude]}
              radius={location.radius_meters || 500}
              pathOptions={{
                color:
                  geolocation.nearbyLocations.includes(location.id) ? '#10b981' : '#cbd5e1',
                weight: 2,
                opacity: 0.5,
                fillOpacity: 0.1,
              }}
            />

            {/* Location marker */}
            <Marker position={[location.latitude, location.longitude]}>
              <Popup>
                <div className="text-sm">
                  <h3 className="font-bold mb-1">{location.name}</h3>
                  <p className="text-xs text-gray-600">{location.description}</p>
                  <p className="text-xs text-gray-500 mt-2">
                    {geolocation.nearbyLocations.includes(location.id) ? '✅ In Range' : '❌ Out of Range'}
                  </p>
                  <button
                    onClick={() => setSelectedLocation(location)}
                    className="mt-2 px-3 py-1 bg-primary text-white text-xs rounded hover:bg-secondary"
                  >
                    Details
                  </button>
                </div>
              </Popup>
            </Marker>
          </div>
        ))}
      </MapContainer>

      {/* Notifications */}
      <div className="fixed top-20 left-4 space-y-2 max-w-sm pointer-events-none z-50" style={{ zIndex: 9999 }}>
        {notifications.map((notification) => {
          const isSuccess = notification.message.includes('is collected')
          return (
            <div
              key={notification.id}
              className={`bg-gradient-to-r ${isSuccess ? 'from-green-500 to-emerald-600' : 'from-blue-500 to-purple-600'} text-white px-6 py-4 rounded-lg shadow-2xl border-4 border-cyan-400 ${isSuccess ? '' : 'animate-persistent-pulse'} pointer-events-auto`}
              style={{ minWidth: '320px' }}
            >
              <p className="text-sm font-bold mb-2">{notification.message}</p>
              {!isSuccess && <NotificationCountdown expiresAt={notification.expiresAt} />}
              {!isSuccess && (
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => handleAcceptNFT(notification.id, notification.locationId)}
                    disabled={collecting === notification.locationId}
                    className="flex-1 px-3 py-2 bg-green-500 hover:bg-green-600 text-white font-bold rounded transition-all disabled:bg-gray-500 disabled:cursor-not-allowed text-xs uppercase"
                  >
                    {collecting === notification.locationId ? '⏳ Collecting...' : '✅ Accept'}
                  </button>
                  <button
                    onClick={() => handleRejectNFT(notification.id)}
                    disabled={collecting === notification.locationId}
                    className="flex-1 px-3 py-2 bg-red-500 hover:bg-red-600 text-white font-bold rounded transition-all disabled:bg-gray-500 disabled:cursor-not-allowed text-xs uppercase"
                  >
                    ❌ Reject
                  </button>
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Status panel */}
      <div className="absolute top-4 left-4 bg-white rounded-lg shadow-lg p-4 max-w-sm max-h-96 overflow-y-auto">
        <h3 className="font-bold text-lg mb-2">📍 GPS Status</h3>
        {geolocation.loading && <p className="text-sm text-gray-600">Getting location...</p>}
        {geolocation.error && <p className="text-sm text-red-600">{geolocation.error}</p>}
        {geolocation.position && (
          <>
            <p className="text-xs text-gray-600 mb-2">
              📌 {geolocation.position.latitude.toFixed(6)}, {geolocation.position.longitude.toFixed(6)}
            </p>
            
            {/* Show distances to CUTM locations for debugging */}
            <div className="mb-3 pb-3 border-b">
              <p className="text-xs font-bold text-purple-600 mb-1">Distances to CUTM:</p>
              {locations.filter(l => l.name.includes('Centurion')).map(location => {
                const R = 6371000
                const dLat = ((location.latitude - geolocation.position!.latitude) * Math.PI) / 180
                const dLon = ((location.longitude - geolocation.position!.longitude) * Math.PI) / 180
                const a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
                  Math.cos((geolocation.position!.latitude * Math.PI) / 180) *
                  Math.cos((location.latitude * Math.PI) / 180) *
                  Math.sin(dLon / 2) * Math.sin(dLon / 2)
                const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
                const distance = R * c
                const inRange = distance <= (location.radius_meters || 500)
                
                return (
                  <p key={location.id} className={`text-xs ${inRange ? 'text-green-600 font-bold' : 'text-gray-500'}`}>
                    {inRange ? '✅' : '📏'} {location.name}: {distance.toFixed(0)}m / {location.radius_meters}m
                  </p>
                )
              })}
            </div>

            {geolocation.nearbyLocations.length > 0 && (
              <div className="mt-3">
                <p className="text-sm font-medium text-success mb-2">
                  🎯 {geolocation.nearbyLocations.length} nearby location(s)!
                </p>
                {geolocation.nearbyLocations.map((locId) => {
                  const location = locations.find((l) => l.id === locId)
                  if (!location) return null
                  const isCollected = collectedNFTs.includes(locId)
                  return (
                    <button
                      key={locId}
                      onClick={() => handleCollectNFT(location)}
                      disabled={collecting === locId || isCollected}
                      className={`block w-full mt-2 px-3 py-2 text-white text-xs rounded font-bold transition-all ${
                        isCollected
                          ? 'bg-gray-400 cursor-not-allowed'
                          : collecting === locId
                          ? 'bg-yellow-500 animate-pulse'
                          : 'bg-gradient-to-r from-green-500 to-emerald-600 hover:scale-105 active:scale-95'
                      }`}
                    >
                      {isCollected
                        ? `✅ Collected at ${location.name}`
                        : collecting === locId
                        ? `⏳ Collecting...`
                        : `🎁 Collect NFT at ${location.name}`}
                    </button>
                  )
                })}
              </div>
            )}
          </>
        )}
      </div>

      {/* Location details modal */}
      {selectedLocation && (
        <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-lg p-6 max-w-md border-2 border-purple-500">
            <h2 className="text-2xl font-black text-yellow-300 mb-4 uppercase">{selectedLocation.name}</h2>
            {selectedLocation.nft_image_url && (
              <img
                src={selectedLocation.nft_image_url}
                alt={selectedLocation.name}
                className="w-full h-48 object-cover rounded-lg mb-4 border-4 border-cyan-400"
              />
            )}
            <p className="text-sm text-gray-300 mb-2">{selectedLocation.description}</p>
            <p className="text-xs text-cyan-400 mb-2 font-bold">🎨 NFT: {selectedLocation.nft_name}</p>
            <p className="text-xs text-purple-300 mb-4">📍 Geofence Radius: {selectedLocation.radius_meters || 500}m</p>

            <div className="flex gap-2">
              {geolocation.nearbyLocations.includes(selectedLocation.id) && (
                <button
                  onClick={() => handleCollectNFT(selectedLocation)}
                  disabled={collecting === selectedLocation.id}
                  className="flex-1 px-4 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white font-bold rounded-lg hover:scale-105 active:scale-95 transition-all disabled:bg-gray-500 uppercase text-sm"
                >
                  {collecting === selectedLocation.id ? '⏳ Collecting...' : '🎁 Collect NFT'}
                </button>
              )}
              <button
                onClick={() => setSelectedLocation(null)}
                className="flex-1 px-4 py-3 bg-gray-600 text-white font-bold rounded-lg hover:bg-gray-700 transition-all uppercase text-sm"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
