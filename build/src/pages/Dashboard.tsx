import { useState, useEffect } from 'react';
import { Package, TrendingUp, Award, Heart } from 'lucide-react';
import Navigation from '../components/Navigation';
import { useAuth } from '../contexts/AuthContext';
import { getUserNFTs, getUserFavorites, type NFTOwnership, type NFTCharacter } from '../lib/db-utils';

export default function Dashboard() {
  const { user } = useAuth();
  const [ownedNFTs, setOwnedNFTs] = useState<Array<NFTOwnership & { nft: NFTCharacter }>>([]);
  const [favorites, setFavorites] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'owned' | 'favorites'>('owned');

  useEffect(() => {
    if (user) {
      loadUserData();
    }
  }, [user]);

  const loadUserData = async () => {
    if (!user) return;

    setIsLoading(true);
    const [nfts, favs] = await Promise.all([
      getUserNFTs(user.id),
      getUserFavorites(user.id),
    ]);

    setOwnedNFTs(nfts);
    setFavorites(favs);
    setIsLoading(false);
  };

  const rarityColors = {
    Legendary: 'from-yellow-500 to-orange-500',
    Epic: 'from-purple-500 to-pink-500',
    Rare: 'from-blue-500 to-cyan-500',
    Uncommon: 'from-green-500 to-emerald-500',
  };

  const stats = [
    {
      label: 'Total NFTs',
      value: ownedNFTs.length,
      icon: Package,
      color: 'text-blue-400',
    },
    {
      label: 'Total Spent',
      value: `${user?.total_spent || 0} ETH`,
      icon: TrendingUp,
      color: 'text-green-400',
    },
    {
      label: 'Achievements',
      value: '0',
      icon: Award,
      color: 'text-yellow-400',
    },
    {
      label: 'Favorites',
      value: favorites.length,
      icon: Heart,
      color: 'text-pink-400',
    },
  ];

  if (!user) {
    return (
      <div className="min-h-screen bg-black text-gray-100 relative">
        <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-950" />
        <div className="relative z-10">
          <Navigation />
          <div className="pt-32 pb-20 px-6">
            <div className="max-w-4xl mx-auto text-center">
              <h1 className="text-5xl font-bold mb-6 bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                Sign In Required
              </h1>
              <p className="text-xl text-gray-400 mb-8">
                Please sign in to view your dashboard and NFT collection
              </p>
              <a
                href="/"
                className="inline-block bg-blue-600 hover:bg-blue-500 px-8 py-3 font-semibold transition-colors"
              >
                Go to Home
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-gray-100 relative">
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-950" />

      <div className="relative z-10">
        <Navigation />

        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="mb-12">
              <h1 className="text-5xl md:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                  My Dashboard
                </span>
              </h1>
              <p className="text-xl text-gray-400">Welcome back, {user?.username || 'Collector'}!</p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className="bg-slate-900/50 border border-blue-500/30 p-6 hover:border-blue-500/50 transition-all"
                >
                  <div className="flex items-center justify-between mb-3">
                    <stat.icon className={`w-8 h-8 ${stat.color}`} />
                  </div>
                  <div className="text-3xl font-bold text-blue-300 mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-500">{stat.label}</div>
                </div>
              ))}
            </div>

            <div className="mb-8 flex gap-4 border-b border-slate-700">
              <button
                onClick={() => setActiveTab('owned')}
                className={`px-6 py-3 font-semibold transition-all ${
                  activeTab === 'owned'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                My NFTs ({ownedNFTs.length})
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`px-6 py-3 font-semibold transition-all ${
                  activeTab === 'favorites'
                    ? 'text-blue-400 border-b-2 border-blue-400'
                    : 'text-gray-500 hover:text-gray-300'
                }`}
              >
                Favorites ({favorites.length})
              </button>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-gray-400">Loading...</div>
              </div>
            ) : activeTab === 'owned' ? (
              ownedNFTs.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                  {ownedNFTs.map((ownership) => (
                    <div
                      key={ownership.id}
                      className="group relative border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 overflow-hidden"
                    >
                      <div className="aspect-[3/4] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                        <img
                          src={ownership.nft.image_url}
                          alt={ownership.nft.name}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div
                          className={`absolute top-3 left-3 bg-gradient-to-r ${
                            rarityColors[ownership.nft.rarity as keyof typeof rarityColors]
                          } px-3 py-1 text-xs font-bold text-white`}
                        >
                          {ownership.nft.rarity}
                        </div>
                        {ownership.is_listed && (
                          <div className="absolute top-3 right-3 bg-green-500 px-3 py-1 text-xs font-bold text-white">
                            LISTED
                          </div>
                        )}
                      </div>

                      <div className="p-4">
                        <h3 className="font-bold text-sm mb-2 text-gray-200 group-hover:text-blue-300 transition-colors line-clamp-2">
                          {ownership.nft.name}
                        </h3>
                        <p className="text-xs text-gray-500 mb-2">{ownership.nft.role}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500">
                          <span>Token #{ownership.token_id}</span>
                          <span>{ownership.acquisition_type}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20">
                  <Package className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                  <h3 className="text-2xl font-bold text-gray-400 mb-2">No NFTs Yet</h3>
                  <p className="text-gray-600 mb-6">Start your collection by minting your first NFT</p>
                  <a
                    href="/mint"
                    className="inline-block bg-blue-600 hover:bg-blue-500 px-8 py-3 font-semibold transition-all"
                  >
                    Mint NFT
                  </a>
                </div>
              )
            ) : favorites.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {favorites.map((fav) => (
                  <div
                    key={fav.id}
                    className="group relative border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 overflow-hidden"
                  >
                    <div className="aspect-[3/4] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={fav.nft.image_url}
                        alt={fav.nft.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div
                        className={`absolute top-3 left-3 bg-gradient-to-r ${
                          rarityColors[fav.nft.rarity as keyof typeof rarityColors]
                        } px-3 py-1 text-xs font-bold text-white`}
                      >
                        {fav.nft.rarity}
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-sm mb-2 text-gray-200 group-hover:text-blue-300 transition-colors line-clamp-2">
                        {fav.nft.name}
                      </h3>
                      <p className="text-xs text-gray-500">{fav.nft.role}</p>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Heart className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-400 mb-2">No Favorites</h3>
                <p className="text-gray-600">Browse the collection and add your favorite NFTs</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
