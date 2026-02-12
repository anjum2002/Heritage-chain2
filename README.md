# Heritage Chain - Location-Based NFT Collection Platform

A decentralized application for collecting NFTs of historical monuments and managing user rankings based on visits and voting.

## Project Overview

**Heritage Chain** is a location-based NFT platform built on Solana Devnet that allows tourists to:
- Collect NFTs near 10 famous Indian monuments (500m radius detection)
- Vote on and rank NFTs
- Build public profiles showing their NFT collections
- Compete on leaderboards based on NFT count

## Tech Stack

### Frontend
- **Framework**: React.js + TypeScript
- **Map**: Leaflet + OpenStreetMap
- **UI**: Tailwind CSS
- **Wallet**: @solana/wallet-adapter-react
- **State**: React Context + Hooks

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: PostgreSQL
- **Cache**: Redis
- **API**: REST + WebSocket

### Blockchain
- **Chain**: Solana Devnet
- **Language**: Rust + Anchor Framework
- **Token Standard**: SPL Token (NFTs)

### Storage
- **Images**: NFT.Storage (free, permanent)
- **Metadata**: Solana on-chain
- **Database**: PostgreSQL

## Project Structure

```
Heritage-Chain/
├── frontend/                 # React.js application
│   ├── src/
│   │   ├── components/      # React components
│   │   ├── pages/           # Page components
│   │   ├── services/        # API & blockchain services
│   │   ├── context/         # React context
│   │   ├── types/           # TypeScript types
│   │   ├── utils/           # Utility functions
│   │   ├── data/            # Monument data
│   │   └── App.tsx
│   └── package.json
│
├── backend/                  # Node.js server
│   ├── src/
│   │   ├── routes/          # API routes
│   │   ├── services/        # Business logic
│   │   ├── models/          # Database models
│   │   ├── middleware/      # Express middleware
│   │   ├── utils/           # Utility functions
│   │   ├── types/           # TypeScript types
│   │   └── index.ts         # Entry point
│   ├── migrations/          # Database migrations
│   ├── .env.example
│   └── package.json
│
├── programs/                 # Solana smart contracts
│   └── heritage-nft/        # NFT minting contract
│       ├── programs/
│       │   └── heritage-nft/
│       │       ├── src/
│       │       │   ├── lib.rs
│       │       │   └── instructions/ 
│       │       └── Cargo.toml
│       └── Anchor.toml
│
└── docs/                     # Documentation
    ├── API.md
    ├── SETUP.md
    └── ARCHITECTURE.md
```

## Key Features

✅ **Location-Based NFT Minting**
- 500m geofence around 10 tourist locations
- One NFT per location per user
- Different NFTs for each monument

✅ **GPS Verification**
- Browser Geolocation API
- Haversine formula for distance calculation
- Timestamp validation to prevent replay attacks

✅ **NFT Storage**
- Original images (10MB) on NFT.Storage
- Metadata on Solana blockchain
- User NFT records in PostgreSQL

✅ **Voting & Ranking System**
- Users with ≥1 NFT can vote
- No self-voting allowed
- One vote per NFT per user
- Dynamic rankings updated hourly

✅ **Leaderboards**
- NFT Leaderboard (by vote count)
- User Leaderboard (by NFT count)
- Real-time updates

✅ **User Profiles**
- Wallet address display
- NFT collection gallery
- Visit statistics
- Public profile viewing

## Getting Started

### Prerequisites
- Node.js 16+
- Rust + Cargo (for smart contracts)
- Solana CLI
- PostgreSQL
- Redis (optional, for caching)

### Installation

1. **Clone and Setup**
```bash
cd Heritage-Chain
npm install
```

2. **Frontend Setup**
```bash
cd frontend
npm install
npm start
```

3. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Update .env with your configuration
npm run dev
```

4. **Smart Contract Setup**
```bash
cd programs/heritage-nft
anchor build
anchor deploy --provider.cluster devnet
```

## Environment Configuration

Create `.env` files in frontend and backend directories with:
- Solana RPC endpoint
- NFT.Storage API key
- Database connection string
- PostgreSQL credentials
- Redis URL

## API Documentation

See [API.md](docs/API.md) for detailed endpoint documentation.

## Database Schema

See [database-schema.sql](database/schema.sql) for the complete schema.

## Deployment

- **Frontend**: Vercel, Netlify, or Railway
- **Backend**: Railway, Render, or Heroku (free tier)
- **Smart Contracts**: Solana Devnet

## Future Enhancements

- Mainnet deployment
- Additional monuments/locations
- NFT marketplace
- Social features
- Mobile app
- Advanced analytics

## License

MIT

## Contributing

Contributions are welcome! Please open issues and submit pull requests.
