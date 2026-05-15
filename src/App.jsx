import React, { useEffect, useState } from 'react';
import Lenis from '@studio-freight/lenis';
import Hero from './components/Hero';
import FlavorExplorer from './components/FlavorExplorer';
import AiVibeAssistant from './components/AiVibeAssistant';
import SummerCollection from './components/SummerCollection';
import SocialMoments from './components/SocialMoments';
import BoutiqueMap from './components/BoutiqueMap';
import Footer from './components/Footer';

export default function App() {
  const [currentTheme, setCurrentTheme] = useState('sunset'); // sunset, mango, strawberry

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      direction: 'vertical',
      smooth: true,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-[#fffdf9] text-[#2d1b22] font-sans antialiased selection:bg-[#ffb3c6] selection:text-[#fffdf9] overflow-x-hidden">
      {/* Dynamic Summer Ambient Lighting Background */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[-10%] right-[-10%] w-[70vw] h-[70vw] rounded-full bg-gradient-to-br from-[#ffb703]/20 to-transparent blur-[120px] animate-pulse duration-[6000ms]" />
        <div className="absolute bottom-[15%] left-[-10%] w-[80vw] h-[80vw] rounded-full bg-gradient-to-tr from-[#ff85a1]/20 via-[#f15bb5]/10 to-transparent blur-[150px]" />
      </div>

      <main className="relative z-10">
        <Hero />
        <FlavorExplorer setTheme={setCurrentTheme} />
        <AiVibeAssistant />
        <SummerCollection />
        <SocialMoments />
        <BoutiqueMap />
        <Footer />
      </main>
    </div>
  );
}