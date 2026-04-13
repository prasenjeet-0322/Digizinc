import React from 'react';

export const CTA = () => {
  return (
    <section className="py-12 md:py-20 px-6">
      <div className="max-w-7xl mx-auto rounded-2xl md:rounded-[32px] overflow-hidden relative group">
        <div className="absolute inset-0 bg-gradient-primary"></div>
        <div className="absolute inset-0 bg-background/20 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-opacity"></div>
        <div className="relative z-10 p-8 md:p-16 text-center">
          <h2 className="text-2xl md:text-6xl font-headline font-black mb-6 md:mb-10 leading-tight text-on-primary-container uppercase tracking-tighter">
            READY TO BUILD A BRAND <br/>
            THAT STANDS OUT?
          </h2>
          <div className="flex flex-col md:flex-row gap-4 md:gap-6 justify-center mt-8">
            <button className="bg-on-primary-container text-primary-container px-8 py-3.5 md:px-10 md:py-5 rounded-full font-headline font-black uppercase text-[10px] md:text-xs tracking-widest hover:scale-105 transition-transform shadow-2xl">
              Start Your Project
            </button>
            <button className="border-2 border-on-primary-container text-on-primary-container px-8 py-3.5 md:px-10 md:py-5 rounded-full font-headline font-black uppercase text-[10px] md:text-xs tracking-widest hover:bg-on-primary-container/10 transition-all">
              Book a Call
            </button>
          </div>
        </div>
        
        {/* Aesthetic Decoration */}
        <div className="absolute top-0 left-0 w-32 h-32 bg-white/10 blur-3xl rounded-full -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-secondary/20 blur-3xl rounded-full translate-x-1/2 translate-y-1/2"></div>
      </div>
    </section>
  );
};
