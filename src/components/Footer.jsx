import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-[#2d1b22] text-[#fffdf9] pt-24 pb-12 px-6 relative overflow-hidden border-t-4 border-[#ffb703]">
      
      {/* Absolute Dynamic Background Accent */}
      <div className="absolute bottom-0 right-[-10%] w-[50vw] h-[50vw] bg-[#ff595e] rounded-full opacity-20 filter blur-[100px]" />

      <div className="max-w-7xl mx-auto flex flex-col items-center justify-center text-center space-y-6 pb-20 border-b border-white/10 relative z-10">
        <h2 className="text-5xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[#ffb703] via-[#ff595e] to-[#ffccd5] select-none">
          Taste Your Summer
        </h2>
        <p className="text-xs md:text-sm font-bold tracking-[0.4em] uppercase text-[#00f5d4]">Veloura Dessert Systems © 2026</p>
      </div>

      <div className="max-w-7xl mx-auto pt-10 flex flex-col md:flex-row justify-between items-center gap-6 text-white/40 text-xs font-semibold tracking-wider relative z-10">
        <div className="flex gap-6">
          <a href="#" className="hover:text-[#00f5d4] transition-colors">Summer Manifesto</a>
          <a href="#" className="hover:text-[#00f5d4] transition-colors">The Syrup Lab</a>
          <a href="#" className="hover:text-[#00f5d4] transition-colors">Franchise Core</a>
        </div>
        <div className="font-mono text-[10px]">
          ALL RECIPES THERMALLY CALIBRATED AND PACKED WITH SUNSHINE.
        </div>
      </div>
    </footer>
  );
}