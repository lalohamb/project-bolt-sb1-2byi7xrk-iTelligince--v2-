// Contract configuration
export const CONTRACT_CONFIG = {
  // Update this with your deployed contract address
  NFT_CONTRACT_ADDRESS: "0x5FbDB2315678afecb367f032d93F642f64180aa3", // Default Hardhat address
  
  // Network configuration
  NETWORK_ID: 31337, // Hardhat local network
  NETWORK_NAME: "Hardhat Local",
  RPC_URL: "http://127.0.0.1:8545",
  
  // Contract deployment parameters (for reference)
  DEPLOYMENT_PARAMS: {
    name: "Intelligence NFT",
    symbol: "INTEL",
    cost: "50000000000000000", // 0.05 ETH in wei
    maxSupply: 10000,
    allowMintingOn: Math.floor(Date.now() / 1000), // Current timestamp
    baseURI: "https://gateway.pinata.cloud/ipfs/YOUR_IPFS_HASH/"
  }
};

// Instructions for deployment:
// 1. Start Hardhat local network: npx hardhat node
// 2. Deploy contract: npx hardhat run scripts/deploy.js --network localhost
// 3. Update NFT_CONTRACT_ADDRESS above with the deployed address
// 4. Make sure MetaMask is connected to the Hardhat network