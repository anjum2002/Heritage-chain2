# Setup Guide - Heritage Chain

## Prerequisites

- Node.js 16+ and npm
- Rust 1.70+ and Cargo
- Solana CLI
- PostgreSQL 13+
- Redis (optional, for caching)
- A code editor (VS Code recommended)

## Installation Steps

### 1. Clone and Install Dependencies

```bash
cd Heritage-Chain

# Install root dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..

# Install backend dependencies
cd backend
npm install
cd ..
```

### 2. Set Up PostgreSQL Database

```bash
# Create database
createdb heritage_chain

# Connect to database
psql -U postgres -d heritage_chain

# Run schema
\i ../database/schema.sql

# Exit
\q
```

### 3. Configure Environment Variables

#### Backend (.env)

```bash
cd backend
cp .env.example .env
```

Edit `.env`:
```
PORT=3001
NODE_ENV=development
DATABASE_URL=postgresql://postgres:password@localhost:5432/heritage_chain
DB_HOST=localhost
DB_PORT=5432
DB_NAME=heritage_chain
DB_USER=postgres
DB_PASSWORD=password

SOLANA_RPC_URL=https://api.devnet.solana.com
SOLANA_NETWORK=devnet
NFT_STORAGE_API_KEY=<your_nft_storage_key>

CORS_ORIGIN=http://localhost:3000
JWT_SECRET=your_secret_key_here
```

#### Frontend (.env)

```bash
cd ../frontend
cp .env.example .env
```

Edit `.env`:
```
VITE_SOLANA_NETWORK=devnet
VITE_SOLANA_RPC_URL=https://api.devnet.solana.com
VITE_API_BASE_URL=http://localhost:3001/api
VITE_NFT_STORAGE_API_KEY=<your_nft_storage_key>
VITE_PROGRAM_ID=<your_program_id>
```

### 4. Get NFT.Storage API Key

1. Go to https://nft.storage
2. Sign up with email
3. Create a new account
4. Copy the API key
5. Add it to both `.env` files

### 5. Set Up Solana Wallet

```bash
# Create a new wallet (or use existing)
solana-keygen new

# Check balance
solana balance

# Request devnet SOL
solana airdrop 2
```

### 6. Build and Deploy Smart Contract

```bash
cd programs/heritage-nft

# Build
anchor build

# Deploy to devnet
anchor deploy --provider.cluster devnet

# Update Anchor.toml with program ID
# Update backend/src/services/nftService.ts with program ID
```

### 7. Start Backend Server

```bash
cd backend
npm run dev

# You should see:
# ✅ Heritage Chain Backend running on http://localhost:3001
# 📅 Ranking scheduler started (updates every hour)
```

### 8. Start Frontend Application

In a new terminal:

```bash
cd frontend
npm run dev

# You should see:
# ✅ Local: http://localhost:3000
```

### 9. Connect Wallet

1. Open http://localhost:3000
2. Click "Select Wallet" (top right)
3. Choose Phantom or Solflare
4. Click "Connect"

## Verification

### Check Backend Health

```bash
curl http://localhost:3001/health

# Response:
# {"status":"OK","timestamp":"2024-02-11T..."}
```

### Test API Endpoints

```bash
# Get locations
curl http://localhost:3001/api/locations

# Create user
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"wallet_address":"Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8..."}'
```

## Common Issues & Solutions

### PostgreSQL Connection Error

```
Error: Connect ECONNREFUSED 127.0.0.1:5432
```

**Solution:**
```bash
# Check if PostgreSQL is running
sudo systemctl status postgresql

# Start if not running
sudo systemctl start postgresql

# Windows:
# Search for "Services" and start PostgreSQL
```

### Solana Network Issues

```
Error: Invalid RPC response
```

**Solution:**
- Make sure you're using the correct RPC endpoint
- Check internet connection
- Try alternative RPC: https://api.devnet.solana.com

### NFT.Storage API Error

```
Error: 401 Unauthorized
```

**Solution:**
- Check your API key is correct
- Make sure key is not expired
- Regenerate key from nft.storage website

### Port Already in Use

```
Error: listen EADDRINUSE :::3000
```

**Solution:**
```bash
# Kill process using port
# Linux/Mac:
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

## Development Workflow

### Making Code Changes

1. Frontend changes: `npm run dev` will auto-reload
2. Backend changes: `npm run dev` uses tsx-watch for auto-reload
3. Smart contract: Rebuild and redeploy with `anchor build && anchor deploy`

### Testing Locally

```bash
# Test backend
cd backend
npm run test

# Test frontend
cd frontend
npm run test
```

### Database Migrations

If you need to update schema:

```bash
# Add new migration to database/schema.sql
# Connect to database
psql -U postgres -d heritage_chain

# Apply changes
\i ../database/schema.sql
```

## Deployment

### Frontend Deployment

```bash
# Build for production
cd frontend
npm run build

# Deploy to Vercel, Netlify, or Railway
vercel deploy
```

### Backend Deployment

```bash
# Build TypeScript
npm run build

# Deploy to Railway, Render, or Heroku
railway deploy
# or
render deploy
```

### Smart Contract - Mainnet

```bash
cd programs/heritage-nft

# Update Anchor.toml
[provider]
cluster = "mainnet"

# Deploy
anchor deploy --provider.cluster mainnet
```

## Monitoring

### View Logs

```bash
# Backend logs
tail -f backend/logs/app.log

# Check running processes
pm2 logs
```

### Database Backup

```bash
# Backup
pg_dump heritage_chain > backup.sql

# Restore
psql heritage_chain < backup.sql
```

## Next Steps

1. Test the geolocation feature at actual monument locations
2. Integrate real NFT images from monuments
3. Set up webhook endpoints for on-chain events
4. Add email notifications for NFT collection
5. Implement user following/social features

## Support

For issues or questions:
1. Check API.md for endpoint details
2. Review ARCHITECTURE.md for system overview
3. Open an issue on GitHub with:
   - Error message
   - Steps to reproduce
   - Environment info (Node version, OS, etc.)
