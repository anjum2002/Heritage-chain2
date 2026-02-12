# Quick Start Guide

## 🚀 Fastest Way to Get Started (5 minutes)

### 1. Prerequisites Check
- ✅ Node.js 16+
- ✅ PostgreSQL running locally
- ✅ Solana CLI (optional, for smart contract deployment)

### 2. Automatic Setup (Linux/Mac)
```bash
# Make script executable
chmod +x setup.sh

# Run setup
./setup.sh
```

### 3. Manual Setup (Windows or if auto fails)
```bash
# Install all dependencies
npm install
cd frontend && npm install && cd ..
cd backend && npm install && cd ..

# Create environment files
cp frontend/.env.example frontend/.env
cp backend/.env.example backend/.env

# Create database
createdb heritage_chain  # or use pgAdmin

# Initialize schema
psql -U postgres -d heritage_chain -f database/schema.sql
```

### 4. Configure Environment

Edit `backend/.env`:
```
DATABASE_URL=postgresql://postgres:password@localhost:5432/heritage_chain
SOLANA_RPC_URL=https://api.devnet.solana.com
SOLANA_NETWORK=devnet
NFT_STORAGE_API_KEY=<get from https://nft.storage>
```

Edit `frontend/.env`:
```
VITE_API_BASE_URL=http://localhost:3001/api
VITE_SOLANA_RPC_URL=https://api.devnet.solana.com
VITE_NFT_STORAGE_API_KEY=<same as backend>
```

### 5. Start Development Servers

**Terminal 1 - Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm run dev
```

### 6. Open Application
```
http://localhost:3000
```

## 📁 Project Structure

```
Heritage-Chain/
├── frontend/          # React.js UI
├── backend/           # Node.js/Express API
├── programs/          # Solana smart contracts
├── database/          # PostgreSQL schema
└── docs/              # Documentation
    ├── SETUP.md       # Detailed setup guide
    ├── API.md         # API endpoints reference
    ├── ARCHITECTURE.md # System design
    └── DEPLOYMENT.md  # Production deployment
```

## 🎯 Key Features to Try

### 1. **Map View**
- View map of 10 monuments
- Check GPS status
- See geofence circles

### 2. **Wallet Connection**
- Click "Select Wallet"
- Choose Phantom or Solflare
- Connect your wallet

### 3. **Location Verification**
- Simulate GPS location
- Click "Verify & Mint"
- See distance calculation

### 4. **Leaderboards**
- View NFT rankings
- View User rankings
- See dynamic updates

### 5. **Voting**
- Vote for NFTs (requires ≥1 NFT)
- See vote counts update
- Check rankings change

## 🔧 Development Commands

```bash
# Frontend
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview build
npm run lint      # Run linter
npm run type-check # Check types

# Backend
npm run dev       # Start with auto-reload
npm run build     # Compile TypeScript
npm run migrate   # Run migrations
npm run test      # Run tests

# Smart Contracts
cd programs/heritage-nft
anchor build      # Build program
anchor deploy --provider.cluster devnet
```

## 📊 Testing Locally

### Test API Endpoints
```bash
# Get locations
curl http://localhost:3001/api/locations

# Create user
curl -X POST http://localhost:3001/api/users \
  -H "Content-Type: application/json" \
  -d '{"wallet_address":"Bq6CxCYWC9fFjVzUxVc6xQDgPxN7J9Zw8"}'

# Check server health
curl http://localhost:3001/health
```

### Simulate GPS (Browser DevTools)
1. Open DevTools (F12)
2. Click ... → More tools → Sensors
3. Set location coordinates
4. Refresh browser
5. Map will show simulated location

### Mock Wallet (for testing)
1. Create Devnet wallet: `solana-keygen new`
2. Get free SOL: `solana airdrop 2`
3. Import in Phantom/Solflare

## 🐛 Troubleshooting

### Database Connection Failed
```bash
# Check PostgreSQL is running
sudo systemctl status postgresql

# Start if stopped
sudo systemctl start postgresql

# Test connection
psql -U postgres -d heritage_chain
```

### Port Already in Use
```bash
# Kill port 3000
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9

# Kill port 3001
lsof -i :3001 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

### NFT.Storage API Error
1. Get API key from https://nft.storage
2. Update both `.env` files
3. Restart servers

### Solana Connection Error
1. Check internet connection
2. Use alternative RPC: `https://api.devnet.solana.com`
3. Check https://status.solana.com

## 📚 Learning Resources

- [React Documentation](https://react.dev)
- [Solana Documentation](https://docs.solana.com)
- [Anchor Framework](https://Book.anchor-lang.com)
- [Express.js Guide](https://expressjs.com)
- [PostgreSQL Tutorial](https://www.postgresql.org/docs)

## 🚀 Next Steps

1. ✅ Get app running locally
2. 📝 Read docs/ARCHITECTURE.md for system design
3. 🔐 Understand the Smart Contract (programs/heritage-nft/src/lib.rs)
4. 🧪 Test all features in browser
5. 📤 Deploy to production (see docs/DEPLOYMENT.md)

## 💡 Tips

- Use `npm run dev` for auto-reloading during development
- Check backend logs regularly for errors
- Use Chrome DevTools for frontend debugging
- Use `solana logs` to watch smart contract events
- Keep `.env` files in sync between frontend and backend

## 🆘 Need Help?

1. Check `docs/SETUP.md` for detailed instructions
2. Review `docs/API.md` for endpoint documentation
3. See `docs/ARCHITECTURE.md` for system overview
4. Check GitHub issues for common problems
5. Enable verbose logging for debugging

## 🎉 What's Next?

Once everything is running:
1. Test geolocation verification
2. Try NFT minting flow
3. Experiment with voting
4. Check ranking updates
5. Explore user profiles
6. Plan custom features

Happy coding! 🚀
