# NFT Loyalty Program Solution

This project integrates a React UI with Hardhat NFT contracts for a complete NFT loyalty program solution.

## Project Structure

- `iTelligincev2/` - React UI application with Web3 integration
- `dapp_punks-master (v2)/` - Hardhat environment with NFT contracts

## Setup Instructions

### 1. Install Dependencies

#### UI Application
```bash
cd iTelligincev2
npm install
```

#### Hardhat Environment
```bash
cd "dapp_punks-master (v2)"
npm install
```

### 2. Start Hardhat Local Network

```bash
cd "dapp_punks-master (v2)"
npx hardhat node
```

This will start a local blockchain on `http://127.0.0.1:8545` with 20 test accounts.

### 3. Deploy NFT Contract

```bash
cd "dapp_punks-master (v2)"
npx hardhat run scripts/deploy.js --network localhost
```

Copy the deployed contract address and update it in:
- `iTelligincev2/src/config/contracts.ts` - Update `NFT_CONTRACT_ADDRESS`

### 4. Configure MetaMask

1. Add Hardhat Network to MetaMask:
   - Network Name: `Hardhat Local`
   - RPC URL: `http://127.0.0.1:8545`
   - Chain ID: `31337`
   - Currency Symbol: `ETH`

2. Import a test account from Hardhat:
   - Copy a private key from the Hardhat node output
   - Import it into MetaMask

### 5. Start UI Application

```bash
cd iTelligincev2
npm run dev
```

The UI will be available at `http://localhost:5173`

## Features

### UI Application (`iTelligincev2/`)
- **Web3 Integration**: Connect MetaMask wallet
- **NFT Minting**: Mint NFTs directly from the UI
- **NFT Collection**: View owned NFTs from the blockchain
- **Sample Images**: 25 sample NFT images included

### Smart Contract (`dapp_punks-master (v2)/`)
- **ERC721 NFT Contract**: Full-featured NFT with metadata
- **Minting Functions**: Basic and advanced minting with metadata
- **Soulbound NFTs**: Non-transferable NFTs for loyalty programs
- **Business Registration**: Register businesses for advanced minting
- **Perk System**: Dynamic perks that can be updated

## Contract Functions

- `mint(quantity)` - Basic minting function
- `mintWithMetadata(...)` - Advanced minting with custom metadata
- `walletOfOwner(address)` - Get all NFTs owned by an address
- `getNFTMetadata(tokenId)` - Get metadata for a specific NFT
- `verifyPerk(tokenId, user)` - Verify perk ownership
- `updatePerk(tokenId, newPerk)` - Update NFT perks

## File Structure

```
iTelligincev2/
├── src/
│   ├── components/
│   │   └── WalletConnect.tsx     # Web3 wallet connection
│   ├── contexts/
│   │   ├── AuthContext.tsx       # Authentication context
│   │   └── Web3Context.tsx       # Web3 blockchain context
│   ├── contracts/
│   │   └── NFT.json             # Contract ABI
│   ├── config/
│   │   └── contracts.ts         # Contract configuration
│   ├── pages/
│   │   ├── Mint.tsx             # NFT minting page
│   │   └── NFTCollection.tsx    # NFT collection display
│   └── public/images/           # Sample NFT images (25 files)

dapp_punks-master (v2)/
├── contracts/
│   └── NFT.sol                  # Main NFT contract
├── scripts/
│   └── deploy.js                # Deployment script
├── artifacts/
│   └── contracts/NFT.sol/NFT.json # Compiled contract ABI
└── images/                      # Original NFT images
```

## Usage

1. **Connect Wallet**: Click "Connect Wallet" in the navigation
2. **Mint NFTs**: Go to `/mint`, select a character, and mint
3. **View Collection**: Go to `/nft-collection` to see your NFTs
4. **Sample Data**: Sample NFTs are shown when wallet is not connected

## Development Notes

- The UI uses ethers.js v6 for Web3 interactions
- Contract address is configurable in `src/config/contracts.ts`
- Sample images are copied from the Hardhat project
- The contract supports both basic and metadata-rich minting
- Soulbound NFTs cannot be transferred once minted

## Troubleshooting

1. **MetaMask Connection Issues**: Make sure you're on the Hardhat network
2. **Contract Not Found**: Verify the contract address in config
3. **Transaction Failures**: Check you have enough ETH for gas fees
4. **Image Loading**: Sample images are served from `/public/images/`

## Next Steps

1. Deploy to a testnet (Goerli, Sepolia)
2. Upload metadata to IPFS
3. Add more advanced loyalty program features
4. Implement marketplace functionality