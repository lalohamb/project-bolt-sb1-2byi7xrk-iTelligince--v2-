import { useState, useEffect } from 'react';
import Navigation from '../components/Navigation';
import NFTModal from '../components/NFTModal';
import { useWeb3 } from '../contexts/Web3Context';
import { Loader2 } from 'lucide-react';

export default function NFTCollection() {
  const { account, isConnected, getUserNFTs } = useWeb3();
  const [userNFTs, setUserNFTs] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [scrollY, setScrollY] = useState(0);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);
  const [selectedNFT, setSelectedNFT] = useState<any>(null);

  const backgrounds = [
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/6iW1n07qfRyFLXOC/exclusion-zone-8xtd8GOFS7ocWEOS.png',
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=530,fit=crop,trim=0;24.061381074168796;0;22.342710997442456/6iW1n07qfRyFLXOC/close-up-QpH2loXMMTgHN0wI.png',
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1255,fit=crop/6iW1n07qfRyFLXOC/rev-corp-headquaters-ntFGVcwZUTbPWFHL.png',
  ];

  // Sample NFT data for display when no wallet is connected
  const sampleNFTs = [
    { id: 1, name: 'Cyber Punk #1', image: '/images/1.png', tokenId: '1' },
    { id: 2, name: 'Cyber Punk #2', image: '/images/2.png', tokenId: '2' },
    { id: 3, name: 'Cyber Punk #3', image: '/images/3.png', tokenId: '3' },
    { id: 4, name: 'Cyber Punk #4', image: '/images/4.png', tokenId: '4' },
    { id: 5, name: 'Cyber Punk #5', image: '/images/5.png', tokenId: '5' },
    { id: 6, name: 'Cyber Punk #6', image: '/images/6.png', tokenId: '6' },
  ];

  useEffect(() => {
    // Preload all background images
    backgrounds.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    if (isConnected && account) {
      loadUserNFTs();
    }
  }, [isConnected, account]);

  const loadUserNFTs = async () => {
    if (!account) return;
    
    setIsLoading(true);
    try {
      const nfts = await getUserNFTs(account);
      setUserNFTs(nfts);
    } catch (error) {
      console.error('Error loading NFTs:', error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const scrollPercentage = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

      let newIndex = 0;
      if (scrollPercentage >= 0.7) {
        newIndex = 2;
      } else if (scrollPercentage >= 0.3) {
        newIndex = 1;
      }

      if (newIndex !== currentBgIndex) {
        setCurrentBgIndex(newIndex);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentBgIndex]);

  return (
    <div className="min-h-screen bg-black text-gray-100 relative">
      {backgrounds.map((bg, index) => (
        <div
          key={index}
          className="fixed inset-0 bg-black transition-opacity duration-1000 ease-out"
          style={{
            backgroundImage: `url(${bg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            opacity: currentBgIndex === index ? 0.3 : 0,
            zIndex: 0,
          }}
        />
      ))}
      <div className="relative z-10">
        <Navigation />
        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  NFT Collection
                </span>
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
                {isConnected ? 'Your minted NFTs from the Intelligence Universe' : 'Sample NFTs from the Intelligence Universe'}
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto"></div>
            </div>

            {!isConnected && (
              <div className="max-w-4xl mx-auto mb-12 bg-slate-900/50 border border-blue-500/30 p-8 text-center">
                <p className="text-xl text-gray-300 mb-4">Connect your wallet to view your NFTs</p>
                <p className="text-gray-500">Showing sample NFTs below</p>
              </div>
            )}

            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <Loader2 className="w-12 h-12 text-blue-400 animate-spin" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {(isConnected ? userNFTs : sampleNFTs).map((nft, index) => (
                  <div key={nft.tokenId || nft.id} className="group bg-slate-900 border border-slate-700 hover:border-blue-500/50 transition-all duration-300 overflow-hidden cursor-pointer" onClick={() => setSelectedNFT(nft)}>
                    <div className="aspect-[3/4] relative overflow-hidden">
                      <img
                        src={nft.image}
                        alt={nft.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        onError={(e) => {
                          const target = e.target as HTMLImageElement;
                          target.src = `/images/${(index % 6) + 1}.png`;
                        }}
                      />
                      {nft.isSoulbound && (
                        <div className="absolute top-2 right-2 bg-purple-600 px-2 py-1 text-xs font-bold">
                          Soulbound
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white font-bold text-lg bg-blue-600/80 px-6 py-3 backdrop-blur-sm border border-blue-400">
                          VIEW DETAILS
                        </span>
                      </div>
                    </div>
                    <div className="p-4">
                      <h3 className="font-bold text-lg mb-2">{nft.name}</h3>
                      {nft.description && (
                        <p className="text-gray-400 text-sm mb-2 line-clamp-2">{nft.description}</p>
                      )}
                      {nft.perk && (
                        <p className="text-blue-300 text-sm mb-2">Perk: {nft.perk}</p>
                      )}
                      {nft.tokenId && (
                        <p className="text-gray-500 text-xs">Token ID: {nft.tokenId}</p>
                      )}
                      <div className="w-full bg-blue-600 group-hover:bg-blue-500 py-2 text-sm font-semibold transition-colors text-center mt-3">
                        VIEW NFT
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {isConnected && userNFTs.length === 0 && !isLoading && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-400 mb-4">No NFTs found in your wallet</p>
                <p className="text-gray-500 mb-8">Mint your first NFT to get started!</p>
                <a
                  href="/mint"
                  className="inline-block bg-blue-600 hover:bg-blue-500 px-8 py-3 font-semibold transition-colors"
                >
                  Mint NFT
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      <NFTModal
        character={selectedNFT ? {
          name: selectedNFT.name,
          role: selectedNFT.description || 'NFT Character',
          rarity: selectedNFT.perk ? 'Epic' : 'Rare',
          image: selectedNFT.image,
          backstory: selectedNFT.description,
          attributes: selectedNFT.tokenId ? [
            { trait: 'Token ID', value: selectedNFT.tokenId },
            { trait: 'Soulbound', value: selectedNFT.isSoulbound ? 'Yes' : 'No' },
            ...(selectedNFT.perk ? [{ trait: 'Perk', value: selectedNFT.perk }] : [])
          ] : []
        } : null}
        onClose={() => setSelectedNFT(null)}
      />
    </div>
  );
}
