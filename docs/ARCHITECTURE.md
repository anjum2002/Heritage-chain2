# System Architecture - Heritage Chain

## Overview

Heritage Chain is a three-tier architecture combining modern web technologies with blockchain for location-based NFT collection.

## Architecture Diagram

```
┌─────────────────────────────────────────────────────────────┐
│                     PRESENTATION LAYER                       │
│                   (React.js Frontend)                        │
│                                                               │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────────┐  │
│  │ Map Component│  │ Leaderboards │  │  User Profiles   │  │
│  └──────┬───────┘  └──────┬───────┘  └────────┬─────────┘  │
│         │                 │                    │             │
│  ┌──────┴─────────────────┴────────────────────┴───────────┐ │
│  │     React Hooks & Context (State Management)            │ │
│  └──────┬─────────────────────────────────────────────────┘ │
└─────────┼──────────────────────────────────────────────────┘
          │ REST API & WebSocket
          ▼
┌─────────────────────────────────────────────────────────────┐
│                    APPLICATION LAYER                        │
│                  (Node.js/Express Backend)                 │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐  │
│  │              API Routes & Endpoints                   │  │
│  │  /users  /locations  /nfts  /votes  /rankings        │  │
│  └──────────────┬───────────────────────────────────────┘  │
│                 │                                            │
│  ┌──────────────▼───────────────────────────────────────┐  │
│  │           Business Logic Services                    │  │
│  │  • LocationVerificationService                       │  │
│  │  • RankingCalculationService                         │  │
│  │  • NFTMintingService                                 │  │
│  │  • VotingService                                     │  │
│  └──────────────┬───────────────────────────────────────┘  │
│                 │                                            │
│  ┌──────────────▼───────────────────────────────────────┐  │
│  │          Database Models & Queries                   │  │
│  │  Users | Locations | UserNFTs | Votes | Rankings    │  │
│  └──────────────┬───────────────────────────────────────┘  │
└─────────────────┼──────────────────────────────────────────┘
                  │
        ┌─────────┴──────────┬──────────────┐
        ▼                    ▼              ▼
┌───────────────┐   ┌──────────────┐  ┌──────────────┐
│ PostgreSQL DB │   │ Solana Chain │  │ NFT.Storage  │
│ (User Data,   │   │ (On-chain    │  │ (Images on   │
│  Votes,       │   │  NFT Records,│  │  IPFS)       │
│  Rankings)    │   │  Vote Data)  │  │              │
└───────────────┘   └──────────────┘  └──────────────┘
```

## Component Details

### 1. Frontend Layer (React.js)

**Technology Stack:**
- React 18 with TypeScript
- Leaflet for mapping (OpenStreetMap)
- Solana wallet-adapter for blockchain interaction
- Tailwind CSS for styling

**Key Components:**
- **MapComponent**: Displays map with monuments, geofence circles, user location
- **WalletConnect**: Wallet connection and account management
- **NFTMinter**: NFT collection UI when user is in geofence
- **VotingInterface**: Vote for NFTs leaderboard
- **Leaderboards**: NFT and user rankings display
- **UserProfile**: Public profile with NFT collection

**Services:**
- `api.ts`: REST API client for backend communication
- `solana.ts`: Solana blockchain interaction (minting, transactions)
- `nftStorage.ts`: Upload/retrieve images from NFT.Storage

### 2. Application Layer (Node.js/Express)

**Server Structure:**
```
backend/
├── src/
│   ├── index.ts              # Main server entry
│   ├── database/
│   │   ├── connection.ts      # PostgreSQL pool
│   │   └── models.ts          # Database operations
│   ├── routes/
│   │   ├── users.ts           # User endpoints
│   │   ├── locations.ts       # Location endpoints
│   │   ├── nfts.ts            # NFT minting endpoints
│   │   ├── votes.ts           # Voting endpoints
│   │   ├── rankings.ts        # Ranking endpoints
│   │   └── verification.ts    # GPS verification endpoints
│   ├── services/
│   │   ├── rankingService.ts  # Hourly ranking updates
│   │   └── verificationService.ts
│   └── middleware/
│       └── index.ts           # Error handling, logging
```

**Key Features:**
- RESTful API endpoints for all operations
- JWT-based wallet signature verification
- Haversine formula for GPS distance calculation
- Cron-based ranking scheduler (hourly updates)
- Connection pooling for PostgreSQL

### 3. Database Layer (PostgreSQL)

**Schema:**
```sql
users
├── wallet_address (PK)
├── total_nfts
├── total_votes
└── created_at, updated_at

locations
├── id (PK)
├── name, description
├── latitude, longitude
├── nft_name, nft_image_url, nft_image_cid
└── metadata_uri

user_nfts
├── id (PK)
├── user_wallet (FK)
├── location_id (FK)
├── mint_address
└── minted_at

votes
├── id (PK)
├── voter_wallet (FK)
├── location_id (FK)
└── voted_at

rankings
├── location_id (PK)
├── vote_count
├── rank_position
└── updated_at

user_rankings
├── user_wallet (PK)
├── nft_count
├── rank_position
└── updated_at

verification_logs (audit trail)
├── user_wallet (FK)
├── location_id (FK)
├── latitude, longitude, distance_meters
├── verified (BOOLEAN)
└── verification_timestamp
```

