# Contributing Guidelines

## Getting Started

1. Fork the repository
2. Clone your fork: `git clone https://github.com/yourusername/Heritage-Chain.git`
3. Create a feature branch: `git checkout -b feature/your-feature-name`
4. Follow the development setup in QUICKSTART.md

## Code Standards

### TypeScript
- Use strict mode
- Type all function parameters and return values
- Avoid `any` type
- Use interfaces over types for object shapes

### Formatting
```bash
# Format code automatically
npm run format

# Lint code
npm run lint
```

### File Naming
- Components: PascalCase (MapComponent.tsx)
- Utilities: camelCase (geolocation.ts)
- Types: PascalCase (User.ts)
- Services: camelCase (apiService.ts)

### Comments
```typescript
/**
 * Calculate distance between two coordinates using Haversine formula
 * @param lat1 - Starting latitude
 * @param lon1 - Starting longitude
 * @param lat2 - Ending latitude
 * @param lon2 - Ending longitude
 * @returns Distance in meters
 */
export function calculateDistance(
  lat1: number,
  lon1: number,
  lat2: number,
  lon2: number
): number {
  // Implementation
}
```

## Git Workflow

### Branch Naming
- `feature/feature-name` - New features
- `fix/bug-description` - Bug fixes
- `docs/documentation-updates` - Documentation
- `refactor/description` - Code refactoring
- `test/test-name` - Test additions

### Commit Messages
```
feat: Add location verification API endpoint
fix: Prevent self-voting on NFTs
docs: Update API documentation
test: Add unit tests for geolocation
refactor: Simplify ranking calculation
```

### Pull Request Process
1. Create PR with descriptive title
2. Fill out the PR template
3. Request review from maintainers
4. Address review comments
5. Ensure all tests pass
6. Update FEATURES.md if adding features

## Testing

### Frontend Tests
```bash
cd frontend
npm run test
npm run test:coverage
```

### Backend Tests
```bash
cd backend
npm run test
npm run test:coverage
```

### Integration Tests
```bash
npm run test:integration
```

### Manual Testing Checklist
- [ ] Map displays correctly
- [ ] GPS tracking works
- [ ] Wallet connects successfully
- [ ] NFT minting flow completes
- [ ] Voting system works
- [ ] Rankings update hourly
- [ ] User profiles display correctly
- [ ] Leaderboards render properly
- [ ] Error messages are helpful
- [ ] Loading states appear
- [ ] Responsive on mobile

## Database Migrations

### Creating Migrations
```bash
# Create migration file
npm run migration:create add_new_table

# Edit migration in migrations/
# Then apply it:
npm run migration:run
```

### Migration Template
```typescript
export async function up(db: any) {
  // Define up migration
  await db.query(`CREATE TABLE ...`)
}

export async function down(db: any) {
  // Reverse the up migration
  await db.query(`DROP TABLE ...`)
}
```

## Smart Contract Changes

### Before Making Changes
1. Review Anchor Framework documentation
2. Test locally with Anchor test
3. Get peer review
4. Security audit if sensitive

### Building & Testing
```bash
cd programs/heritage-nft
anchor build
anchor test
```

### Deployment
```bash
# Devnet first
anchor deploy --provider.cluster devnet

# Update environment variables
# Test thoroughly
# Then mainnet (if ready)
anchor deploy --provider.cluster mainnet
```

## Documentation

### Updating Documentation
- Keep docs/ folder up-to-date
- Document new features in FEATURES.md
- Update API.md for new endpoints
- Add deployment notes to DEPLOYMENT.md

### Documentation Template
```markdown
## Feature Name

### Description
Brief description of what this does.

### Usage
```bash
Example command or code
```

### API Endpoint
```
METHOD /api/endpoint
Content-Type: application/json
```

### Response
```json
{
  "example": "response"
}
```
```

## Security

### Before Committing
- Don't commit `.env` files
- Don't commit API keys or secrets
- Don't commit private keys
- Use environment variables for sensitive data

### Security Checks
```bash
# Check for secrets
npm audit

# Type checking
npm run type-check

# Linting
npm run lint
```

### Reporting Vulnerabilities
- Don't open public issues for security issues
- Email security concerns to maintainers
- Include reproduction steps
- Be respectful and constructive

## Performance

### Frontend Optimization
- Use React.memo for expensive components
- Implement lazy loading for routes
- Optimize images (use next-gen formats)
- Bundle analysis with: `npm run build -- --report`

### Backend Optimization
- Use database indexes appropriately
- Implement caching for frequently accessed data
- Monitor query performance
- Use connection pooling

### Database Optimization
- Keep statistics updated
- Regular VACUUM and ANALYZE
- Monitor slow query log
- Use EXPLAIN ANALYZE for queries

## Deployment Process

### For Contributors
1. Create feature branch
2. Make changes and test
3. Submit PR with changes
4. After approval, PR is merged to main
5. CI/CD automatically deploys to development
6. After validation, release manager deploys to production

### For Maintainers
```bash
# Create release
git tag -a v0.2.0 -m "Release version 0.2.0"
git push origin v0.2.0

# Deploy frontend
cd frontend
npm run build
vercel --prod

# Deploy backend migration
npm run migrate
npm run build
# Deploy to production environment
```

## Code Review Checklist

### As a Reviewer
- [ ] Code follows TypeScript best practices
- [ ] Functions are well-documented
- [ ] Tests are included
- [ ] No hardcoded values
- [ ] Error handling is proper
- [ ] Security is considered
- [ ] Performance is acceptable
- [ ] Documentation is updated

### As an Author
- [ ] Code is self-documenting
- [ ] Tests cover the functionality
- [ ] No debugging code left
- [ ] Performance impact considered
- [ ] Security implications reviewed
- [ ] Documentation updated
- [ ] No breaking changes without discussion

## Resources

### Learning Resources
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [React Documentation](https://react.dev)
- [Express.js Guide](https://expressjs.com)
- [Solana Development](https://docs.solana.com)
- [PostgreSQL Manual](https://www.postgresql.org/docs)

### Developer Tools
- VS Code with extensions:
  - Prettier (code formatter)
  - ESLint (linter)
  - Solidity (smart contracts)
  - PostgreSQL Preview (database)

### Useful Commands
```bash
# Check for issues
npm audit
npm run lint
npm run type-check

# Format code
npm run format

# Build projects
npm run build

# Test
npm run test

# Start dev
npm run dev
```

## Community

### Getting Help
- Check documentation first
- Search existing GitHub issues
- Ask in discussions
- Join developer Discord (if available)

### Suggesting Features
- Open a GitHub discussion
- Describe use case
- Link related issues
- Include examples

### Reporting Bugs
- Search existing issues first
- Include reproduction steps
- Add error messages/logs
- Specify environment (OS, Node version, etc.)

## Recognition

- Contributors are listed in CONTRIBUTORS.md
- Major contributions may be highlighted in releases
- Active contributors may gain maintainer access
- Thank you messages in release notes

## Code of Conduct

- Be respectful and inclusive
- No harassment or discrimination
- Constructive feedback only
- Assume good intentions
- Report violations to maintainers

---

Thank you for contributing to Heritage Chain! 🙏
