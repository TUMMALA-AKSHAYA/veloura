import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const EXPLORER_FLAVORS = [
  {
    id: 'mango-creame',
    name: 'Mango Solstis',
    tagline: 'Juicy Alphonso Core & Coconut Shavings',
    bgGradient: 'from-[#ffb703] to-[#ff924c]',
    circleColor: 'bg-[#fff0f3]',
    accent: '#ffb703'
  },
  {
    id: 'strawberry-burst',
    name: 'Berry Poolside',
    tagline: 'Mashing Fresh Strawberries & Whipped Vanilla Pops',
    bgGradient: 'from-[#ff595e] to-[#ff8fa3]',
    circleColor: 'bg-[#ffeaec]',
    accent: '#ff595e'
  },
  {
    id: 'kiwi-lime-splash',
    name: 'Kiwi Lime Surf',
    tagline: 'Zesty Lime Swirls Mixed with Crispy Kiwi Shards',
    bgGradient: 'from-[#00f5d4] to-[#00bbf9]',
    circleColor: 'bg-[#e0fbfc]',
    accent: '#00f5d4'
  }
];

export default function FlavorExplorer({ setTheme }) {
  const [active, setActive] = useState(0);

  const handleSelection = (idx) => {
    setActive(idx);
    setTheme(EXPLORER_FLAVORS[idx].id);
  };

  return (
    <section className="relative py-32 px-6 bg-[#fffdf9] overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        
        {/* Left Side: Dynamic Text Panels */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <span className="text-xs font-extrabold tracking-widest text-[#ff595e] uppercase">Interactive Laboratory</span>
            <h2 className="text-4xl md:text-6xl font-black text-[#2d1b22] tracking-tight">The Flavor Surf</h2>
          </div>

          <div className="flex flex-col gap-3">
            {EXPLORER_FLAVORS.map((flavor, idx) => (
              <button
                key={flavor.id}
                onClick={() => handleSelection(idx)}
                className={`p-6 rounded-2xl text-left border-2 transition-all duration-300 transform ${active === idx ? 'border-[#2d1b22] bg-[#fff0f3] scale-102 shadow-md' : 'border-black/5 bg-white hover:border-black/20'}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-xl font-bold text-[#2d1b22]">{flavor.name}</h3>
                  <div className={`w-4 h-4 rounded-full bg-gradient-to-tr ${flavor.bgGradient}`} />
                </div>
                <p className="text-xs text-[#7a5c65] mt-1 font-medium">{flavor.tagline}</p>
              </button>
            ))}
          </div>
        </div>

        {/* Right Side: Animated Juicy Splash Pod */}
        <div className="lg:col-span-7 flex justify-center items-center h-[500px] relative w-full">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 1.1, rotate: 5 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="absolute inset-0 flex justify-center items-center"
            >
              {/* Giant Fluid Color Gradient Splash Module */}
              <div className={`w-80 h-80 md:w-[450px] md:h-[450px] rounded-full bg-gradient-to-tr ${EXPLORER_FLAVORS[active].bgGradient} absolute transform blur-[10px] shadow-2xl overflow-hidden flex items-center justify-center`}>
                {/* Embedded Spinning Graphical Accents */}
                <div className="w-full h-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.2)_10%,transparent_70%)] animate-spin duration-[20000ms]" />
              </div>

              {/* Physical Mock Gelato Floating Scoop Design */}
              <div className={`w-44 h-44 md:w-56 md:h-56 rounded-full ${EXPLORER_FLAVORS[active].circleColor} shadow-2xl relative flex items-center justify-center overflow-hidden border-4 border-white`}>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                  className={`w-32 h-32 md:w-40 md:h-40 rounded-full bg-gradient-to-br ${EXPLORER_FLAVORS[active].bgGradient} shadow-inner`}
                  style={{ boxShadow: 'inset -8px -8px 24px rgba(0,0,0,0.2), inset 8px 8px 24px rgba(255,255,255,0.5)' }}
                />
                {/* Absolute Dropping Syrup Layer Graphic */}
                <div className="absolute top-[60%] left-0 w-full h-12 bg-white/30 backdrop-blur-[2px] rounded-b-full transform scale-y-110" />
              </div>

              {/* Decorative Particle Elements */}
              <span className="absolute text-4xl top-12 left-12 animate-bounce duration-[3000ms]">🥭</span>
              <span className="absolute text-4xl bottom-12 right-12 animate-bounce duration-[4500ms]">🍓</span>
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}