### 4. Blockchain Layer (Solana Devnet)

**Smart Contract (Rust/Anchor):**
```rust
Programs:
├── mint_location_nft(location_id, nft_name, uri)
│   └── Creates NFT for location
│   └── Records in on-chain NFTRecord
│   └── Emits NFTMinted event
│
├── vote_for_nft(nft_mint)
│   └── Increments vote count
│   └── Validates user has ≥1 NFT
│   └── Prevents self-voting
│   └── Emits VoteCast event
│
└── Accounts:
    ├── NFTRecord (stores NFT metadata)
    └── Vote tracking on-chain
```

**Key Features:**
- One NFT per location per user
- Vote counting stored on-chain
- Immutable vote records
- Event logging for all transactions

### 5. Storage Layer (NFT.Storage/IPFS)

**Image Storage:**
- 10MB high-quality monument images
- Permanent, distributed IPFS storage
- CID-based retrieval
- No server maintenance needed

**Benefits:**
- Free tier (1GB/month)
- Globally distributed
- Permanent storage guarantee
- IPFS standard protocol

## Data Flow

### User Mints NFT Flow:
```
1. User enters 500m radius of monument
2. Map detects proximity (browser geolocation)
3. User clicks "Collect NFT" button
4. Frontend sends to backend for verification:
   POST /verify/location
   └── Backend calculates distance (Haversine)
   └── Logs verification attempt
   └── Returns verification result
5. If verified, frontend triggers mint:
   POST /nfts/mint-request
   └── Backend checks location uniqueness
   └── Generates Solana transaction
   └── Returns to frontend
6. Frontend sends to user's wallet:
   └── User signs transaction
   └── Solana executes smart contract
   └── NFT minted to user's account
7. Frontend records on backend:
   POST /nfts/record-mint
   └── Backend records mint in PostgreSQL
   └── Updates user NFT count
   └── Returns confirmation
```

### Voting Flow:
```
1. User opens voting interface
2. Frontend loads rankings:
   GET /rankings/nfts
   └── Backend queries PostgreSQL
   └── Returns ordered by votes
3. User votes for NFT:
   POST /votes
   └── Backend validates:
      ✓ User has ≥1 NFT
      ✓ User hasn't voted for this NFT yet
      ✓ User isn't the NFT owner
   └── Records vote in PostgreSQL
   └── (Optional) Records on Solana
4. Rankings update (hourly):
   POST /rankings/update
   └── Cron job runs at :00 each hour
   └── Recalculates rankings
   └── Updates rank positions
   └── Caches results
```

### Ranking Update Flow:
```
Hourly Cron Job (00:00 every hour):
1. Query all votes per location
2. Sort locations by vote count
3. Assign rank positions
4. Update rankings table
5. Repeat for user rankings
6. Cache in Redis (optional)
7. Emit signals to connected WebSocket clients
```

## Security Considerations

### GPS Spoofing Prevention:
- **Timestamp Validation**: Location must be recent (< 5 min)
- **Distance Calculation**: Backend verifies distance independently
- **One-per-location**: Database constraint prevents duplicates
- **Verification Logs**: All attempts recorded for audit

### Voting Security:
- **NFT Ownership**: Verified by querying on-chain NFT records
- **Self-voting Prevention**: Compare voter wallet with NFT owner
- **Double-voting Prevention**: Database unique constraint

### Blockchain Security:
- **Smart Contract Auditing**: Review before mainnet
- **Rate Limiting**: Consider for preventing spam
- **Event Logging**: All transactions immutable on-chain

## Scalability

### Current Limits:
- 10 locations (easily expandable)
- 1 hour ranking update interval
- PostgreSQL for up to 100K users

### Future Optimizations:
- Redis caching for frequently accessed rankings
- Database indexing on hot queries
- GraphQL API for efficient data fetching
- WebSocket subscriptions for real-time updates
- Solana Program Library (SPL) for better NFT standard
- IPFS clustering for faster image delivery

## Deployment Architecture

### Development:
- Frontend: `localhost:3000` (Vite dev server)
- Backend: `localhost:3001` (Node dev server with hot reload)
- Database: Local PostgreSQL
- Blockchain: Solana Devnet

### Production:
- Frontend: Vercel/Netlify CDN
- Backend: Railway/Render with load balancer
- Database: Managed PostgreSQL (AWS RDS, Railway)
- Cache: Redis cluster
- Blockchain: Solana Devnet (or Mainnet)
- Images: NFT.Storage (global IPFS)

## API Rate Limits (Recommended)

```
GET /api/* : 100 requests/minute per IP
POST /api/votes : 10 requests/minute per user
POST /nfts/record-mint : 5 requests/minute per user
GET /rankings/* : 60 requests/minute per user
```

## Monitoring & Logging

**Metrics to Track:**
- API response times
- Database query performance
- Blockchain transaction fees
- NFT minting success rate
- Geofence verification accuracy
- Ranking calculation duration

**Logging:**
- All API requests (method, path, duration, status)
- Database queries (queries taking >1s)
- Smart contract transactions (success/failure)
- Error stack traces with context
