# Deployment Guide - Heritage Chain

## Prerequisites for Deployment

- GitHub repository created
- Solana wallet with SOL balance (for mainnet deployment)
- NFT.Storage account with API key
- PostgreSQL database service (e.g., Railway, AWS RDS)
- Redis instance (optional, for performance)
- Domain name (optional)

## Frontend Deployment (Vercel)

### Step 1: Prepare Build

```bash
cd frontend
npm run build
```

### Step 2: Deploy to Vercel

```bash
# Install Vercel CLI
npm i -g vercel

# Login
vercel login

# Deploy
vercel
```

### Step 3: Configure Environment

Set in Vercel dashboard under Settings → Environment Variables:

```
VITE_SOLANA_NETWORK=devnet
VITE_SOLANA_RPC_URL=https://api.devnet.solana.com
VITE_API_BASE_URL=https://heritage-api.youromain.com/api
VITE_NFT_STORAGE_API_KEY=<your_key>
VITE_PROGRAM_ID=<your_program_id>
```

### Step 4: Configure Custom Domain

1. In Vercel Dashboard: Settings → Domains
2. Add your domain
3. Update DNS records (CNAME or A records)
4. Vercel will manage SSL automatically

## Backend Deployment (Railway)

### Step 1: Create Railway Account

Visit https://railway.app and sign up with GitHub

### Step 2: Deploy from GitHub

```bash
# Push to GitHub
git push origin main

# In Railway Dashboard:
# 1. New Project → GitHub Repo
# 2. Select Heritage-Chain repository
# 3. Select "backend" folder as root
# 4. Create database (PostgreSQL)
```

### Step 3: Configure Environment Variables

In Railway Dashboard → Variables:

```
DATABASE_URL=postgresql://user:password@host:5432/heritage_chain
SOLANA_RPC_URL=https://api.devnet.solana.com (or mainnet)
NFT_STORAGE_API_KEY=<your_key>
PROGRAM_ID=<your_program_id>
JWT_SECRET=<generate_random_string>
CORS_ORIGIN=https://heritage-frontend.vercel.app
NODE_ENV=production
PORT=3001
```

### Step 4: Deploy

Railway auto-deploys on git push to main branch.

```bash
# Check logs
railway logs
```

## Smart Contract Deployment (Solana Mainnet)

### Step 1: Prepare Mainnet Wallet

```bash
# Generate mainnet wallet
solana-keygen new --outfile ~/.config/solana/mainnet.json

# Set as default
solana config set --keypair ~/.config/solana/mainnet.json

# Get wallet address
solana address

# Check balance
solana balance
```

### Step 2: Fund Wallet

- Send SOL to wallet address
- Minimum 6 SOL recommended for deployment

### Step 3: Update Configuration

Edit `programs/heritage-nft/Anchor.toml`:

```toml
[provider]
cluster = "mainnet"
wallet = "~/.config/solana/mainnet.json"

[programs.mainnet]
heritage_nft = "MainnetProgramIDHere"
```

### Step 4: Deploy to Mainnet

```bash
cd programs/heritage-nft

# Build
anchor build

# Deploy to mainnet
anchor deploy --provider.cluster mainnet

# Save the output program ID
```

### Step 5: Update Backend Configuration

```bash
cd ../../backend
# Update .env with mainnet program ID
SOLANA_RPC_URL=https://api.mainnet-beta.solana.com
SOLANA_NETWORK=mainnet
PROGRAM_ID=<your_deployed_program_id>
```

## Database Setup

### PostgreSQL on Railway

Railway automatically sets up PostgreSQL when creating a new project.

**Connection String is provided in Variables:**
```
DATABASE_URL=postgresql://postgres:password@host:5432/heritage_chain
```

### Initialize Schema

```bash
# Connect to remote database
psql $DATABASE_URL

# Run schema
\i database/schema.sql

# Exit
\q
```

## CI/CD Pipeline

### GitHub Actions Workflow

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy Heritage Chain

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy Frontend
        run: |
          npm install -g vercel
          vercel --prod --token ${{ secrets.VERCEL_TOKEN }}
        working-directory: frontend
      
      - name: Deploy Backend (Auto via Railway)
        run: echo "Railway deploys automatically from GitHub"
      
      - name: Run Tests
        run: |
          cd backend
          npm install
          npm run test
