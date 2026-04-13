import React, { useState } from 'react';

export const BrandingStrategies = () => {
  const [activeItem, setActiveItem] = useState<number | null>(0);

  const items = [
    { title: "Cognitive Positioning", desc: "Injecting brand narrative directly into consumer consciousness through deep psychological anchoring and relentless repetition.", num: "01" },
    { title: "Visual DNA Sys", desc: "Algorithmic generation of scalable design tokens. Absolute consistency from mobile viewports to monolithic physical installations.", num: "02" },
    { title: "Lexicon Architecture", desc: "Developing a proprietary dialect. How you speak becomes a moat that competitors physically cannot cross without looking derivative.", num: "03" },
    { title: "Market Override", desc: "A hostile takeover of industry aesthetics. We don't aim to blend into your sector, we aim to instantly make everyone else look obsolete.", num: "04" },
  ];

  return (
    <main className="pt-20 md:pt-32 pb-20 md:pb-32 min-h-screen bg-background text-on-surface">
      <div className="max-w-[1920px] mx-auto px-6 lg:px-24">
        
        {/* Minimalist Top Header */}
        <div className="flex flex-col xl:flex-row justify-between items-start xl:items-end mb-16 md:mb-32 border-b border-outline-variant/20 pb-8 md:pb-12 animate-slide-up opacity-0 [animation-fill-mode:forwards]">
           <h1 className="text-4xl md:text-[clamp(3.5rem,7vw,10rem)] font-headline font-black uppercase tracking-tighter leading-[0.8] mb-4 md:mb-6 xl:mb-0">
             BRAND <br/><span className="text-gradient italic">STRATEGY.</span>
           </h1>
           <div className="xl:text-right w-full xl:w-auto flex flex-col justify-end">
             <span className="material-symbols-outlined text-secondary text-5xl mb-4 hidden xl:block">account_tree</span>
             <p className="text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant max-w-[200px] xl:ml-auto opacity-70">
                Architecting absolute market authority.
             </p>
           </div>
        </div>

        {/* Accordion Interactivity */}
        <div className="flex flex-col gap-0 border-t border-outline-variant/10 mb-40 max-w-7xl mx-auto">
           {items.map((item, idx) => (
             <div 
               key={idx} 
               onClick={() => setActiveItem(activeItem === idx ? null : idx)}
               className="group border-b border-outline-variant/10 cursor-pointer overflow-hidden transition-all animate-slide-up opacity-0 [animation-fill-mode:forwards]"
               style={{ animationDelay: `${idx * 150 + 200}ms` }}
             >
                <div className={`flex justify-between items-center py-6 md:py-10 transition-colors duration-500 ${activeItem === idx ? 'bg-surface-container-lowest px-4 md:px-8' : 'px-0 md:px-4 hover:px-4'}`}>
                   <div className="flex items-center gap-4 md:gap-16">
                     <span className={`text-xs md:text-lg font-black tracking-widest transition-colors ${activeItem === idx ? 'text-primary' : 'text-secondary opacity-50'}`}>{item.num}</span>
                     <h2 className={`text-xl md:text-4xl font-headline font-black uppercase tracking-tighter transition-colors duration-500 ${activeItem === idx ? 'text-white' : 'text-on-surface-variant/60 group-hover:text-white'}`}>
                        {item.title}
                     </h2>
                   </div>
                   <div className={`w-10 h-10 md:w-12 md:h-12 flex items-center justify-center rounded-full border transition-all duration-500 ${activeItem === idx ? 'border-primary bg-primary/10 rotate-45' : 'border-outline-variant/30 group-hover:border-white'}`}>
                     <span className={`material-symbols-outlined text-xl md:text-3xl transition-colors ${activeItem === idx ? 'text-primary' : 'text-on-surface-variant group-hover:text-white'}`}>
                       add
                     </span>
                   </div>
                </div>
                
                <div className={`transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeItem === idx ? 'max-h-[500px] opacity-100 mb-8 md:mb-12 px-4 md:px-8' : 'max-h-0 opacity-0 px-0 md:px-4'}`}>
                   <div className="md:ml-[100px] max-w-4xl pt-2 md:pt-4">
                     <p className="text-base md:text-3xl font-light text-white leading-relaxed opacity-90 italic">
                       {item.desc}
                     </p>
                     <div className="mt-6 md:mt-8 flex gap-4">
                        <button className="text-[10px] uppercase tracking-widest font-black text-primary border-b-2 border-primary pb-1 hover:text-secondary hover:border-secondary transition-all">INITIATE FRAMEWORK</button>
                     </div>
                   </div>
                </div>
             </div>
           ))}
        </div>

        {/* Detailed Execution Pipeline Matrix */}
        <section className="mb-20 md:mb-40 grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-12 pt-16 md:pt-32 border-t border-outline-variant/20">
           <div className="lg:col-span-4">
              <h3 className="text-2xl md:text-4xl font-headline font-black uppercase mb-4 md:mb-6 tracking-tighter">THE EXECUTION <span className="text-secondary block">PIPELINE.</span></h3>
              <p className="text-on-surface-variant font-light leading-relaxed text-sm md:text-lg mb-8 max-w-sm opacity-80">
                 We do not guess. Our strategic pipeline is a highly structured, unyielding process designed to extract fundamental truths about a brand and amplify them infinitely.
              </p>
           </div>
           
           <div className="lg:col-span-8 flex flex-col gap-8 md:gap-12">
              <div className="glass-panel p-8 md:p-10 relative overflow-hidden rounded-xl border border-secondary/20">
                 <div className="absolute top-0 right-0 p-4 md:p-6 text-4xl md:text-6xl font-black text-secondary/10">I</div>
                 <h4 className="text-lg md:text-2xl font-headline font-black uppercase mb-4 text-white">Phase I: Subconscious Audit</h4>
                 <p className="text-on-surface-variant text-sm md:text-lg font-light leading-relaxed opacity-80">
                    Before a single pixel is drawn, our team conducts a thorough neural and cultural audit. We extract historical data, run psychographic profiling on target and lateral demographics, and identify exactly where the "white space" exists perfectly within the market. We find the opening.
                 </p>
              </div>
              <div className="glass-panel p-8 md:p-10 relative overflow-hidden rounded-xl border border-primary/20">
                 <div className="absolute top-0 right-0 p-4 md:p-6 text-4xl md:text-6xl font-black text-primary/10">II</div>
                 <h4 className="text-lg md:text-2xl font-headline font-black uppercase mb-4 text-white">Phase II: Neural Design & Lexicon</h4>
                 <p className="text-on-surface-variant text-sm md:text-lg font-light leading-relaxed opacity-80">
                    Armed with empirical data, we craft the visual and verbal architecture. We generate immense design systems and rule sets dictating voice, typographic scaling, and aesthetic physics. It is mathematically precise creativity.
                 </p>
              </div>
              <div className="glass-panel p-8 md:p-10 relative overflow-hidden rounded-xl bg-surface-container-low border border-white/10">
                 <div className="absolute top-0 right-0 p-4 md:p-6 text-4xl md:text-6xl font-black text-white/5">III</div>
                 <h4 className="text-lg md:text-2xl font-headline font-black uppercase mb-4 text-white">Phase III: Omni-Channel Deployment</h4>
                 <p className="text-on-surface-variant text-sm md:text-lg font-light leading-relaxed opacity-80">
                    The rollout is military in nature. We deploy the finalized DNA simultaneously across physical infrastructure, electronic broadcast networks, and digital feeds, ensuring absolute saturation and consistency from day zero.
                 </p>
              </div>
           </div>
        </section>
        
        {/* Deep Dive Spotlight */}
         <section className="bg-surface-container-lowest rounded-2xl md:rounded-[40px] p-6 md:p-20 relative overflow-hidden flex flex-col items-center border border-outline-variant/10 mb-20 md:mb-0">
            <div className="absolute inset-0 z-0">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBUvOd5se2OKLNisv31KYjF4KGvnWd_QkueG1HyiVr4jbHWGXxsQV0x5BvEN6LNNg6kS-UzWkEPixxwWw-NyK-Il6uCG462IFtardIDxVmJbQPW4UcnG8rqYnwhWSCl7L_SuwhzBLvBKhV_H2cq05JAHPIcJSHTNGQARkbhFujBPF7RXYpJW_BUEoJb2jlxszVv5fD4Kfoy_RyNzW0txqfd57XbNhXU9ow3QjLCPRiwrS8BjXW4a0l8iJyXGAVx2vVN5dpWOtcg5VM" className="w-full h-full object-cover opacity-10 mix-blend-screen" />
            </div>
            <div className="relative z-10 text-center max-w-4xl mx-auto">
               <span className="text-secondary font-bold tracking-widest uppercase text-[10px] md:text-sm mb-4 block">Micro Deep-Dive</span>
               <h2 className="text-2xl md:text-6xl font-headline font-black uppercase tracking-tighter mb-6 md:mb-10">THE AETHER SHIFT</h2>
               <p className="text-base md:text-2xl font-light text-on-surface-variant leading-relaxed mb-10 md:mb-12 opacity-90">
                  When Aether Corp approached us, they were bleeding market share to legacy competitors. Through Phase I auditing, we discovered their consumer base equated their complex tech jargon with instability. <br/><br className="hidden md:block"/>
                  We burned their 300-page brand book. We redefined their entire lexicon to consist of singular, sharp, brutalist commands. We restricted their color palette to Vantablack and pure OLED white. Within 6 months, their perceived enterprise value shifted by a multiplier of 4.1x.
               </p>
               <button className="px-8 py-3.5 md:px-10 md:py-5 bg-white text-black font-headline font-black uppercase text-[10px] md:text-sm tracking-widest hover:scale-105 transition-transform inline-block">Review Full Analysis</button>
            </div>
         </section>

      </div>
    </main>
  );
};
