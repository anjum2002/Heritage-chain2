# Troubleshooting Guide

## Common Issues and Solutions

### 🔴 Setup Issues

#### PostgreSQL Connection Failed
**Error:**
```
Error: connect ECONNREFUSED 127.0.0.1:5432
```

**Solutions:**
1. **Check if PostgreSQL is running**
   ```bash
   # Linux/Mac
   sudo systemctl status postgresql
   
   # Windows - Check Services.msc for "PostgreSQL Server"
   # macOS
   brew services list | grep postgresql
   ```

2. **Start PostgreSQL if not running**
   ```bash
   # Linux
   sudo systemctl start postgresql
   
   # macOS
   brew services start postgresql
   
   # Windows - Use Services.msc or pgAdmin
   ```

3. **Verify database exists**
   ```bash
   psql -U postgres -l | grep heritage_chain
   ```

4. **Check connection string in .env**
   ```
   DATABASE_URL=postgresql://postgres:password@localhost:5432/heritage_chain
   ```

---

#### Node Modules Not Installing
**Error:**
```
npm ERR! code ERESOLVE
npm ERR! ERESOLVE unable to resolve dependency tree
```

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Delete node_modules and package-lock.json
rm -rf node_modules package-lock.json

# Reinstall
npm install

# Or use legacy peer deps
npm install --legacy-peer-deps
```

---

#### Port Already in Use
**Error:**
```
Error: listen EADDRINUSE :::3000
Error: listen EADDRINUSE :::3001
```

**Solutions:**
```bash
# Find process using port 3000
lsof -i :3000

# Kill it
kill -9 <PID>

# Or change port in .env
PORT=3002

# Or use fkill (cross-platform)
npm install -g fkill-cli
fkill :3000
```

---

### 🔴 Frontend Issues

#### Map Not Displaying
**Error:**
```
ReferenceError: L is not defined
```

**Solutions:**
1. **Check Leaflet is loaded in HTML**
   ```html
   <!-- In index.html head -->
   <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css" />
   ```

2. **Verify CSS is imported**
   ```typescript
   // In components/MapComponent.tsx
   import L from 'leaflet'
   import 'leaflet/dist/leaflet.css'
   ```

3. **Clear browser cache**
   - Ctrl+Shift+Del (Chrome/Firefox)
   - Cmd+Shift+Delete (Mac)

---

#### GPS/Geolocation Not Working
**Error:**
```
Geolocation is not supported
```

**Solutions:**
1. **Use HTTPS or localhost**
   - Geolocation requires secure context
   - Works on localhost but not http://example.com

2. **Check browser permissions**
   - Settings → Privacy → Location
   - Allow location access for localhost:3000

3. **Simulate GPS in DevTools**
   ```
   Chrome DevTools → ⋯ → More tools → Sensors
   → Location selection
   ```

4. **Check getUserPosition code**
   ```typescript
   if (!navigator.geolocation) {
     console.error('Geolocation not supported')
   }
   ```

---

#### Wallet Connection Fails
**Error:**
```
Wallet connection failed
WalletNotFoundError: Phantom wallet not found
```

**Solutions:**
1. **Install browser extension**
   - Phantom: https://phantom.app/download
   - Solflare: https://solflare.com/

2. **Check browser compatibility**
   - Chrome, Firefox, Edge, Brave supported
   - Safari needs special setup

3. **Verify extension permissions**
   - Extension settings → Allowed sites
   - Add localhost:3000

4. **Check network selection**
   - Phantom settings → Network
   - Set to Devnet

5. **Refresh page after installing**
   - Close and reopen browser
   - Hard refresh: Ctrl+Shift+R

---

#### API Calls Return 404
**Error:**
```
GET http://localhost:3001/api/locations 404
```

**Solutions:**
1. **Check backend is running**
   ```bash
   curl http://localhost:3001/health
   ```

2. **Verify API_BASE_URL in .env**
   ```
   VITE_API_BASE_URL=http://localhost:3001/api
   ```

3. **Check CORS configuration**
   ```typescript
   // In backend index.ts
   app.use(cors({ origin: 'http://localhost:3000' }))
   ```

4. **Restart frontend after .env change**
   - Kill dev server
   - npm run dev again

---

### 🔴 Backend Issues

#### Database Schema Not Applied
**Error:**
```
relation "users" does not exist
```

**Solutions:**
1. **Apply schema manually**
   ```bash
   psql -U postgres -d heritage_chain -f database/schema.sql
   ```

2. **Or connect and run it**
   ```bash
   psql -U postgres -d heritage_chain
   \i database/schema.sql
   ```

3. **Verify tables exist**
   ```bash
   psql -U postgres -d heritage_chain -c "\dt"
   ```

---

#### API Returns 500 Errors
**Error:**
```
{
  "error": true,
  "status": 500,
  "message": "Internal Server Error"
}
```

**Solutions:**
1. **Check server logs**
   ```
   Look for error messages in terminal running npm run dev
   ```

2. **Enable verbose logging**
   ```typescript
   // In database/models.ts
   console.log('Query:', query, 'Params:', params)
   ```

3. **Test database connection**
   ```bash
   npm run migrate
   ```

4. **Check environment variables**
   ```bash
   echo $DATABASE_URL
   ```

---

#### Rankings Not Updating
**Error:**
```
Rankings are outdated
```

**Solutions:**
1. **Check if scheduler is running**
   ```
   Should see "📅 Ranking scheduler started" in backend logs
   ```

2. **Manually trigger update**
   ```bash
   curl -X POST http://localhost:3001/api/rankings/update
   ```

3. **Check cron schedule**
   ```typescript
   // In services/rankingService.ts
   // Should run at top of every hour: "0 * * * *"
   ```

4. **Verify votes are being recorded**
   ```bash
   psql -d heritage_chain -c "SELECT COUNT(*) FROM votes;"
   ```

---

#### Smart Contract Transaction Fails
**Error:**
```
Transaction failed: Account does not have enough lamports
```

**Solutions:**
1. **Add SOL to wallet**
   ```bash
   solana airdrop 2
   solana balance
   ```

2. **Check RPC endpoint**
   ```bash
   # In .env
   SOLANA_RPC_URL=https://api.devnet.solana.com
   ```

3. **Verify program ID is correct**
   ```bash
   # Deploy and get new ID
   anchor deploy --provider.cluster devnet
   ```

---

### 🔴 Blockchain Issues

#### Solana CLI Not Found
**Error:**
```
solana: command not found
```

**Solutions:**
```bash
# Install Solana CLI
sh -c "$(curl -sSfL https://release.solana.com/v1.17.0/install)"

