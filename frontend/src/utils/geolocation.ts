// Location verification utility using Haversine formula

/**
 * Calculate distance between two coordinates using Haversine formula
 * Returns distance in meters
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  const R = 6371000; // Earth's radius in meters
  const dLat = toRad(lat2 - lat1)
  const dLon = toRad(lon2 - lon1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}

/**
 * Check if a user is within geofence radius of a location
 */
export function isWithinGeofence(
  userLat: number,
  userLon: number,
  locationLat: number,
  locationLon: number,
  radiusMeters: number = 500
): boolean {
  const distance = calculateDistance(userLat, userLon, locationLat, locationLon)
  return distance <= radiusMeters
}

/**
 * Verify GPS location with timestamp to prevent replay attacks
 */
export function verifyLocationWithTimestamp(
  timestamp: number,
  maxAgeMS: number = 300000 // 5 minutes
): boolean {
  const now = Date.now()
  return now - timestamp <= maxAgeMS
}

/**
 * Generate verification signature (simple implementation)
 * In production, use proper cryptographic signing
 */
export function generateVerificationSignature(
  walletAddress: string,
  latitude: number,
  longitude: number,
  timestamp: number
): string {
  const data = `${walletAddress}${latitude}${longitude}${timestamp}`
  // Simple hash (in production, use proper cryptography)
  let hash = 0
  for (let i = 0; i < data.length; i++) {
    const char = data.charCodeAt(i)
    hash = (hash << 5) - hash + char
    hash = hash & hash // Convert to 32bit integer
  }
  return Math.abs(hash).toString(16)
}
