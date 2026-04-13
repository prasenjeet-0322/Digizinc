import React from 'react';

const packages = [
  {
    title: "Startup Branding",
    desc: "Rapid identity development for high-growth ventures entering the market.",
    icon: "rocket_launch",
    cta: "CONFIGURE"
  },
  {
    title: "Social Domination",
    desc: "AI-optimized creative cycles for Instagram, TikTok, and Twitter X.",
    icon: "share",
    cta: "CONFIGURE"
  },
  {
    title: "Video Mastery",
    desc: "Cinematic motion design and short-form storytelling with AI enhancement.",
    icon: "movie",
    cta: "RESERVE SLOT",
    featured: true,
    badge: "MOST VIRAL"
  },
  {
    title: "Full Creative Suite",
    desc: "Unlimited requests and complete strategic oversight for elite brands.",
    icon: "diamond",
    cta: "CONFIGURE"
  }
];

export const Packages = () => {
  return (
    <section id="packages" className="py-16 md:py-32 px-6 bg-background relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-[500px] bg-primary/5 blur-[120px] rounded-full pointer-events-none opacity-40"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-2xl md:text-6xl font-headline font-black mb-4 md:mb-6 uppercase tracking-[-0.02em] leading-none text-on-surface">
            AI-DRIVEN <span className="text-[#ffb24d]">SOLUTIONS</span>
          </h2>
          <p className="text-on-surface-variant text-[10px] md:text-sm font-bold tracking-[0.2em] uppercase opacity-80">
            STRATEGIC PRECISION AT DIGITAL SPEED.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {packages.map((pkg, idx) => (
            <div 
              key={idx} 
              className={`relative flex flex-col p-8 rounded-[24px] transition-all duration-500 overflow-hidden ${
                pkg.featured 
                  ? 'border-2 border-[#ffb24d] bg-[#111] shadow-[0_0_30px_rgba(255,178,77,0.12)] scale-105 z-10' 
                  : 'bg-surface-container border border-outline-variant/10 hover:border-outline-variant hover:-translate-y-2'
              }`}
            >
              {pkg.badge && (
                <div className="absolute top-0 right-0 py-1.5 px-8 bg-[#ffb24d] text-black font-bold text-[9px] uppercase tracking-widest translate-x-[30%] translate-y-[20%] rotate-45 origin-center">
                  {pkg.badge}
                </div>
              )}

              <div className="mb-6 md:mb-10">
                <span className={`material-symbols-outlined text-2xl md:text-3xl mb-3 md:mb-4 block ${pkg.featured ? 'text-[#ffb24d]' : 'text-primary'}`}>
                  {pkg.icon}
                </span>
                <h3 className="text-lg md:text-xl font-headline font-black uppercase mb-2 md:mb-3 tracking-tight leading-tight">
                  {pkg.title}
                </h3>
                <p className="text-on-surface-variant text-[10px] md:text-xs leading-relaxed font-medium opacity-80">
                  {pkg.desc}
                </p>
              </div>

              <div className="mb-4 md:mb-6 mt-auto">
                {/* Price removed as per user request */}
              </div>

              <button className={`w-full py-3.5 md:py-4 px-6 rounded-full font-headline font-black uppercase text-[10px] tracking-widest transition-all duration-300 ${
                pkg.featured 
                  ? 'bg-gradient-to-r from-[#ff5545] to-[#ffb24d] text-on-primary-container shadow-lg shadow-[#ff5545]/20 hover:scale-[1.03] active:scale-95' 
                  : 'bg-transparent border border-outline-variant/20 text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface hover:border-outline-variant active:scale-95'
              }`}>
                {pkg.cta}
              </button>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