# Add to PATH
export PATH="/home/$USER/.local/share/solana/install/active_bin:$PATH"

# Verify
solana --version
```

---

#### Insufficient SOL for Transaction
**Error:**
```
Insufficient lamports
```

**Solutions:**
```bash
# Request airdrop on devnet
solana airdrop 2

# Check balance
solana balance

# Use alternative wallet with SOL
solana config set --keypair /path/to/wallet.json
```

---

#### NFT Minting Not Recording
**Error:**
```
Transaction successful but NFT not in database
```

**Solutions:**
1. **Check transaction confirmation**
   ```bash
   solana confirm <transaction_hash>
   ```

2. **Verify record-mint endpoint is called**
   ```
   Check POST /api/nfts/record-mint in backend logs
   ```

3. **Check database for NFT record**
   ```bash
   psql -d heritage_chain -c "SELECT * FROM user_nfts;"
   ```

---

### 🔴 Performance Issues

#### Slow API Responses
**Solutions:**
1. **Check database indexes**
   ```bash
   psql -d heritage_chain -c "\d users"
   # Should see indexes
   ```

2. **Run ANALYZE on database**
   ```bash
   psql -d heritage_chain -c "ANALYZE;"
   ```

3. **Check long-running queries**
   ```bash
   psql -d heritage_chain -c "SELECT * FROM pg_stat_statements 
   WHERE mean_exec_time > 1000;"
   ```

4. **Implement Redis caching**
   ```typescript
   const redis = require('redis')
   const client = redis.createClient()
   ```

---

#### Frontend Loads Slowly
**Solutions:**
1. **Check bundle size**
   ```bash
   npm run build -- --report
   ```

2. **Enable lazy loading**
   ```typescript
   // Already implemented with React.lazy()
   const MapPage = React.lazy(() => import('./pages/Map'))
   ```

3. **Optimize images**
   - Use next-gen formats (WebP)
   - Reduce monument image sizes
   - Use CDN for serving images

---

#### Map Takes Too Long to Render
**Solutions:**
1. **Use map zoom level 4 instead of 3**
   - Reduces initial tile load
   - Less GeoJSON data

2. **Lazy load monument components**
   - Load only visible monuments
   - Use viewport-based loading

3. **Cache map tiles**
   - Browser caches tiles automatically
   - Clear cache: Settings → Clear browsing data

---

### 🟡 Data Issues

#### Rankings Incorrect
**Cause:** Out of sync rankings

**Solutions:**
1. **Manually recalculate**
   ```bash
   curl -X POST http://localhost:3001/api/rankings/update
   ```

2. **Verify vote counts**
   ```bash
   psql -d heritage_chain -c "
   SELECT location_id, COUNT(*) as vote_count
   FROM votes
   GROUP BY location_id
   ORDER BY vote_count DESC;"
   ```

3. **Clear ranking cache**
   ```bash
   psql -d heritage_chain -c "DELETE FROM rankings;"
   # Then trigger update
   curl -X POST http://localhost:3001/api/rankings/update
   ```

---

#### Duplicate NFT Records
**Solutions:**
```bash
# Find duplicates
psql -d heritage_chain -c "
SELECT user_wallet, location_id, COUNT(*)
FROM user_nfts
GROUP BY user_wallet, location_id
HAVING COUNT(*) > 1;"

