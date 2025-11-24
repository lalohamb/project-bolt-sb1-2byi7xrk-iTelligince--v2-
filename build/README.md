# NFT Loyalty Program - Unified Build

Complete NFT loyalty program with React UI and Hardhat smart contracts in one directory.

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Setup & Deploy
```bash
# Compile contracts
npm run setup

# Start Hardhat network (keep running)
npm run hardhat:node

# In new terminal - Deploy contracts
npm run hardhat:deploy

# Copy contract address and update src/config/contracts.ts
```

### 3. Start UI
```bash
npm run dev
```

### 4. Configure MetaMask
- Network: Hardhat Local
- RPC: http://127.0.0.1:8545
- Chain ID: 31337
- Import test account from Hardhat output

## Available Scripts

- `npm run dev` - Start UI development server
- `npm run build` - Build UI for production
- `npm run hardhat:node` - Start local blockchain
- `npm run hardhat:deploy` - Deploy NFT contract
- `npm run hardhat:compile` - Compile contracts
- `npm run setup` - Initial setup

## Project Structure

```
build/
├── src/                    # React UI source
├── contracts/              # Solidity contracts
├── scripts/               # Deployment scripts
├── public/images/         # NFT sample images
└── hardhat.config.js      # Hardhat configuration
```

## Usage

1. **Connect Wallet** - Use MetaMask with Hardhat network
2. **Mint NFTs** - Go to /mint page
3. **View Collection** - Go to /nft-collection page
4. **Sample Data** - Shows when wallet not connected

Ready to use! 🚀