import React from 'react';
import { motion } from 'framer-motion';

const PRODUCTS = [
  { id: 1, title: 'Hyper Tropical Sundae', desc: 'Mango blocks drenched inside rich lime zest cream layers.', emoji: '🍨', color: 'bg-[#ffb703]' },
  { id: 2, title: 'Neon Berry Swirl Pod', desc: 'Squeezed strawberry juice pops mixed with condensed ice cores.', emoji: '🍦', color: 'bg-[#ff595e]' },
  { id: 3, title: 'Oceanic Kiwi Bar', desc: 'Frozen kiwi blocks crystallized inside crushed mint syrups.', emoji: '🍭', color: 'bg-[#00f5d4]' }
];

export default function SummerCollection() {
  return (
    <section className="py-32 bg-[#fffdf9] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 space-y-12">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-widest text-[#ff924c]">Signature Drops</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#2d1b22] tracking-tight">The Summer Menu Line</h2>
          </div>
          <span className="text-sm font-semibold text-[#7a5c65] bg-[#fff0f3] px-4 py-2 rounded-full">Swipe or Scroll to Reveal 💫</span>
        </div>

        {/* Carousel Scroll Track */}
        <div className="flex gap-8 overflow-x-auto pb-8 pt-4 no-scrollbar snap-x cursor-grab" style={{ scrollbarWidth: 'none' }}>
          {PRODUCTS.map((prod) => (
            <motion.div
              key={prod.id}
              whileHover={{ y: -8 }}
              className="w-[290px] md:w-[360px] rounded-3xl border-2 border-[#2d1b22] bg-white p-6 shrink-0 snap-start shadow-[6px_6px_0px_rgba(45,27,34,1)] flex flex-col justify-between h-[450px]"
            >
              <div className={`w-full h-48 rounded-2xl ${prod.color} border-2 border-[#2d1b22] flex items-center justify-center text-7xl shadow-inner relative overflow-hidden group`}>
                <span className="group-hover:scale-120 group-hover:rotate-12 transition-transform duration-300 relative z-10">{prod.emoji}</span>
                <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 mix-blend-overlay transition-opacity duration-300" />
              </div>

              <div className="space-y-2 mt-4">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-extrabold uppercase tracking-wider bg-[#fff0f3] px-2 py-0.5 rounded text-[#ff595e]">Limited Release</span>
                  <span className="text-sm font-black text-[#2d1b22]">$8.50</span>
                </div>
                <h3 className="text-xl font-black text-[#2d1b22]">{prod.title}</h3>
                <p className="text-xs text-[#7a5c65] font-medium leading-relaxed">{prod.desc}</p>
              </div>

              <button className="w-full py-3 rounded-xl bg-[#2d1b22] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#ff595e] transition-colors duration-200 mt-4 cursor-pointer">
                Add To Order 🛍️
              </button>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}