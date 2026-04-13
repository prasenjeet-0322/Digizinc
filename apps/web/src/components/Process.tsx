import React from 'react';

const steps = [
  {
    num: "01",
    title: "Discovery",
    desc: "We dive deep into your brand DNA, market gaps, and audience psychographics to find your unique vector."
  },
  {
    num: "02",
    title: "Production",
    desc: "Our creative war-room develops the assets and strategies required to command attention."
  },
  {
    num: "03",
    title: "Growth",
    desc: "Deployment through surgical algorithmic targeting and high-fiedlity scaling."
  }
];

export const Process = () => {
  return (
    <section className="py-16 md:py-32 bg-background border-t border-outline-variant/10">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl md:text-5xl font-headline font-black mb-12 md:mb-24 uppercase tracking-tighter text-center">
          OUR <span className="text-secondary">PROTOCOL.</span>
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-24 relative">
          {/* Connector Line */}
          <div className="hidden md:block absolute top-[60px] left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
          
          {steps.map((step, idx) => (
            <div key={idx} className="relative z-10 flex flex-col items-center text-center group">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border-2 border-outline-variant/20 bg-background flex items-center justify-center mb-6 md:mb-10 transition-all duration-500 group-hover:border-primary group-hover:scale-110 shadow-2xl">
                 <span className="text-3xl md:text-4xl font-headline font-black text-secondary group-hover:text-primary transition-colors">{step.num}</span>
              </div>
              <h3 className="text-lg md:text-2xl font-headline font-black mb-3 md:mb-4 uppercase tracking-tight">{step.title}</h3>
              <p className="text-sm md:text-base text-on-surface-variant font-light leading-relaxed max-w-xs">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
