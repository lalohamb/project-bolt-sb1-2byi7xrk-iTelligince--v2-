import { useState, useEffect } from 'react';
import { Loader2, CheckCircle, XCircle, Zap } from 'lucide-react';
import Navigation from '../components/Navigation';
import { useWeb3 } from '../contexts/Web3Context';

// Sample NFT data using the copied images
const sampleNFTs = [
  {
    id: 1,
    name: 'Cyber Punk #1',
    image: '/images/1.png',
    rarity: 'Legendary',
    role: 'Hacker'
  },
  {
    id: 2,
    name: 'Cyber Punk #2',
    image: '/images/2.png',
    rarity: 'Epic',
    role: 'Warrior'
  },
  {
    id: 3,
    name: 'Cyber Punk #3',
    image: '/images/3.png',
    rarity: 'Rare',
    role: 'Scout'
  },
  {
    id: 4,
    name: 'Cyber Punk #4',
    image: '/images/4.png',
    rarity: 'Uncommon',
    role: 'Engineer'
  },
  {
    id: 5,
    name: 'Cyber Punk #5',
    image: '/images/5.png',
    rarity: 'Epic',
    role: 'Medic'
  },
  {
    id: 6,
    name: 'Cyber Punk #6',
    image: '/images/6.png',
    rarity: 'Rare',
    role: 'Pilot'
  }
];

