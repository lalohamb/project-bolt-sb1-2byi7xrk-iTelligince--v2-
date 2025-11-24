import { ChevronDown, Play } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Hero() {
  return (
    <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-black">
        <img
          src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/6iW1n07qfRyFLXOC/exclusion-zone-8xtd8GOFS7ocWEOS.png"
          alt="Exclusion Zone"
          loading="eager"
          decoding="async"
          className="w-full h-full object-cover opacity-95"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/50"></div>
      </div>

      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(59, 130, 246, 0.3) 1px, transparent 0)',
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <nav className="absolute top-0 left-0 right-0 z-20 flex items-center justify-between px-8 py-6">
        <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
          <img
            src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=799,fit=crop/6iW1n07qfRyFLXOC/intelligence-logo-xN2k7hu5fWh84zQM.png"
            alt="Intelligence Logo"
            loading="eager"
            decoding="async"
            className="w-12 h-12 object-contain"
          />
          <img
            src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,fit=crop,q=95/6iW1n07qfRyFLXOC/intelligence-text-yRjvHo2UhQ4aqS9e.png"
            alt="Intelligence Text"
            loading="eager"
            decoding="async"
            className="h-8 object-contain"
          />
        </Link>
        <div className="flex items-center gap-4">
          <Link
            to="/nft-collection"
            className="text-gray-300 hover:text-blue-400 font-semibold transition-colors text-sm"
          >
            COLLECTION
          </Link>
          <Link
            to="/marketplace"
            className="text-gray-300 hover:text-blue-400 font-semibold transition-colors text-sm"
          >
            MARKETPLACE
          </Link>
          <Link
            to="/mint"
            className="bg-blue-600 hover:bg-blue-500 px-6 py-2 font-semibold transition-all duration-300 text-sm"
          >
            MINT
          </Link>
          <Link
            to="/dashboard"
            className="border-2 border-blue-500 hover:bg-blue-500/20 px-6 py-2 font-semibold transition-all duration-300 text-sm"
          >
            DASHBOARD
          </Link>
        </div>
      </nav>

      <div className="relative z-10 text-center px-6 max-w-5xl">
        <div className="mb-8 inline-block">
          <div className="border border-blue-500/30 bg-blue-500/10 px-6 py-2 backdrop-blur-sm">
            <span className="text-blue-300 text-sm font-mono tracking-widest">YEAR 2092</span>
          </div>
        </div>

        <h1 className="text-7xl md:text-8xl font-bold mb-6 leading-tight">
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
            iN THE FUTURE
          </span>
        </h1>
        <h2 className="text-5xl md:text-6xl font-bold mb-12 text-gray-200">
          iNTELLIGENCE BEGINS WITH "A"
        </h2>

        <p className="text-xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
          Enter a world where human consciousness merges with alien technology.
          Collect unique NFT characters from the Intelligence Universe.
        </p>

        <div className="flex gap-6 justify-center items-center flex-wrap">
          <Link
            to="/nft-collection"
            className="group bg-blue-600 hover:bg-blue-500 px-8 py-4 font-semibold transition-all duration-300 flex items-center gap-3 border border-blue-400/50 hover:border-blue-300"
          >
            <span>VIEW COLLECTION</span>
            <ChevronDown className="w-5 h-5 group-hover:translate-y-1 transition-transform" />
          </Link>
          <button className="group border-2 border-gray-600 hover:border-blue-400 px-8 py-4 font-semibold transition-all duration-300 flex items-center gap-3 hover:bg-blue-500/10">
            <Play className="w-5 h-5" />
            <span>WATCH NOW</span>
          </button>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <ChevronDown className="w-8 h-8 text-blue-400" />
      </div>

      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent pointer-events-none"></div>
    </div>
  );
}
