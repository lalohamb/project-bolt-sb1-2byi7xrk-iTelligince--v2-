import { useState, useEffect } from 'react';
import { Search, Filter, TrendingUp } from 'lucide-react';
import Navigation from '../components/Navigation';
import { getMarketplaceListings, type MarketplaceListing, type NFTCharacter, type User } from '../lib/db-utils';

export default function Marketplace() {
  const [listings, setListings] = useState<Array<MarketplaceListing & { nft: NFTCharacter; seller: User }>>([]);
  const [filteredListings, setFilteredListings] = useState<Array<MarketplaceListing & { nft: NFTCharacter; seller: User }>>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [rarityFilter, setRarityFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<'newest' | 'price_low' | 'price_high'>('newest');

  useEffect(() => {
    loadListings();
  }, []);

  useEffect(() => {
    filterAndSortListings();
  }, [listings, searchQuery, rarityFilter, sortBy]);

  const loadListings = async () => {
    setIsLoading(true);
    const data = await getMarketplaceListings({ status: 'active' });
    setListings(data);
    setIsLoading(false);
  };

  const filterAndSortListings = () => {
    let filtered = [...listings];

    if (searchQuery) {
      filtered = filtered.filter(
        (listing) =>
          listing.nft.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
          listing.nft.role.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (rarityFilter !== 'all') {
      filtered = filtered.filter((listing) => listing.nft.rarity === rarityFilter);
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case 'price_low':
          return a.price - b.price;
        case 'price_high':
          return b.price - a.price;
        case 'newest':
        default:
          return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
      }
    });

    setFilteredListings(filtered);
  };

  const rarityColors = {
    Legendary: 'from-yellow-500 to-orange-500',
    Epic: 'from-purple-500 to-pink-500',
    Rare: 'from-blue-500 to-cyan-500',
    Uncommon: 'from-green-500 to-emerald-500',
  };

  return (
    <div className="min-h-screen bg-black text-gray-100 relative">
      <div className="fixed inset-0 bg-gradient-to-b from-slate-900 via-black to-slate-950" />

      <div className="relative z-10">
        <Navigation />

        <div className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <h1 className="text-6xl md:text-7xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-500 to-blue-600 bg-clip-text text-transparent">
                  NFT Marketplace
                </span>
              </h1>
              <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                Discover and collect unique Intelligence Universe NFTs from other collectors
              </p>
              <div className="w-32 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-6"></div>
            </div>

            <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6 bg-slate-900/50 border border-blue-500/30 p-6">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Search NFTs..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500 pl-10 pr-4 py-3 outline-none transition-colors"
                />
              </div>

              <div className="relative">
                <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <select
                  value={rarityFilter}
                  onChange={(e) => setRarityFilter(e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500 pl-10 pr-4 py-3 outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="all">All Rarities</option>
                  <option value="Legendary">Legendary</option>
                  <option value="Epic">Epic</option>
                  <option value="Rare">Rare</option>
                  <option value="Uncommon">Uncommon</option>
                </select>
              </div>

              <div className="relative">
                <TrendingUp className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as 'newest' | 'price_low' | 'price_high')}
                  className="w-full bg-slate-800 border border-slate-700 focus:border-blue-500 pl-10 pr-4 py-3 outline-none transition-colors appearance-none cursor-pointer"
                >
                  <option value="newest">Newest First</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                </select>
              </div>
            </div>

            <div className="mb-6 flex items-center justify-between">
              <p className="text-gray-400">
                {filteredListings.length} {filteredListings.length === 1 ? 'NFT' : 'NFTs'} available
              </p>
            </div>

            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="text-gray-400">Loading marketplace...</div>
              </div>
            ) : filteredListings.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {filteredListings.map((listing) => (
                  <div
                    key={listing.id}
                    className="group relative border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 overflow-hidden cursor-pointer"
                  >
                    <div className="aspect-[3/4] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                      <img
                        src={listing.nft.image_url}
                        alt={listing.nft.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div
                        className={`absolute top-3 left-3 bg-gradient-to-r ${
                          rarityColors[listing.nft.rarity as keyof typeof rarityColors]
                        } px-3 py-1 text-xs font-bold text-white shadow-lg`}
                      >
                        {listing.nft.rarity}
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="text-white font-bold text-lg bg-blue-600/80 px-6 py-3 backdrop-blur-sm border border-blue-400">
                          BUY NOW
                        </span>
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-bold text-sm mb-2 text-gray-200 group-hover:text-blue-300 transition-colors line-clamp-2">
                        {listing.nft.name}
                      </h3>
                      <p className="text-xs text-gray-500 mb-3">{listing.nft.role}</p>

                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-xs text-gray-500 mb-1">Price</p>
                          <p className="text-lg font-bold text-blue-300">{listing.price} ETH</p>
                        </div>
                        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 text-sm font-semibold transition-colors">
                          Buy
                        </button>
                      </div>

                      <div className="mt-3 pt-3 border-t border-slate-700 flex items-center justify-between text-xs text-gray-500">
                        <span>Seller: {listing.seller.username || `${listing.seller.wallet_address.slice(0, 6)}...`}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <h3 className="text-2xl font-bold text-gray-400 mb-2">No Listings Found</h3>
                <p className="text-gray-600">Try adjusting your search or filters</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
