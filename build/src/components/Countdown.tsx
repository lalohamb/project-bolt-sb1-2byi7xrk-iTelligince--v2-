import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

export default function Countdown() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const targetDate = new Date('2026-06-06T00:00:00').getTime();
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-slate-950 to-black"></div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 mb-6">
            <Clock className="w-8 h-8 text-blue-400" />
            <h2 className="text-5xl md:text-6xl font-bold">
              <span className="bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent">
                LAUNCH COUNTDOWN
              </span>
            </h2>
          </div>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-4">
            The Intelligence Universe is coming
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent mx-auto"></div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="border border-blue-500/30 bg-slate-900/50 backdrop-blur-sm p-8 text-center group hover:border-blue-500/70 transition-all duration-300">
              <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                {timeLeft.days}
              </div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-widest">Days</div>
            </div>

            <div className="border border-blue-500/30 bg-slate-900/50 backdrop-blur-sm p-8 text-center group hover:border-blue-500/70 transition-all duration-300">
              <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                {timeLeft.hours}
              </div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-widest">Hours</div>
            </div>

            <div className="border border-blue-500/30 bg-slate-900/50 backdrop-blur-sm p-8 text-center group hover:border-blue-500/70 transition-all duration-300">
              <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                {timeLeft.minutes}
              </div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-widest">Minutes</div>
            </div>

            <div className="border border-blue-500/30 bg-slate-900/50 backdrop-blur-sm p-8 text-center group hover:border-blue-500/70 transition-all duration-300">
              <div className="text-6xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 to-cyan-500 bg-clip-text text-transparent mb-3 group-hover:scale-110 transition-transform">
                {timeLeft.seconds}
              </div>
              <div className="text-sm md:text-base text-gray-400 uppercase tracking-widest">Seconds</div>
            </div>
          </div>

          <div className="mt-12 text-center">
            <div className="inline-block border-2 border-blue-500/50 bg-blue-500/10 px-6 py-3 backdrop-blur-sm">
              <span className="text-blue-300 font-mono text-lg tracking-wider">06.06.2026</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
