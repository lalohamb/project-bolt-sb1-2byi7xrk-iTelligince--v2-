import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ethers } from 'ethers';
import NFTContract from '../contracts/NFT.json';
import { CONTRACT_CONFIG } from '../config/contracts';

interface Web3ContextType {
  provider: ethers.BrowserProvider | null;
  signer: ethers.JsonRpcSigner | null;
  account: string | null;
  nftContract: ethers.Contract | null;
  isConnected: boolean;
  isLoading: boolean;
  connectWallet: () => Promise<void>;
  disconnectWallet: () => void;
  mintNFT: (quantity: number) => Promise<string>;
  getUserNFTs: (address: string) => Promise<any[]>;
  getNFTMetadata: (tokenId: number) => Promise<any>;
}

const Web3Context = createContext<Web3ContextType | undefined>(undefined);

export function Web3Provider({ children }: { children: ReactNode }) {
  const [provider, setProvider] = useState<ethers.BrowserProvider | null>(null);
  const [signer, setSigner] = useState<ethers.JsonRpcSigner | null>(null);
  const [account, setAccount] = useState<string | null>(null);
  const [nftContract, setNftContract] = useState<ethers.Contract | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    checkConnection();
  }, []);

  const checkConnection = async () => {
    if (typeof window.ethereum !== 'undefined') {
      try {
        const provider = new ethers.BrowserProvider(window.ethereum);
        const accounts = await provider.listAccounts();
        
        if (accounts.length > 0) {
          const signer = await provider.getSigner();
          const address = await signer.getAddress();
          
          setProvider(provider);
          setSigner(signer);
          setAccount(address);
          setIsConnected(true);
          
          // Initialize contract
          const contract = new ethers.Contract(CONTRACT_CONFIG.NFT_CONTRACT_ADDRESS, NFTContract.abi, signer);
          setNftContract(contract);
        }
      } catch (error) {
        console.error('Error checking connection:', error);
      }
    }
  };

  const connectWallet = async () => {
    if (typeof window.ethereum === 'undefined') {
      alert('Please install MetaMask to use this feature');
      return;
    }

    setIsLoading(true);
    try {
      // Request account access
      const accounts = await window.ethereum.request({ method: 'eth_requestAccounts' });
      
      if (!accounts || accounts.length === 0) {
        throw new Error('No accounts found. Please create or unlock an account in MetaMask.');
      }
      
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const address = await signer.getAddress();
      
      // Check if we're on the correct network
      const network = await provider.getNetwork();
      if (Number(network.chainId) !== CONTRACT_CONFIG.NETWORK_ID) {
        try {
          await window.ethereum.request({
            method: 'wallet_switchEthereumChain',
            params: [{ chainId: `0x${CONTRACT_CONFIG.NETWORK_ID.toString(16)}` }],
          });
        } catch (switchError: any) {
          // If the network doesn't exist, add it
          if (switchError.code === 4902) {
            await window.ethereum.request({
              method: 'wallet_addEthereumChain',
              params: [{
                chainId: `0x${CONTRACT_CONFIG.NETWORK_ID.toString(16)}`,
                chainName: CONTRACT_CONFIG.NETWORK_NAME,
                nativeCurrency: {
                  name: 'ETH',
                  symbol: 'ETH',
                  decimals: 18
                },
                rpcUrls: [CONTRACT_CONFIG.RPC_URL],
              }],
            });
          }
        }
      }
      
      setProvider(provider);
      setSigner(signer);
      setAccount(address);
      setIsConnected(true);
      
      // Initialize contract
      const contract = new ethers.Contract(CONTRACT_CONFIG.NFT_CONTRACT_ADDRESS, NFTContract.abi, signer);
      setNftContract(contract);
      
    } catch (error: any) {
      console.error('Error connecting wallet:', error);
      if (error.code === 4001) {
        alert('Please create or unlock an account in MetaMask, then try connecting again.');
      } else {
        alert(`Failed to connect wallet: ${error.message || 'Unknown error'}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const disconnectWallet = () => {
    setProvider(null);
    setSigner(null);
    setAccount(null);
    setNftContract(null);
    setIsConnected(false);
  };

  const mintNFT = async (quantity: number): Promise<string> => {
    if (!nftContract || !signer) {
      throw new Error('Wallet not connected');
    }

    try {
      // Get the cost per NFT
      const cost = await nftContract.cost();
      const totalCost = cost * BigInt(quantity);
      
      // Call the mint function
      const tx = await nftContract.mint(quantity, {
        value: totalCost
      });
      
      // Wait for transaction confirmation
      const receipt = await tx.wait();
      return receipt.hash;
    } catch (error: any) {
      console.error('Minting error:', error);
      throw new Error(error.reason || 'Failed to mint NFT');
    }
  };

  const getUserNFTs = async (address: string): Promise<any[]> => {
    if (!nftContract) {
      return [];
    }

    try {
      const tokenIds = await nftContract.walletOfOwner(address);
      const nfts = [];
      
      for (const tokenId of tokenIds) {
        try {
          const metadata = await nftContract.getNFTMetadata(tokenId);
          const tokenURI = await nftContract.tokenURI(tokenId);
          
          nfts.push({
            tokenId: tokenId.toString(),
            name: metadata[0],
            description: metadata[1],
            image: metadata[2],
            perk: metadata[3],
            isSoulbound: metadata[4],
            tokenURI
          });
        } catch (error) {
          console.error(`Error fetching metadata for token ${tokenId}:`, error);
        }
      }
      
      return nfts;
    } catch (error) {
      console.error('Error fetching user NFTs:', error);
      return [];
    }
  };

  const getNFTMetadata = async (tokenId: number): Promise<any> => {
    if (!nftContract) {
      throw new Error('Contract not initialized');
    }

    try {
      const metadata = await nftContract.getNFTMetadata(tokenId);
      const tokenURI = await nftContract.tokenURI(tokenId);
      
      return {
        tokenId: tokenId.toString(),
        name: metadata[0],
        description: metadata[1],
        image: metadata[2],
        perk: metadata[3],
        isSoulbound: metadata[4],
        tokenURI
      };
    } catch (error) {
      console.error('Error fetching NFT metadata:', error);
      throw error;
    }
  };

  return (
    <Web3Context.Provider
      value={{
        provider,
        signer,
        account,
        nftContract,
        isConnected,
        isLoading,
        connectWallet,
        disconnectWallet,
        mintNFT,
        getUserNFTs,
        getNFTMetadata,
      }}
    >
      {children}
    </Web3Context.Provider>
  );
}

export function useWeb3() {
  const context = useContext(Web3Context);
  if (context === undefined) {
    throw new Error('useWeb3 must be used within a Web3Provider');
  }
  return context;
}

// Extend Window interface for TypeScript
declare global {
  interface Window {
    ethereum?: any;
  }
}