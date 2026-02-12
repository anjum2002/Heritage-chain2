# API Documentation - Heritage Chain

## Base URL
```
http://localhost:3001/api
```

## Authentication
All requests use Solana wallet signature verification (to be implemented).

---

## Endpoints

### Users

#### Get User
```
GET /users/:wallet
```
Get user profile by wallet address.

**Response:**
```json
{
  "id": 1,
  "wallet_address": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
  "created_at": "2024-02-11T10:30:00Z",
  "updated_at": "2024-02-11T14:20:00Z",
  "total_nfts": 5,
  "total_votes": 12
}
```

#### Create/Get User
```
POST /users
Content-Type: application/json

{
  "wallet_address": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8..."
}
```

---

### Locations

#### Get All Locations
```
GET /locations
```
Returns all 10 tourist monument locations.

**Response:**
```json
[
  {
    "id": 1,
    "name": "Taj Mahal",
    "description": "Symbol of love...",
    "latitude": 27.1751,
    "longitude": 78.0421,
    "nft_name": "Taj Mahal NFT",
    "nft_image_url": "https://...",
    "nft_image_cid": "QmXxxx...",
    "metadata_uri": "https://..."
  }
]
```

#### Get Location by ID
```
GET /locations/:id
```

---

### NFTs

#### Get User NFTs
```
GET /nfts/user/:wallet
```
Get all NFTs collected by a user.

**Response:**
```json
[
  {
    "id": 1,
    "user_wallet": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
    "location_id": 1,
    "mint_address": "J5jB5...",
    "minted_at": "2024-02-11T10:30:00Z"
  }
]
```

#### Check if Can Mint
```
GET /nfts/can-mint/:wallet/:locationId
```

**Response:**
```json
{
  "can_mint": true,
  "reason": null
}
```

#### Request NFT Mint
```
POST /nfts/mint-request
Content-Type: application/json

{
  "wallet_address": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
  "location_id": 1,
  "latitude": 27.1751,
  "longitude": 78.0421,
  "timestamp": 1707644400000
}
```

**Response:**
```json
{
  "transaction": "base64_encoded_tx...",
  "instructions": [...]
}
```

#### Record NFT Mint
```
POST /nfts/record-mint
Content-Type: application/json

{
  "user_wallet": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
  "location_id": 1,
  "mint_address": "J5jB5...",
  "signature": "..."
}
```

---

### Votes

#### Get Location Votes
```
GET /votes/location/:locationId
```

#### Get User Votes
```
GET /votes/user/:wallet
```

#### Submit Vote
```
POST /votes
Content-Type: application/json

{
  "voter_wallet": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
  "location_id": 3
}
```

**Requirements:**
- User must own at least 1 NFT
- User cannot vote for their own collected locations
- One vote per NFT per user

**Response:**
```json
{
  "id": 1,
  "voter_wallet": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
  "location_id": 3,
  "voted_at": "2024-02-11T14:30:00Z"
}
```

---

### Rankings

#### Get NFT Rankings
```
GET /rankings/nfts
```

**Response:**
```json
[
  {
    "location_id": 1,
    "nft_name": "Taj Mahal NFT",
    "vote_count": 150,
    "rank_position": 1,
    "nft_image_url": "https://..."
  }
]
```

#### Get User Rankings
```
GET /rankings/users
```

**Response:**
```json
[
  {
    "user_wallet": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
    "nft_count": 10,
    "rank_position": 1,
    "vote_count": 45
  }
]
```

#### Update Rankings (Admin)
```
POST /rankings/update
```

---

### Location Verification

#### Verify Location
```
POST /verify/location
Content-Type: application/json

{
  "wallet_address": "Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8...",
  "location_id": 1,
  "latitude": 27.1745,
  "longitude": 78.0425,
  "timestamp": 1707644400000
}
```

**Response:**
```json
{
  "verified": true,
  "distance": 456.78,
  "message": "Location verified! You are within the geofence."
}
```

#### Get Verification Logs
```
GET /verify/logs/:wallet
```

---

## Error Responses

### 400 Bad Request
```json
{
  "error": "Missing required fields"
}
```

### 404 Not Found
```json
{
  "error": "User not found"
}
```

### 500 Internal Server Error
```json
{
  "error": "Internal Server Error"
}
```

---

## Data Types

### User
- `wallet_address` (string): Solana wallet address
- `total_nfts` (number): Total NFTs collected
- `total_votes` (number): Total votes cast
- `created_at` (ISO 8601): User creation timestamp
- `updated_at` (ISO 8601): Last update timestamp

### Location
- `id` (number): Location unique ID
- `name` (string): Monument name
- `latitude` (number): GPS latitude
- `longitude` (number): GPS longitude
- `nft_name` (string): NFT name for this location
- `nft_image_url` (string): Image URL from IPFS
- `metadata_uri` (string): Solana metadata URI

### NFT
- `id` (number): Record ID
- `location_id` (number): Which monument
- `mint_address` (string): Solana mint address
- `minted_at` (ISO 8601): Minting timestamp

---

## Geofence Verification

- **Distance Calculation**: Haversine formula
- **Radius**: 500 meters
- **Verification**: Done client-side with backend confirmation
- **Timestamp Validation**: Prevents replay attacks (5-minute max age)

---

## Ranking System

- **NFT Ranking**: By total votes (updated hourly)
- **User Ranking**: By NFT count (updated hourly)
- **Voting Rules**:
  - Must own ≥1 NFT to vote
  - Cannot self-vote
  - One vote per NFT per user
  - Votes are recorded on-chain

---

## Storage

- **Images**: NFT.Storage (IPFS) - permanent, free
- **Metadata**: Solana blockchain
- **Rankings**: PostgreSQL with hourly updates
- **Verification Logs**: PostgreSQL for auditing
