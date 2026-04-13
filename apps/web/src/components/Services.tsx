import React, { useState } from 'react';

const services = [
  {
    id: "strategy",
    title: "Brand Strategy & Positioning",
    desc: "Neural-mapping of market gaps and cognitive anchors to ensure your brand assumes sovereign authority in its niche.",
    bullets: [
      "Market Gap Analysis & Opportunity Identification",
      "Cognitive Branding & Neuro-Marketing Strategy",
      "Sovereign Positioning & Value Architecture",
      "Scalable Identity Frameworks"
    ],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: "content",
    title: "Cinematic Content Production",
    desc: "Bespoke high-fidelity visual assets, 3D motion systems, and editorial direction that commands absolute attention.",
    bullets: [
      "High-Fidelity 3D Motion Designs",
      "Cinematic Editorial Content & Visual Systems",
      "Dynamic Brand Artifacts for the Elite",
      "Cross-Platform Visual Dominance"
    ],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18" />
        <path d="M7 2v20M17 2v20M2 12h5M17 12h5M2 7h5M17 7h5M2 17h5M17 17h5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: "growth",
    title: "Algorithmic Growth Ops",
    desc: "Performance marketing powered by proprietary machine-learning models to deploy capital with surgical precision.",
    bullets: [
      "Machine-Learning Growth Models",
      "Surgical Capital Deployment & ROAS Optimization",
      "Algorithmic Funnel Mapping & Conversion Ops",
      "Data-Driven Growth Forecasting"
    ],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M23 6l-9.5 9.5-5-5L1 18" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M17 6h6v6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  },
  {
    id: "infrastructure",
    title: "Digital Infrastructure",
    desc: "Headless e-commerce architecture and immersive web experiences designed for extreme latency-free luxury.",
    bullets: [
      "Headless E-Commerce System Architecture",
      "Immersive, High-Fidelity Web Environments",
      "Latency-Free Luxury Transactional Flow",
      "Custom Digital Artifacts & Tools"
    ],
    icon: (
      <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M4 17L10 11 4 5M12 19h8" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
];

export const Services = () => {
  const [activeId, setActiveId] = useState(services[0].id);
  const activeService = services.find(s => s.id === activeId)!;

  return (
    <section id="services" className="py-16 md:py-32 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="mb-12 md:mb-24">
          <h2 className="text-3xl md:text-7xl font-headline font-black mb-6 leading-[0.85] tracking-tighter uppercase animate-fade-in">
            WE ENGINEER <br/> <span className="text-primary italic">MARKET</span> DOMINANCE.
          </h2>
          <div className="w-16 md:w-24 h-1 bg-primary mb-8"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-24">
          {/* Sidebar Tabs */}
          <div className="lg:col-span-4 space-y-3">
            {services.map((service) => (
              <button
                key={service.id}
                onClick={() => setActiveId(service.id)}
                className={`w-full flex items-center gap-4 md:gap-6 p-4 md:p-6 rounded-xl transition-all duration-500 border border-transparent ${
                  activeId === service.id 
                    ? 'bg-surface-container border-primary/20 shadow-[0_0_40px_rgba(255,85,69,0.1)] scale-[1.02]' 
                    : 'bg-transparent hover:bg-surface-container/50 hover:translate-x-2 grayscale opacity-50 hover:opacity-100 hover:grayscale-0'
                }`}
              >
                <div className={`p-2.5 rounded-lg transition-colors ${activeId === service.id ? 'bg-primary text-on-primary' : 'bg-surface-container-high text-on-surface-variant'}`}>
                  {React.cloneElement(service.icon as React.ReactElement, { className: 'w-5 h-5 md:w-6 md:h-6' })}
                </div>
                <div className="text-left">
                  <h3 className={`text-base md:text-xl font-headline font-black uppercase tracking-tight transition-colors ${activeId === service.id ? 'text-on-surface' : 'text-on-surface-variant'}`}>
                    {service.title}
                  </h3>
                </div>
              </button>
            ))}
          </div>

          {/* Content Pane */}
          <div className="lg:col-span-8 relative min-h-[400px] md:min-h-[500px]">
             <div key={activeId} className="animate-fade-in slide-up">
                <div className="bg-surface-container rounded-2xl md:rounded-3xl p-8 md:p-16 border border-outline-variant/10 relative group overflow-hidden">
                   {/* Background Glow */}
                   <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2"></div>
                   
                   <div className="relative z-10">
                      <div className="text-primary font-bold tracking-[0.2em] uppercase text-[10px] mb-4 md:mb-6">Capabilities / {activeService.id}</div>
                      <h2 className="text-2xl md:text-5xl font-headline font-black mb-6 md:mb-10 leading-tight uppercase">
                        {activeService.title}
                      </h2>
                      <p className="text-base md:text-xl text-on-surface-variant font-light leading-relaxed mb-8 md:mb-12 max-w-xl">
                        {activeService.desc}
                      </p>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4 md:gap-y-6">
                        {activeService.bullets.map((bullet, idx) => (
                           <div key={idx} className="flex items-start gap-3 md:gap-4">
                              <span className="material-symbols-outlined text-[18px] md:text-[20px] text-primary shrink-0 mt-0.5">verified</span>
                              <span className="text-on-surface-variant text-xs md:text-sm font-medium tracking-tight">
                                {bullet}
                              </span>
                           </div>
                        ))}
                      </div>

                      <div className="mt-10 md:mt-16 pt-8 md:pt-12 border-t border-outline-variant/10 flex items-center justify-between">
                         <button className="flex items-center gap-3 text-secondary font-headline font-black uppercase text-[10px] tracking-widest hover:gap-6 transition-all group">
                            Explore Service <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform text-lg">arrow_forward</span>
                         </button>
                         <div className="flex gap-1.5 md:gap-2">
                            {services.map(s => (
                              <div key={s.id} className={`w-1 h-1 md:w-1.5 md:h-1.5 rounded-full transition-all duration-500 ${activeId === s.id ? 'bg-primary w-6 md:w-8' : 'bg-outline-variant/30'}`}></div>
                            ))}
                         </div>
                      </div>
                   </div>
                </div>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
};