# Delete duplicates (keep most recent)
psql -d heritage_chain -c "
DELETE FROM user_nfts
WHERE id NOT IN (
  SELECT id FROM user_nfts
  ORDER BY minted_at DESC
  LIMIT 1
);"
```

---

### 🟡 Verification Issues

#### GPS Verification Always Fails
**Cause:** Distance calculation or radius too small

**Solutions:**
1. **Check actual distance**
   ```
   Use Google Maps to verify distance
   Should be less than 500 meters
   ```

2. **Increase test radius**
   ```typescript
   // In backend/src/routes/verification.ts
   const GEOFENCE_RADIUS_METERS = 500 // Adjust if needed
   ```

3. **Verify coordinates are correct**
   ```bash
   # Check monument coordinates in database
   psql -d heritage_chain -c "SELECT name, latitude, longitude FROM locations;"
   ```

---

### 📋 Debugging Checklist

When something breaks:

1. **Check the logs**
   - Frontend: Browser console (F12)
   - Backend: Terminal where npm run dev is running
   - Database: PostgreSQL error messages

2. **Verify environment variables**
   ```bash
   # Backend
   cat backend/.env
   
   # Frontend
   cat frontend/.env
   ```

3. **Test with curl/Postman**
   ```bash
   curl -X GET http://localhost:3001/api/locations
   ```

4. **Check database directly**
   ```bash
   psql -d heritage_chain -c "SELECT * FROM users LIMIT 1;"
   ```

5. **Verify services are running**
   - PostgreSQL: `systemctl status postgresql`
   - Backend: Check terminal
   - Frontend: Check browser console
   - Solana: Check RPC: `curl https://api.devnet.solana.com`

6. **Clear caches**
   - Browser: Ctrl+Shift+Del
   - NPM: `npm cache clean --force`
   - Browser localStorage: DevTools → Application → Clear

7. **Restart everything**
   - Kill all processes
   - Check ports are free: `lsof -i :3000`
   - Restart services one by one

---

### 🆘 Getting Help

1. **Check error message carefully**
   - Search for exact error in documentation
   - Google the error message

2. **Review relevant docs**
   - SETUP.md for setup issues
   - API.md for endpoint issues
   - ARCHITECTURE.md for design issues

3. **Check GitHub issues**
   - Search for similar problems
   - Read solutions from others

4. **Create detailed bug report**
   - Exact error message
   - Steps to reproduce
   - Environment info
   - Logs/screenshots

---

## Quick Reference Commands

```bash
# Database
psql -U postgres -d heritage_chain
\dt                    # List tables
\d users               # Describe table
SELECT * FROM users;   # Query data

# Backend
npm run dev            # Start dev server
npm run build          # Build TypeScript
npm run test           # Run tests

# Frontend
npm run dev            # Start dev server
npm run build          # Build for production
npm run lint           # Check for errors

# Frontend is slow?
npm run preview        # Test production build locally

# Smart Contracts
anchor build
anchor deploy --provider.cluster devnet
anchor test

# Kill port
lsof -i :3000 | grep LISTEN | awk '{print $2}' | xargs kill -9
```

---

## Still Having Issues?

1. Re-read the relevant documentation section
2. Check all environment variables are set correctly
3. Ensure all services (DB, backend, frontend) are running
4. Check backend logs for error messages
5. Try a clean reinstall: `rm -rf node_modules && npm install`
6. Check the QUICKSTART.md for step-by-step setup

Good luck! 🚀
