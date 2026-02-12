// Odisha Monuments and Centurion University Locations
import type { Location } from '../types'

export interface Monument extends Omit<Location, 'nft_name' | 'nft_description' | 'nft_image_url'> {
  nftName: string
  nftDescription: string
  imageUrl: string
  state: string
  category: 'monument' | 'university' | 'beach' | 'temple'
}

export const ODISHA_MONUMENTS: Monument[] = [
  {
    id: 11,
    name: 'Dhauli Shanti Stupa',
    description: 'Historic Buddhist site where Emperor Ashoka embraced Buddhism',
    latitude: 20.1890,
    longitude: 85.8337,
    nftName: 'Dhauli Peace Pagoda NFT',
    nftDescription: 'The white peace pagoda standing majestically on Dhauli hills',
    imageUrl: 'https://images.unsplash.com/photo-1599922860795-5c0e2e9d0b1f?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'monument',
  },
  {
    id: 12,
    name: 'Khandagiri Caves',
    description: 'Ancient Jain rock-cut caves with intricate carvings',
    latitude: 20.2644,
    longitude: 85.7789,
    nftName: 'Khandagiri Caves NFT',
    nftDescription: 'The historic Jain caves carved into the hills',
    imageUrl: 'https://images.unsplash.com/photo-1599922860796-5c0e2e9d0b20?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'monument',
  },
  {
    id: 4,
    name: 'Konark Sun Temple',
    description: 'Ancient sun temple with intricate stone carvings',
    latitude: 19.8870,
    longitude: 86.0906,
    nftName: 'Konark NFT',
    nftDescription: 'The grand chariot temple dedicated to the Sun God',
    imageUrl: 'https://images.unsplash.com/photo-1599922860788-5c0e2e9d0b0e?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'temple',
  },
  {
    id: 13,
    name: 'Chandrabhaga Beach',
    description: 'Pristine beach near Konark Temple, known for golden sands',
    latitude: 19.8856,
    longitude: 86.1075,
    nftName: 'Chandrabhaga Beach NFT',
    nftDescription: 'The golden beach where river meets the sea',
    imageUrl: 'https://images.unsplash.com/photo-1599922860797-5c0e2e9d0b21?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'beach',
  },
  {
    id: 14,
    name: 'Puri Beach',
    description: 'Famous golden beach and sacred pilgrimage destination',
    latitude: 19.8135,
    longitude: 85.8312,
    nftName: 'Puri Golden Beach NFT',
    nftDescription: 'The sacred beach with vibrant sunrise views',
    imageUrl: 'https://images.unsplash.com/photo-1599922860798-5c0e2e9d0b22?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'beach',
  },
  {
    id: 15,
    name: 'Udayagiri Caves',
    description: 'Ancient Jain and Buddhist rock-cut caves',
    latitude: 20.2633,
    longitude: 85.7751,
    nftName: 'Udayagiri Caves NFT',
    nftDescription: 'The twin caves with ancient inscriptions and sculptures',
    imageUrl: 'https://images.unsplash.com/photo-1599922860799-5c0e2e9d0b23?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'monument',
  },
]

export const CENTURION_UNIVERSITY_LOCATIONS: Monument[] = [
  {
    id: 16,
    name: 'Centurion University Cafeteria',
    description: 'Campus cafeteria at CUTM Jatni - gathering spot for students',
    latitude: 20.1753,
    longitude: 85.7057,
    nftName: 'CUTM Cafeteria NFT',
    nftDescription: 'The vibrant campus cafeteria at Centurion University Jatni',
    imageUrl: 'https://images.unsplash.com/photo-1599922860800-5c0e2e9d0b24?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'university',
  },
  {
    id: 17,
    name: 'Centurion Butterfly Garden',
    description: 'Serene butterfly garden at CUTM Jatni campus with diverse flora and fauna',
    latitude: 20.1753,
    longitude: 85.7057,
    nftName: 'CUTM Butterfly Garden NFT',
    nftDescription: 'The beautiful butterfly garden on CUTM Jatni campus',
    imageUrl: 'https://images.unsplash.com/photo-1599922860801-5c0e2e9d0b25?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'university',
  },
  {
    id: 18,
    name: 'Centurion University Library',
    description: 'Central library at CUTM Jatni with extensive collection and study facilities',
    latitude: 20.1753,
    longitude: 85.7057,
    nftName: 'CUTM Library NFT',
    nftDescription: 'The knowledge hub - Centurion University Library at Jatni',
    imageUrl: 'https://images.unsplash.com/photo-1599922860802-5c0e2e9d0b26?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'university',
  },
  {
    id: 19,
    name: 'Centurion University Parlakhemundi Campus',
    description: 'Centurion University campus at Parlakhemundi, Odisha',
    latitude: 18.81,
    longitude: 84.14,
    nftName: 'CUTM Parlakhemundi Campus NFT',
    nftDescription: 'The Centurion University campus at Parlakhemundi',
    imageUrl: 'https://images.unsplash.com/photo-1599922860805-5c0e2e9d0b27?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    category: 'university',
  },
]

export const ALL_NEW_LOCATIONS = [...ODISHA_MONUMENTS, ...CENTURION_UNIVERSITY_LOCATIONS]

// Geofence configuration
export const MONUMENT_GEOFENCE_RADIUS = 500 // meters
export const UNIVERSITY_GEOFENCE_RADIUS = 100 // meters (smaller for campus locations)
