import { useState, useEffect } from 'react';
import Hero from '../components/Hero';
import WorldSection from '../components/WorldSection';
import MissionSection from '../components/MissionSection';
import QuoteSection from '../components/QuoteSection';
import Countdown from '../components/Countdown';
import Footer from '../components/Footer';

export default function Home() {
  const [scrollY, setScrollY] = useState(0);
  const [currentBgIndex, setCurrentBgIndex] = useState(0);

  const backgrounds = [
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=1920,fit=crop/6iW1n07qfRyFLXOC/exclusion-zone-8xtd8GOFS7ocWEOS.png',
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=530,fit=crop,trim=0;24.061381074168796;0;22.342710997442456/6iW1n07qfRyFLXOC/close-up-QpH2loXMMTgHN0wI.png',
    'https://assets.zyrosite.com/cdn-cgi/image/format=auto,w=768,h=1255,fit=crop/6iW1n07qfRyFLXOC/rev-corp-headquaters-ntFGVcwZUTbPWFHL.png',
  ];

  useEffect(() => {
    // Preload all background images
    backgrounds.forEach((src) => {
      const img = new Image();
      img.src = src;
    });
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
      const scrollPercentage = window.scrollY / (document.documentElement.scrollHeight - window.innerHeight);

      let newIndex = 0;
      if (scrollPercentage >= 0.5) {
        newIndex = 2;
      } else if (scrollPercentage >= 0.2) {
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
            opacity: currentBgIndex === index ? 1 : 0,
            zIndex: 0,
          }}
        />
      ))}
      <div className="fixed inset-0 bg-gradient-to-b from-transparent via-transparent to-black/20 z-[1]" />
      <div className="relative z-10">
        <Hero />
        <WorldSection />
        <MissionSection />
        <QuoteSection />
        <Countdown />
        <Footer />
      </div>
    </div>
  );
}
