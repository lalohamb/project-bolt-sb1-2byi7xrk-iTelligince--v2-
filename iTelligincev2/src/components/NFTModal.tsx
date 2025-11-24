import { X, Shield, Zap, Users, ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';

interface NFTModalProps {
  character: {
    name: string;
    role: string;
    rarity: string;
    image: string;
    description?: string;
    attributes?: { trait: string; value: string }[];
    backstory?: string;
  } | null;
  onClose: () => void;
}

export default function NFTModal({ character, onClose }: NFTModalProps) {
  if (!character) return null;

  const rarityColors = {
    Legendary: 'from-yellow-500 to-orange-500',
    Epic: 'from-purple-500 to-pink-500',
    Rare: 'from-blue-500 to-cyan-500',
    Uncommon: 'from-green-500 to-emerald-500',
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-w-5xl w-full bg-gradient-to-br from-slate-900 to-slate-950 border border-blue-500/50 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-slate-800/80 hover:bg-slate-700 border border-blue-500/30 hover:border-blue-500 transition-all"
        >
          <X className="w-6 h-6 text-gray-300" />
        </button>

        <div className="grid md:grid-cols-2 gap-8 p-8">
          <div className="relative">
            <div className="aspect-[3/4] relative overflow-hidden border border-blue-500/30">
              <img
                src={character.image}
                alt={character.name}
                className="w-full h-full object-cover"
              />
              <div className={`absolute top-4 left-4 bg-gradient-to-r ${rarityColors[character.rarity as keyof typeof rarityColors]} px-4 py-2 text-sm font-bold text-white shadow-lg`}>
                {character.rarity}
              </div>
            </div>

            <div className="mt-6 grid grid-cols-3 gap-3">
              <div className="border border-blue-500/30 bg-slate-800/50 p-4 text-center">
                <Shield className="w-6 h-6 text-blue-400 mx-auto mb-2" />
                <div className="text-xs text-gray-400">Power</div>
                <div className="text-lg font-bold text-blue-300">
                  {character.rarity === 'Legendary' ? '95' : character.rarity === 'Epic' ? '85' : character.rarity === 'Rare' ? '75' : '65'}
                </div>
              </div>
              <div className="border border-blue-500/30 bg-slate-800/50 p-4 text-center">
                <Zap className="w-6 h-6 text-cyan-400 mx-auto mb-2" />
                <div className="text-xs text-gray-400">Speed</div>
                <div className="text-lg font-bold text-cyan-300">
                  {character.rarity === 'Legendary' ? '90' : character.rarity === 'Epic' ? '80' : character.rarity === 'Rare' ? '70' : '60'}
                </div>
              </div>
              <div className="border border-blue-500/30 bg-slate-800/50 p-4 text-center">
                <Users className="w-6 h-6 text-violet-400 mx-auto mb-2" />
                <div className="text-xs text-gray-400">Influence</div>
                <div className="text-lg font-bold text-violet-300">
                  {character.rarity === 'Legendary' ? '98' : character.rarity === 'Epic' ? '88' : character.rarity === 'Rare' ? '78' : '68'}
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col">
            <div className="mb-6">
              <h2 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                {character.name}
              </h2>
              <p className="text-xl text-gray-400 mb-4">{character.role}</p>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-transparent"></div>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-blue-300 mb-3">BACKSTORY</h3>
              <p className="text-gray-300 leading-relaxed">
                {character.backstory || `A key figure in the Intelligence Universe, ${character.name} serves as ${character.role.toLowerCase()}. Their influence shapes the future of humanity in the year 2092.`}
              </p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-bold text-blue-300 mb-3">ATTRIBUTES</h3>
              <div className="space-y-2">
                {(character.attributes || [
                  { trait: 'Faction', value: 'World Council' },
                  { trait: 'Status', value: 'Active' },
                  { trait: 'Neural Link', value: 'Enhanced' },
                ]).map((attr, index) => (
                  <div key={index} className="flex justify-between border-b border-slate-700 pb-2">
                    <span className="text-gray-400">{attr.trait}</span>
                    <span className="text-blue-300 font-semibold">{attr.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-auto pt-6 border-t border-slate-700">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <Link
                  to="/mint"
                  onClick={onClose}
                  className="bg-blue-600 hover:bg-blue-500 py-3 text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2 border border-blue-400/50"
                >
                  <ShoppingCart className="w-4 h-4" />
                  MINT NFT
                </Link>
                <Link
                  to="/marketplace"
                  onClick={onClose}
                  className="border-2 border-blue-500 hover:bg-blue-500/20 py-3 text-sm font-bold transition-all duration-300 flex items-center justify-center gap-2"
                >
                  MARKETPLACE
                </Link>
              </div>
              <button className="w-full border border-slate-700 hover:border-pink-500/50 hover:bg-pink-500/10 py-3 text-sm font-semibold transition-all duration-300 flex items-center justify-center gap-2 text-gray-400 hover:text-pink-300">
                <Heart className="w-4 h-4" />
                Add to Favorites
              </button>
              <div className="mt-4 text-center text-sm text-gray-500">
                NFT ID: #{Math.floor(Math.random() * 10000).toString().padStart(4, '0')}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
