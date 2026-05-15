import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const VIBES = [
  { mood: '🏖️ Beach Sunset Party', treat: 'Mango Solstis + Kiwi Syrup Floats' },
  { mood: '🎬 Late Night Chill', treat: 'Double Whipped Berry Poolside Sundae' },
  { mood: '⚡ Hyper Study Break', treat: 'Zesty Lime Popsicle dipped in Coconut Crisps' }
];

export default function AiVibeAssistant() {
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(false);

  const triggerMatch = (recipe) => {
    setLoading(true);
    setTimeout(() => {
      setSelected(recipe);
      setLoading(false);
    }, 1000);
  };

  return (
    <section className="relative py-28 px-6 bg-[#fff0f3] overflow-hidden border-t-2 border-b-2 border-[#2d1b22]/5">
      <div className="max-w-4xl mx-auto text-center space-y-10 relative z-10">
        
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 bg-[#ff595e]/10 border border-[#ff595e]/30 px-4 py-1.5 rounded-full text-xs font-bold text-[#ff595e]">
            <span className="w-2 h-2 rounded-full bg-[#00f5d4] animate-ping" />
            Veloura Vibe Concierge
          </div>
          <h2 className="text-3xl md:text-5xl font-black text-[#2d1b22]">What’s Your Vibe Matrix Today?</h2>
          <p className="text-[#7a5c65] text-sm md:text-base max-w-md mx-auto font-medium">Tell the assistant your current environment, and we will formulate your ultimate summer pairing instantly.</p>
        </div>

        {/* Cuteness AI Orb console UI */}
        <div className="flex justify-center">
          <div className="relative w-40 h-40 flex items-center justify-center">
            <motion.div
              animate={{
                scale: loading ? [1, 1.15, 0.95, 1] : [1, 1.05, 1],
                borderRadius: ["35% 65% 60% 40% / 50% 40% 60% 50%", "50% 50% 40% 60% / 40% 60% 50% 40%", "35% 65% 60% 40% / 50% 40% 60% 50%"]
              }}
              transition={{ repeat: Infinity, duration: loading ? 1.5 : 4, ease: "easeInOut" }}
              className="w-full h-full bg-gradient-to-tr from-[#ff595e] via-[#ffb703] to-[#00f5d4] opacity-90 shadow-xl filter blur-[1px]"
            />
            <span className="absolute text-xs font-extrabold tracking-widest text-white drop-shadow-md select-none">
              {loading ? "MIXING..." : "READY 🧊"}
            </span>
          </div>
        </div>

        {/* Input Interface Elements */}
        <div className="flex flex-wrap justify-center gap-3">
          {VIBES.map((vibe) => (
            <button
              key={vibe.mood}
              onClick={() => triggerMatch(vibe.treat)}
              className="px-6 py-3 rounded-xl border-2 border-[#2d1b22]/5 bg-white text-xs md:text-sm font-bold text-[#2d1b22] hover:border-[#ff595e] hover:bg-[#fffdf9] transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0 shadow-sm cursor-pointer"
            >
              {vibe.mood}
            </button>
          ))}
        </div>

        {/* Dynamic Chat Text Output Box */}
        <div className="h-24 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {selected && !loading && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 10 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: -10 }}
                className="bg-white border-2 border-[#2d1b22] p-5 rounded-2xl max-w-md shadow-[4px_4px_0px_rgba(45,27,34,1)] relative"
              >
                <div className="absolute top-[-10px] left-1/2 -translate-x-1/2 bg-[#00f5d4] border border-[#2d1b22] px-2.5 py-0.5 rounded text-[9px] font-black uppercase tracking-wider">Your Recipe Target</div>
                <p className="text-[#2d1b22] text-sm md:text-base font-extrabold tracking-wide mt-1">{selected}</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}