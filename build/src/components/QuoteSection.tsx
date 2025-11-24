import { AlertTriangle, BookOpen } from 'lucide-react';

export default function QuoteSection() {
  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-red-950/10 to-black"></div>

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="border-2 border-red-900/50 bg-gradient-to-br from-red-950/30 to-slate-950/50 p-12 backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(239, 68, 68, 0.5) 1px, transparent 0)',
                backgroundSize: '30px 30px',
              }}
            ></div>
          </div>

          <div className="relative z-10">
            <div className="flex items-center gap-4 mb-8">
              <AlertTriangle className="w-12 h-12 text-red-400" />
              <h2 className="text-4xl md:text-5xl font-bold text-red-300">
                Something is Profoundly Wrong
              </h2>
            </div>

            <p className="text-xl text-gray-300 mb-8 leading-relaxed">
              Investigate The Intelligence World Archives to find out.
            </p>

            <div className="border-l-4 border-red-500 pl-8 mb-8">
              <blockquote className="text-3xl md:text-4xl font-bold text-gray-200 italic mb-4 leading-tight">
                "Do not ask for answers to questions you cannot understand."
              </blockquote>
              <cite className="text-lg text-red-400 not-italic">— Varek Shen-Ra</cite>
            </div>

            <div className="flex gap-4 flex-wrap">
              <button className="bg-red-600 hover:bg-red-500 px-8 py-3 font-semibold transition-all duration-300 flex items-center gap-3">
                <BookOpen className="w-5 h-5" />
                <span>READ THE ARCHIVES</span>
              </button>
              <button className="border-2 border-red-500 hover:bg-red-500/20 px-8 py-3 font-semibold transition-all duration-300">
                LEARN MORE
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
