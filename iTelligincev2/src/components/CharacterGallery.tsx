import { useState } from 'react';
import { Lock } from 'lucide-react';
import NFTModal from './NFTModal';

interface Character {
  name: string;
  role: string;
  rarity: string;
  image: string;
  backstory?: string;
  attributes?: { trait: string; value: string }[];
}

const characters: Character[] = [
  {
    name: 'Director Elara Castellanos',
    role: 'World Council Director',
    rarity: 'Legendary',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=159.71300448430492;0;358.60089686098655;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_dr._elara_ed1bd30c-7529-4b24-8e21-994971f38626_1-Fq6DHoIaWf8IEkGi.png',
    backstory: 'As the Director of the World Council, Elara Castellanos commands the Algorithm and oversees humanity\'s integration with NeuraSync. Her vision of a unified, algorithmically-optimized society has shaped the world of 2092.',
    attributes: [
      { trait: 'Faction', value: 'World Council' },
      { trait: 'Status', value: 'Director' },
      { trait: 'Neural Link', value: 'Level 10' },
      { trait: 'Generation', value: 'First Wave' },
    ]
  },
  {
    name: 'Alexandra "Alex" Vale Astraeus',
    role: 'Resistance Leader',
    rarity: 'Legendary',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=39.529411764705884;482.25882352941176;134.4;79.05882352941177/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_alex_vale_310f39a3-6f6e-4150-8000-32a25b50f1bc_3-TO4QefwapxbAq4rj.png',
    backstory: 'Alex leads the resistance against the Algorithm\'s control. A former World Council operative, she discovered the truth about Aeloria and now fights to free humanity from algorithmic subjugation.',
    attributes: [
      { trait: 'Faction', value: 'Resistance' },
      { trait: 'Status', value: 'Leader' },
      { trait: 'Neural Link', value: 'Modified' },
      { trait: 'Generation', value: 'Second Wave' },
    ]
  },
  {
    name: 'Robert Varek Shen-Ra',
    role: 'Algorithmic Architect',
    rarity: 'Legendary',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=39.44654088050314;262.0377358490566;84.52830188679246;245.1320754716981/6iW1n07qfRyFLXOC/u6428833173_httpss.mj.runp_siloyl96a_a_hyper-realistic_cinema_0de44fa1-2fec-4765-b996-f3282cd464ac_1-aLQFvSpnchMGYbhO.png',
    backstory: 'Varek designed the core architecture of the Algorithm, unknowingly integrating Aetherion code. Now haunted by the consequences, he struggles between loyalty to his creation and the truth about its origins.',
    attributes: [
      { trait: 'Faction', value: 'World Council' },
      { trait: 'Status', value: 'Architect' },
      { trait: 'Neural Link', value: 'Level 9' },
      { trait: 'Generation', value: 'Founder' },
    ]
  },
  {
    name: 'Marcus Aurelius Wolfe',
    role: 'Corporate Strategist',
    rarity: 'Epic',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;221.94117647058823;0;226.5882352941177/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_marcus_au_23e69e15-ddd3-4d30-aee2-19ec0e093bdb_1-4PzQWoWn8X7nqn4Z.png'
  },
  {
    name: 'Juniper "Juno" Reyes',
    role: 'Neural Hacker',
    rarity: 'Epic',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;293.64705882352945;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_juniper__fc11da3b-4a1d-4a48-a3e2-19deef7c2494_2-Oq9YLGf8Mx2nvV3g.png'
  },
  {
    name: 'Chancellor Rhian Solas',
    role: 'Political Authority',
    rarity: 'Epic',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;332.47058823529414;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_chancell_27eb61df-4d3e-4d44-a9ea-b1e6c0e8f9e3_0-PaGeenKbLXMOLLnV.png'
  },
  {
    name: 'Director Yuehan Vos',
    role: 'Intelligence Director',
    rarity: 'Rare',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;350.11764705882354;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_director_fb0e9fc8-3fda-4c64-b1dd-7c06b2e8f9b9_2-nwlK2G1kGX2WQEgx.png'
  },
  {
    name: 'Dr. Viktor Lysenko',
    role: 'Neuroscientist',
    rarity: 'Rare',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;259.0588235294117;0;157.41176470588235/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_dr._vikt_49e08e58-2d00-4f7c-8c0d-6c5f41e9c2a0_1-Qr4JKNkGKlxnWvlG.png'
  },
  {
    name: 'Dr. Naomi Carter',
    role: 'Research Specialist',
    rarity: 'Rare',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;250.82352941176472;0;157.41176470588235/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_dr._naom_1ac92ed9-7dac-4d17-9d25-0f07d6b20ba8_2-Qr4JKNLKGlxnW1lG.png'
  },
  {
    name: 'General Adebayo Khumalo',
    role: 'Military Commander',
    rarity: 'Rare',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;286.5882352941176;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_general__99ba4a7f-85d6-4be8-ac10-07e11e488d0e_2-1RlPp7E40lsSxBXp.png'
  },
  {
    name: 'General Elias Rourke',
    role: 'Tactical Officer',
    rarity: 'Rare',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;311.29411764705884;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_general__7ac3f4b9-3398-4e9b-ad11-0c9a21886ad2_2-MNLP0vQfaJxBaqBG.png'
  },
  {
    name: 'Agent Jalen Myrick',
    role: 'Field Operative',
    rarity: 'Uncommon',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;321.17647058823525;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_agent_ja_a68595b7-db23-4584-ac4a-9c7a9e6c47ca_1-Qr4JKZ7KGlxnaJlG.png'
  },
  {
    name: 'Dr. Jonas Armitage',
    role: 'AI Ethics Researcher',
    rarity: 'Uncommon',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;337.64705882352945;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_dr._jona_3fc5b6cb-7ee0-407f-bb26-fa9c9dbafa71_0-K7O7pzDPK6MJpjyj.png'
  },
  {
    name: 'Aegis-7 Chassis',
    role: 'Urban Pacification Unit',
    rarity: 'Epic',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;305.6470588235294;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_aegis-7__4b7b0eed-c5e6-4764-acc3-95e2a99f2e5b_0-nrOyg5L6VGaWJxz3.png'
  },
  {
    name: 'Praetorian UCD-M',
    role: 'Compliance Drone',
    rarity: 'Rare',
    image: 'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=346,fit=crop,trim=0;325.17647058823525;0;0/6iW1n07qfRyFLXOC/u6428833173_a_photo-realistic_cinematic_portrait_of_praetori_df86e97d-f5ca-418c-98de-3b00d59ded69_3-1RlPp7l40lsSxnXp.png'
  },
];