```

Add secrets to GitHub:
- `VERCEL_TOKEN`: Get from Vercel dashboard
- `SOLANA_KEYPAIR`: Private key (base64 encoded)

## SSL/TLS Certificates

- **Frontend**: Vercel manages automatically
- **Backend**: Railway/Render manages automatically
- **Custom Domain**: Enable HTTPS in provider dashboard

## Monitoring & Logs

### Vercel Logs

```bash
vercel logs --follow frontend
```

### Railway Logs

```bash
railway logs --follow
```

### Error Tracking

Set up Sentry (optional):

```bash
npm install @sentry/node

# Configure in backend
```

## Database Backups

### Automated Backups

Railway provides automatic daily backups.

### Manual Backup

```bash
# Dump database
pg_dump $DATABASE_URL > backup.sql

# Restore
psql $DATABASE_URL < backup.sql
```

## Performance Optimization

### Frontend

```bash
# Bundle analysis
npm run build -- --report

# Lazy load components (already using React.lazy)
# Already using Vite for fast builds
# Use CDN for static assets
```

### Backend

```javascript
// Add Redis caching
const redis = require('redis')
const client = redis.createClient(process.env.REDIS_URL)

// Cache rankings
router.get('/rankings/nfts', async (req, res) => {
  const cached = await client.get('nft_rankings')
  if (cached) return res.json(JSON.parse(cached))
  
  const rankings = await Rankings.getAll()
  await client.setEx('nft_rankings', 3600, JSON.stringify(rankings))
  res.json(rankings)
})
```

## Monitoring Checklist

- [ ] Set up error tracking (Sentry)
- [ ] Configure uptime monitoring (StatusPage)
- [ ] Enable database query logging
- [ ] Set up performance monitoring
- [ ] Configure alerting for errors
- [ ] Review security headers
- [ ] Enable rate limiting
- [ ] Set up API monitoring

## Production Readiness

### Security
- [ ] Enable HTTPS everywhere
- [ ] Set secure CORS headers
- [ ] Implement rate limiting
- [ ] Validate all inputs
- [ ] Use environment variables for secrets
- [ ] Enable CSRF protection
- [ ] Implement request signing

### Performance
- [ ] Enable gzip compression
- [ ] Cache static assets
- [ ] Use CDN for images
- [ ] Optimize database queries
- [ ] Implement request batching

### Reliability
- [ ] Set up health checks
- [ ] Implement retry logic
- [ ] Add database connection pooling
- [ ] Set up automated backups
- [ ] Create disaster recovery plan
- [ ] Monitor error rates

### Scalability
- [ ] Use horizontal scaling
- [ ] Implement load balancing
- [ ] Cache frequently accessed data
- [ ] Consider database sharding
- [ ] Set up auto-scaling policies

## Rollback Procedure

### Frontend

```bash
vercel rollback frontend
```

### Backend

```bash
# Deploy previous commit
git revert <commit_hash>
git push origin main
# Railway auto-deploys
```

## Support & Troubleshooting

### Check Service Status

- **Solana**: https://status.solana.com
- **Vercel**: https://www.vercelstatus.com
- **Railway**: https://status.railway.app

### Common Issues

1. **Database connection timeout**
   - Check DATABASE_URL
   - Verify IP whitelist in database settings
   - Ensure database is running

2. **Smart contract deployment fails**
   - Check wallet has enough SOL (min 5 SOL)
   - Verify Anchor version matches
   - Check RPC endpoint is working

3. **NFT minting fails**
   - Verify program ID in environment
   - Check user has enough SOL in wallet
   - Ensure location verification passed

## Rollout Strategy

### Phase 1: Alpha Testing
- Deploy to devnet only
- Internal testing with small user group
- Fix critical bugs

### Phase 2: Beta
- Deploy to testnet
- Allow public testing
- Gather feedback

### Phase 3: Production
- Deploy to mainnet
- Monitor closely for first week
- Gradual user rollout

## Maintenance

### Weekly Tasks
- Review error logs
- Check database performance
- Monitor API response times
- Update dependencies (npm audit)

### Monthly Tasks
- Review and optimize slow queries
- Check storage usage
- Update smart contract if needed
- Review security logs

### Quarterly Tasks
- Full security audit
- Performance analysis
- Capacity planning
- Backup restoration test
