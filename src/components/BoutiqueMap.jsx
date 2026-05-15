import React from 'react';

export default function BoutiqueMap() {
  return (
    <section className="py-32 px-6 bg-[#fffdf9]">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-1">
            <span className="text-xs font-black uppercase tracking-widest text-[#00bbf9]">Summer Cafés</span>
            <h2 className="text-3xl md:text-5xl font-black text-[#2d1b22]">Our Beach Ateliers</h2>
            <p className="text-sm font-medium text-[#7a5c65] leading-relaxed">Bright, glass-walled, neon-accented dessert hubs constructed next to the coolest coastlines worldwide.</p>
          </div>

          <div className="space-y-3">
            {['Venice Beach, LA', 'Waikiki, Honolulu', 'Ibiza Port, Spain'].map((loc) => (
              <div key={loc} className="p-4 bg-white border-2 border-[#2d1b22]/10 rounded-xl flex justify-between items-center hover:border-[#2d1b22] transition-colors cursor-pointer">
                <span className="text-base font-bold text-[#2d1b22]">{loc}</span>
                <span className="text-xs font-extrabold text-[#ff595e]">View Menu 🏖️</span>
              </div>
            ))}
          </div>
        </div>

        {/* Visual Map / Interior Mock Canvas Card */}
        <div className="lg:col-span-7 w-full h-[400px] rounded-3xl border-2 border-[#2d1b22] bg-[#ffccd5] relative overflow-hidden shadow-[8px_8px_0px_rgba(45,27,34,1)] flex items-center justify-center group">
          {/* Sunny Retro Grid lines pattern backdrop */}
          <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(45,27,34,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(45,27,34,0.05)_1px,transparent_1px)] bg-[size:24px_24px]" />
          
          <div className="bg-white border-2 border-[#2d1b22] p-6 rounded-2xl text-center max-w-xs shadow-md relative z-10 group-hover:scale-105 transition-transform duration-300">
            <span className="text-3xl block mb-2 animate-spin duration-[6000ms]">☀️</span>
            <h4 className="text-lg font-black text-[#2d1b22]">Interactive Radar System</h4>
            <p className="text-xs font-medium text-[#7a5c65] mt-1 mb-4">Allow location permissions to display active summer popups nearby.</p>
            <button className="px-5 py-2.5 rounded-xl bg-[#2d1b22] hover:bg-[#00f5d4] text-white hover:text-[#2d1b22] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer">
              Launch Live Radar Map
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}