export default function Mint() {
  const { account, isConnected, mintNFT } = useWeb3();
  const [selectedCharacter, setSelectedCharacter] = useState<any>(null);
  const [mintQuantity, setMintQuantity] = useState(1);
  const [isMinting, setIsMinting] = useState(false);
  const [mintStatus, setMintStatus] = useState<'idle' | 'pending' | 'success' | 'error'>('idle');
  const [txHash, setTxHash] = useState<string>('');

  const handleMint = async () => {
    if (!isConnected || !selectedCharacter) {
      alert('Please connect wallet and select a character');
      return;
    }

    setIsMinting(true);
    setMintStatus('pending');

    try {
      const hash = await mintNFT(mintQuantity);
      setTxHash(hash);
      setMintStatus('success');
    } catch (error: any) {
      console.error('Minting error:', error);
      alert(error.message || 'Failed to mint NFT');
      setMintStatus('error');
    } finally {
      setIsMinting(false);
    }
  };

  const rarityColors = {
    Legendary: 'from-yellow-500 to-orange-500',
    Epic: 'from-purple-500 to-pink-500',
    Rare: 'from-blue-500 to-cyan-500',
    Uncommon: 'from-green-500 to-emerald-500',
  };

  const mintPrice = 0.05;
  const totalCost = mintPrice * mintQuantity;

  return (
    <div className="min-h-screen bg-black text-gray-100 relative">
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-950" />

      <div className="relative z-10">
        <Navigation />

        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  Mint Your NFT
                </span>
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                Join the Intelligence Universe by minting unique character NFTs. Each character comes with exclusive attributes and backstory.
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto"></div>
            </div>

            {!isConnected && (
              <div className="max-w-4xl mx-auto mb-12 bg-slate-900/50 border border-blue-500/30 p-8 text-center">
                <p className="text-xl text-gray-300 mb-4">Connect your wallet to start minting</p>
                <p className="text-gray-500">Use the Connect Wallet button in the navigation above</p>
              </div>
            )}

            <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
              <div>
                <h2 className="text-3xl font-bold text-blue-300 mb-6">Available Characters</h2>

                <div className="grid grid-cols-2 gap-4">
                  {sampleNFTs.map((character) => (
                    <button
                      key={character.id}
                      onClick={() => setSelectedCharacter(character)}
                      className={`group relative border ${
                        selectedCharacter?.id === character.id
                          ? 'border-blue-500 ring-2 ring-blue-500'
                          : 'border-slate-700 hover:border-blue-500/50'
                      } bg-slate-900 transition-all duration-300 overflow-hidden`}
                    >
                      <div className="aspect-[3/4] relative">
                        <img
                          src={character.image}
                          alt={character.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className={`absolute top-2 left-2 bg-gradient-to-r ${rarityColors[character.rarity as keyof typeof rarityColors]} px-2 py-1 text-xs font-bold`}>
                          {character.rarity}
                        </div>
                      </div>
                      <div className="p-3">
                        <h3 className="font-bold text-sm text-left line-clamp-1">{character.name}</h3>
                        <p className="text-xs text-gray-500 text-left">{character.role}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="lg:sticky lg:top-32 h-fit">
                <div className="bg-slate-900 border border-blue-500/30 p-8">
                  <h2 className="text-3xl font-bold text-blue-300 mb-6">Mint Details</h2>

                  {selectedCharacter ? (
                    <>
                      <div className="mb-6">
                        <img
                          src={selectedCharacter.image}
                          alt={selectedCharacter.name}
                          className="w-full aspect-[3/4] object-cover border border-blue-500/30 mb-4"
                        />
                        <h3 className="text-xl font-bold mb-2">{selectedCharacter.name}</h3>
                        <p className="text-gray-400 mb-4">{selectedCharacter.role}</p>
                        <div className={`inline-block bg-gradient-to-r ${rarityColors[selectedCharacter.rarity as keyof typeof rarityColors]} px-3 py-1 text-sm font-bold mb-4`}>
                          {selectedCharacter.rarity}
                        </div>
                      </div>

                      <div className="space-y-4 mb-6">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Price per NFT</span>
                          <span className="font-bold text-blue-300">{mintPrice} ETH</span>
                        </div>

                        <div className="flex justify-between items-center">
                          <span className="text-gray-400">Quantity</span>
                          <div className="flex items-center gap-3">
                            <button
                              onClick={() => setMintQuantity(Math.max(1, mintQuantity - 1))}
                              className="w-8 h-8 bg-slate-800 hover:bg-slate-700 border border-blue-500/30 flex items-center justify-center"
                              disabled={mintQuantity <= 1}
                            >
                              -
                            </button>
                            <span className="font-bold w-8 text-center">{mintQuantity}</span>
                            <button
                              onClick={() => setMintQuantity(Math.min(10, mintQuantity + 1))}
                              className="w-8 h-8 bg-slate-800 hover:bg-slate-700 border border-blue-500/30 flex items-center justify-center"
                              disabled={mintQuantity >= 10}
                            >
                              +
                            </button>
                          </div>
                        </div>

                        <div className="border-t border-slate-700 pt-4 flex justify-between items-center">
                          <span className="text-lg font-bold">Total Cost</span>
                          <span className="text-2xl font-bold text-blue-300">{totalCost.toFixed(3)} ETH</span>
                        </div>
                      </div>

                      {mintStatus === 'idle' && (
                        <button
                          onClick={handleMint}
                          disabled={!isConnected || isMinting}
                          className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-slate-700 disabled:cursor-not-allowed py-4 text-lg font-bold transition-all duration-300 flex items-center justify-center gap-3"
                        >
                          {isMinting ? (
                            <>
                              <Loader2 className="w-5 h-5 animate-spin" />
                              Minting...
                            </>
                          ) : (
                            <>
                              <Zap className="w-5 h-5" />
                              Mint NFT
                            </>
                          )}
                        </button>
                      )}

                      {mintStatus === 'pending' && (
                        <div className="bg-blue-900/30 border border-blue-500/50 p-6 text-center">
                          <Loader2 className="w-12 h-12 text-blue-400 animate-spin mx-auto mb-4" />
                          <p className="text-blue-300 font-bold mb-2">Transaction Pending</p>
                          <p className="text-sm text-gray-400">Please wait while your NFT is being minted...</p>
                        </div>
                      )}

                      {mintStatus === 'success' && (
                        <div className="bg-green-900/30 border border-green-500/50 p-6 text-center">
                          <CheckCircle className="w-12 h-12 text-green-400 mx-auto mb-4" />
                          <p className="text-green-300 font-bold mb-2">Mint Successful!</p>
                          <p className="text-sm text-gray-400 mb-2">Your NFT has been minted successfully</p>
                          {txHash && (
                            <p className="text-xs text-gray-500 mb-4 break-all">TX: {txHash}</p>
                          )}
                          <button
                            onClick={() => setMintStatus('idle')}
                            className="bg-green-600 hover:bg-green-500 px-6 py-2 font-semibold"
                          >
                            Mint Another
                          </button>
                        </div>
                      )}

                      {mintStatus === 'error' && (
                        <div className="bg-red-900/30 border border-red-500/50 p-6 text-center">
                          <XCircle className="w-12 h-12 text-red-400 mx-auto mb-4" />
                          <p className="text-red-300 font-bold mb-2">Mint Failed</p>
                          <p className="text-sm text-gray-400 mb-4">There was an error minting your NFT</p>
                          <button
                            onClick={() => setMintStatus('idle')}
                            className="bg-red-600 hover:bg-red-500 px-6 py-2 font-semibold"
                          >
                            Try Again
                          </button>
                        </div>
                      )}
                    </>
                  ) : (
                    <p className="text-gray-500 text-center py-12">Select a character to mint</p>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
