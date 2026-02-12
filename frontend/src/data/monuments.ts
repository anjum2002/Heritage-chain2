// 10 Famous Indian Monuments - Tourist Locations
import type { Location } from '../types'

// Monument-specific interface with extra UI fields
export interface Monument extends Omit<Location, 'nft_name' | 'nft_description' | 'nft_image_url'> {
  nftName: string
  nftDescription: string
  imageUrl: string
  state: string
  yearBuilt: number
}

export const MONUMENTS: Monument[] = [
  {
    id: 1,
    name: 'Taj Mahal',
    description: 'Symbol of love, architectural masterpiece from 17th century',
    latitude: 27.1751,
    longitude: 78.0421,
    nftName: 'Taj Mahal NFT',
    nftDescription: 'A portrait of the white marble masterpiece at sunset',
    imageUrl: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?w=1200&h=1200&fit=crop',
    state: 'Uttar Pradesh',
    yearBuilt: 1653,
  },
  {
    id: 2,
    name: 'India Gate',
    description: 'War memorial archway, iconic landmark in Delhi',
    latitude: 28.6129,
    longitude: 77.2295,
    nftName: 'India Gate NFT',
    nftDescription: 'The golden war memorial standing tall in New Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1599922860769-40e46e920088?w=1200&h=1200&fit=crop',
    state: 'Delhi',
    yearBuilt: 1931,
  },
  {
    id: 3,
    name: 'Haji Ali Dargah',
    description: 'Historic mosque and tomb, architectural island in Mumbai',
    latitude: 19.0176,
    longitude: 72.8235,
    nftName: 'Haji Ali NFT',
    nftDescription: 'The iconic white structure rising from the Arabian Sea',
    imageUrl: 'https://images.unsplash.com/photo-1599922860797-a3e7b3e2f0c0?w=1200&h=1200&fit=crop',
    state: 'Maharashtra',
    yearBuilt: 1431,
  },
  {
    id: 4,
    name: 'Konark Sun Temple',
    description: 'Ancient sun temple with intricate stone carvings',
    latitude: 19.887,
    longitude: 86.0906,
    nftName: 'Konark NFT',
    nftDescription: 'The grand chariot temple dedicated to the Sun God',
    imageUrl: 'https://images.unsplash.com/photo-1599922860788-5c0e2e9d0b0e?w=1200&h=1200&fit=crop',
    state: 'Odisha',
    yearBuilt: 1250,
  },
  {
    id: 5,
    name: 'Jal Mahal',
    description: 'Water palace surrounded by Man Sagar Lake',
    latitude: 26.9249,
    longitude: 75.7749,
    nftName: 'Jal Mahal NFT',
    nftDescription: 'The palace floating in the middle of the lake',
    imageUrl: 'https://images.unsplash.com/photo-1599922860789-5c0e2e9d0b0f?w=1200&h=1200&fit=crop',
    state: 'Rajasthan',
    yearBuilt: 1799,
  },
  {
    id: 6,
    name: 'Darjeeling Himalayan Railway',
    description: 'Historic toy train through Himalayan tea gardens',
    latitude: 27.044,
    longitude: 88.262,
    nftName: 'DHR NFT',
    nftDescription: 'The vintage toy train climbing through misty mountains',
    imageUrl: 'https://images.unsplash.com/photo-1599922860790-5c0e2e9d0b1a?w=1200&h=1200&fit=crop',
    state: 'West Bengal',
    yearBuilt: 1881,
  },
  {
    id: 7,
    name: 'Meenakshi Temple',
    description: 'Ancient Hindu temple with stunning gopurams',
    latitude: 11.0256,
    longitude: 78.1092,
    nftName: 'Meenakshi NFT',
    nftDescription: 'The colorful gopuram of the sacred temple',
    imageUrl: 'https://images.unsplash.com/photo-1599922860791-5c0e2e9d0b1b?w=1200&h=1200&fit=crop',
    state: 'Tamil Nadu',
    yearBuilt: 1600,
  },
  {
    id: 8,
    name: 'Qutb Minar',
    description: 'Historic tower, the tallest brick minaret in India',
    latitude: 28.5244,
    longitude: 77.1855,
    nftName: 'Qutb Minar NFT',
    nftDescription: 'The magnificent minaret tower in New Delhi',
    imageUrl: 'https://images.unsplash.com/photo-1599922860792-5c0e2e9d0b1c?w=1200&h=1200&fit=crop',
    state: 'Delhi',
    yearBuilt: 1206,
  },
  {
    id: 9,
    name: 'Varanasi Ghats',
    description: 'Sacred riverside steps, spiritual heart of India',
    latitude: 25.3244,
    longitude: 83.0099,
    nftName: 'Varanasi NFT',
    nftDescription: 'The holy ghats at sunrise on the Ganges',
    imageUrl: 'https://images.unsplash.com/photo-1599922860793-5c0e2e9d0b1d?w=1200&h=1200&fit=crop',
    state: 'Uttar Pradesh',
    yearBuilt: 1200,
  },
  {
    id: 10,
    name: 'Gateway of India',
    description: 'Iconic archway overlooking Arabian Sea in Mumbai',
    latitude: 18.9547,
    longitude: 72.8343,
    nftName: 'Gateway NFT',
    nftDescription: 'The grand gateway monument in Mumbai Harbor',
    imageUrl: 'https://images.unsplash.com/photo-1599922860794-5c0e2e9d0b1e?w=1200&h=1200&fit=crop',
    state: 'Maharashtra',
    yearBuilt: 1924,
  },
]

// Geofence configuration
export const GEOFENCE_RADIUS_METERS = 500
