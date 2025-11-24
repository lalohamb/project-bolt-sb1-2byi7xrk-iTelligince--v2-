import { Database, Network, Brain } from 'lucide-react';

export default function WorldSection() {
  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-black">
        <img
          src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1255,fit=crop/6iW1n07qfRyFLXOC/rev-corp-headquaters-ntFGVcwZUTbPWFHL.png"
          alt="Revelation Corp Headquarters"
          loading="lazy"
          decoding="async"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950/90 to-black"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            iNTELLIGENCE WORLD
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto"></div>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-slate-900/80 border border-blue-500/30 p-6 backdrop-blur-md max-w-md">
            <img
              src="https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=375,h=497,fit=crop/6iW1n07qfRyFLXOC/revelation-corp-logo-p6A3Au4fXlfPYMwF.png"
              alt="Revelation Corp"
              loading="lazy"
              decoding="async"
              className="w-full h-auto"
            />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="group border border-blue-900/30 bg-slate-900/50 p-8 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
            <Database className="w-12 h-12 text-blue-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-blue-300">The Algorithm</h3>
            <p className="text-gray-400 leading-relaxed">
              A self-correcting AI governing human civilization through economic, environmental, and behavioral systems.
            </p>
          </div>

          <div className="group border border-blue-900/30 bg-slate-900/50 p-8 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
            <Network className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-cyan-300">NeuraSync</h3>
            <p className="text-gray-400 leading-relaxed">
              An integrated neural interface binding citizens into the Algorithmic framework, connecting minds globally.
            </p>
          </div>

          <div className="group border border-blue-900/30 bg-slate-900/50 p-8 backdrop-blur-sm hover:border-blue-500/50 transition-all duration-300">
            <Brain className="w-12 h-12 text-cyan-400 mb-4 group-hover:scale-110 transition-transform" />
            <h3 className="text-2xl font-bold mb-3 text-cyan-300">Aeloria</h3>
            <p className="text-gray-400 leading-relaxed">
              Ancient Martian ruins containing Aetherion technology that reactivated dormant patterns in human DNA.
            </p>
          </div>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="border-l-4 border-blue-500 bg-slate-900/50 p-8 backdrop-blur-sm">
            <p className="text-lg text-gray-300 leading-relaxed mb-6">
              Human civilization in 2092 is governed by the World Council through the Algorithm,
              a self-correcting artificial intelligence designed to regulate economic, environmental,
              and behavioral systems. The network operates through NeuraSync, an integrated neural
              interface binding all registered citizens into the Algorithmic framework.
            </p>
            <p className="text-lg text-gray-300 leading-relaxed">
              Unbeknownst to its architects, the Algorithm's underlying code was derived from alien
              data recovered from Aeloria, an ancient Martian ruin containing remnants of Aetherion
              origin. This integration reactivated dormant patterns embedded within the human genome,
              triggering resonance anomalies across the population and initiating the gradual
              reawakening of ancient consciousnesses.
            </p>
          </div>
        </div>

        <div className="text-center mt-12">
          <button className="border-2 border-blue-500 hover:bg-blue-500/20 px-8 py-3 font-semibold transition-all duration-300">
            READ MORE
          </button>
        </div>
      </div>
    </section>
  );
}