const rarityColors = {
  Legendary: 'from-yellow-500 to-orange-500',
  Epic: 'from-purple-500 to-pink-500',
  Rare: 'from-blue-500 to-cyan-500',
  Uncommon: 'from-green-500 to-emerald-500',
};

export default function CharacterGallery() {
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
              NFT Collection
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Collect unique characters from the Intelligence Universe. Click any NFT to view details.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
          {characters.map((character, index) => (
            <div
              key={index}
              className="group relative border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 hover:border-blue-500/50 hover:scale-105 transition-all duration-300 overflow-hidden cursor-pointer"
              onClick={() => setSelectedCharacter(character)}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>

              <div className="aspect-[3/4] bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center relative overflow-hidden">
                <img
                  src={character.image}
                  alt={character.name}
                  loading="eager"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <div className="absolute top-3 right-3">
                  <Lock className="w-5 h-5 text-gray-500 group-hover:text-blue-400 transition-colors drop-shadow-lg" />
                </div>
                <div className={`absolute top-3 left-3 bg-gradient-to-r ${rarityColors[character.rarity as keyof typeof rarityColors]} px-3 py-1 text-xs font-bold text-white shadow-lg`}>
                  {character.rarity}
                </div>
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-white font-bold text-lg bg-blue-600/80 px-6 py-3 backdrop-blur-sm border border-blue-400">
                    VIEW DETAILS
                  </span>
                </div>
              </div>

              <div className="p-4">
                <h3 className="font-bold text-sm mb-2 text-gray-200 group-hover:text-blue-300 transition-colors line-clamp-2">
                  {character.name}
                </h3>
                <p className="text-xs text-gray-500 mb-3">{character.role}</p>
                <div className="w-full bg-blue-600 group-hover:bg-blue-500 py-2 text-sm font-semibold transition-colors text-center">
                  VIEW NFT
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <button className="border-2 border-blue-500 hover:bg-blue-500/20 px-10 py-4 font-semibold transition-all duration-300 text-lg">
            EXPLORE FULL COLLECTION
          </button>
        </div>
      </div>

      <NFTModal
        character={selectedCharacter}
        onClose={() => setSelectedCharacter(null)}
      />
    </section>
  );
}
