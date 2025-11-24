import { Target, Shield, Zap } from 'lucide-react';

export default function MissionSection() {
  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-blue-950/20 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-block mb-6">
            <div className="border border-cyan-500/30 bg-cyan-500/10 px-6 py-2 backdrop-blur-sm">
              <span className="text-cyan-300 text-sm font-mono tracking-widest">WHERE PROGRESS BEGINS</span>
            </div>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Revelation Corp
            </span>
          </h2>
        </div>

        <div className="max-w-4xl mx-auto mb-16">
          <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 border border-blue-900/30 p-10 backdrop-blur-sm">
            <p className="text-xl text-gray-300 leading-relaxed mb-6">
              At Revelation Corp, our mission is to advance the frontier of human potential through
              technologies that bring clarity, stability, and connection to an increasingly complex world.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed mb-6">
              We believe progress begins with understanding — of ourselves, of our society, and of the
              systems that sustain us. Through groundbreaking innovations in neural architecture, cognitive
              alignment, and global data harmonization, we empower individuals and institutions to thrive
              with confidence and purpose.
            </p>
            <p className="text-lg text-gray-400 leading-relaxed">
              Guided by a commitment to safety, precision, and transparent excellence, we build solutions
              that adapt to each person's needs while supporting the greater harmony of the Twelve City-States.
              Our work ensures that every citizen has the tools to live an informed, productive, and fulfilling life.
            </p>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="w-20 h-20 mx-auto mb-4 bg-blue-500/10 border border-blue-500/30 flex items-center justify-center group-hover:bg-blue-500/20 transition-colors">
              <Target className="w-10 h-10 text-blue-400" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-blue-300">Clarity</h3>
            <p className="text-gray-400">Understanding through precision</p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 mx-auto mb-4 bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
              <Shield className="w-10 h-10 text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-cyan-300">Stability</h3>
            <p className="text-gray-400">Security in the framework</p>
          </div>

          <div className="text-center group">
            <div className="w-20 h-20 mx-auto mb-4 bg-violet-500/10 border border-violet-500/30 flex items-center justify-center group-hover:bg-violet-500/20 transition-colors">
              <Zap className="w-10 h-10 text-violet-400" />
            </div>
            <h3 className="text-xl font-bold mb-2 text-violet-300">Connection</h3>
            <p className="text-gray-400">Unity through technology</p>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-2xl font-semibold text-blue-300 italic">
            We don't just shape the future — we provide the foundation upon which it is built.
          </p>
        </div>
      </div>
    </section>
  );
}
