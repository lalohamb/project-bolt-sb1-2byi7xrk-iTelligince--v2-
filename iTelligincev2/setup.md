# Quick Setup Guide

## 1. Start Hardhat Network
```bash
cd "../dapp_punks-master (v2)"
npx hardhat node
```

## 2. Deploy Contract (in new terminal)
```bash
cd "../dapp_punks-master (v2)"
npx hardhat run scripts/deploy.js --network localhost
```

## 3. Update Contract Address
Copy the deployed contract address and update it in:
`src/config/contracts.ts` - line 4: `NFT_CONTRACT_ADDRESS`

## 4. Start UI
```bash
npm run dev
```

## 5. Configure MetaMask
- Network: Hardhat Local
- RPC: http://127.0.0.1:8545
- Chain ID: 31337
- Import test account private key from Hardhat output

## Ready to Use!
- Visit http://localhost:5173
- Connect wallet
- Mint NFTs at /mint
- View collection at /nft-collection