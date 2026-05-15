import React from 'react';

const MOMENTS = [
  { id: 1, label: '#VelouraSummer', imgBg: 'bg-[#ffccd5]', size: 'h-64' },
  { id: 2, label: 'Beachside Drips 🏖️', imgBg: 'bg-[#ffb703]', size: 'h-80' },
  { id: 3, label: 'Pure Happiness Energy', imgBg: 'bg-[#00f5d4]', size: 'h-72' },
  { id: 4, label: 'Flavor Aesthetic Pod', imgBg: 'bg-[#ffeaec]', size: 'h-64' }
];

export default function SocialMoments() {
  return (
    <section className="py-28 px-6 bg-[#fff0f3] border-t-2 border-b-2 border-[#2d1b22]/5">
      <div className="max-w-7xl mx-auto space-y-12">
        
        <div className="text-center space-y-2 max-w-lg mx-auto">
          <span className="text-xs font-black uppercase tracking-widest text-[#ff595e]">Instagrammable Spaces</span>
          <h2 className="text-3xl md:text-5xl font-black text-[#2d1b22]">Veloura In The Wild</h2>
          <p className="text-xs md:text-sm font-medium text-[#7a5c65]">Tag your daily sun drip architectures with <span className="underline font-bold text-[#ff595e]">@VelouraSummer</span> to unlock community tier entries.</p>
        </div>

        {/* Masonry / Column Layout Framework Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-4 gap-6 space-y-6">
          {MOMENTS.map((item) => (
            <div
              key={item.id}
              className={`break-inside-avoid w-full ${item.imgBg} rounded-2xl border-2 border-[#2d1b22] p-4 flex flex-col justify-end shadow-md hover:shadow-[4px_4px_0px_rgba(45,27,34,1)] hover:-translate-y-1 transition-all duration-200 cursor-pointer group`}
            >
              <div className={`${item.size} w-full rounded-xl bg-white/40 flex items-center justify-center text-4xl group-hover:scale-98 transition-transform duration-300`}>
                📸
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="text-xs font-extrabold text-[#2d1b22]">{item.label}</span>
                <span className="text-xs">❤️ 1.2k</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}