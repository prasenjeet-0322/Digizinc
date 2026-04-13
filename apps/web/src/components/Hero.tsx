import React from 'react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 sm:pt-24 overflow-hidden bg-[#0a0a0b]">

      {/* ── Layer 1: Deep base gradient ── */}
      <div
        className="absolute inset-0 z-0"
        style={{
          background:
            'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(255,85,69,0.18) 0%, transparent 70%), ' +
            'radial-gradient(ellipse 60% 50% at 80% 80%,  rgba(175,141,17,0.12) 0%, transparent 65%), ' +
            'radial-gradient(ellipse 50% 40% at 10% 90%,  rgba(255,85,69,0.10) 0%, transparent 60%), ' +
            'linear-gradient(180deg, #0d0d0f 0%, #0a0a0b 50%, #0c0c0e 100%)',
        }}
      />

      {/* ── Layer 2: Dot-grid mesh overlay ── */}
      <div
        className="absolute inset-0 z-0 animate-grid-fade-in opacity-0 [animation-fill-mode:forwards]"
        style={{
          backgroundImage:
            'radial-gradient(circle, rgba(255,255,255,0.055) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      {/* ── Layer 3: Animated floating glow orbs ── */}
      {/* Primary red-orange orb — top-left */}
      <div
        className="absolute z-0 animate-float-orb animate-pulse-glow"
        style={{
          top: '8%', left: '5%',
          width: '480px', height: '480px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,85,69,0.22) 0%, transparent 70%)',
          filter: 'blur(60px)',
        }}
      />
      {/* Gold orb — bottom-right */}
      <div
        className="absolute z-0 animate-float-orb-reverse animate-pulse-glow animation-delay-800"
        style={{
          bottom: '5%', right: '4%',
          width: '520px', height: '520px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(175,141,17,0.20) 0%, transparent 70%)',
          filter: 'blur(70px)',
        }}
      />
      {/* Subtle mid orb — center-right */}
      <div
        className="absolute z-0 animate-float-orb animation-delay-1000"
        style={{
          top: '40%', right: '15%',
          width: '300px', height: '300px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,85,69,0.12) 0%, transparent 70%)',
          filter: 'blur(50px)',
          animationDuration: '18s',
        }}
      />

      {/* ── Layer 4: Horizontal accent line ── */}
      <div
        className="absolute z-0 animate-hero-line opacity-0 [animation-fill-mode:forwards] animation-delay-800"
        style={{
          top: '50%', left: '0', right: '0',
          height: '1px',
          background: 'linear-gradient(90deg, transparent 0%, rgba(255,85,69,0.25) 30%, rgba(255,85,69,0.25) 70%, transparent 100%)',
        }}
      />

      {/* ── Layer 5: Vignette / edge fade ── */}
      <div
        className="absolute inset-0 z-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 100% 100% at 50% 50%, transparent 55%, #0a0a0b 100%)',
        }}
      />

      {/* ── Layer 6: Top & bottom gradient fades ── */}
      <div className="absolute inset-x-0 top-0 h-32 z-0 bg-gradient-to-b from-[#0a0a0b] to-transparent" />
      <div className="absolute inset-x-0 bottom-0 h-40 z-0 bg-gradient-to-t from-[#0a0a0b] to-transparent" />

      {/* ── Content ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full border border-[rgba(255,85,69,0.3)] bg-[rgba(255,85,69,0.07)] mb-5 sm:mb-8 animate-fade-in opacity-0 [animation-fill-mode:forwards]">
          <span className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#ff5545] animate-pulse flex-shrink-0" />
          <span className="uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#ff7a6e] font-semibold text-[10px] sm:text-xs whitespace-nowrap">
            The Future of Brand Intelligence
          </span>
        </div>

        <h1 className="text-[clamp(2rem,9vw,5.5rem)] font-headline font-black leading-[1.0] sm:leading-[0.9] tracking-tighter text-white mb-5 sm:mb-8 animate-slide-up opacity-0 [animation-fill-mode:forwards] animation-delay-200">
          WE DON&apos;T JUST <br />
          <span className="text-gradient">MARKET BRANDS.</span> <br />
          WE MAKE THEM <br />
          UNFORGETTABLE.
        </h1>

        {/* Divider line */}
        <div className="flex items-center justify-center gap-3 mb-4 sm:mb-8 animate-slide-up opacity-0 [animation-fill-mode:forwards] animation-delay-400">
          <div className="h-px w-10 sm:w-16 bg-gradient-to-r from-transparent to-[rgba(255,85,69,0.5)]" />
          <div className="w-1 h-1 sm:w-1.5 sm:h-1.5 rounded-full bg-[#ff5545] opacity-70" />
          <div className="h-px w-10 sm:w-16 bg-gradient-to-l from-transparent to-[rgba(255,85,69,0.5)]" />
        </div>

        <p className="text-sm sm:text-base md:text-xl text-[rgba(255,255,255,0.55)] max-w-xs sm:max-w-lg md:max-w-2xl mx-auto mb-7 sm:mb-10 md:mb-14 font-light leading-relaxed animate-slide-up opacity-0 [animation-fill-mode:forwards] animation-delay-400">
          AI-powered creativity meets performance-driven strategy for the world&apos;s most ambitious luxury labels.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4 md:gap-6 animate-slide-up opacity-0 [animation-fill-mode:forwards] animation-delay-600 px-2 sm:px-0">
          <button className="group relative w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-full bg-gradient-primary text-white font-headline font-black uppercase text-[10px] sm:text-xs md:text-sm tracking-widest shadow-[0_0_30px_rgba(255,85,69,0.35)] hover:shadow-[0_0_50px_rgba(255,85,69,0.5)] hover:scale-105 hover:-translate-y-1 active:scale-95 transition-all duration-300">
            Start Your Evolution
          </button>
          <button className="w-full sm:w-auto px-7 py-3.5 sm:px-8 sm:py-4 md:px-10 md:py-5 rounded-full border border-[rgba(255,255,255,0.12)] bg-[rgba(255,255,255,0.04)] text-white font-headline font-black uppercase text-[10px] sm:text-xs md:text-sm tracking-widest hover:border-[rgba(255,85,69,0.4)] hover:bg-[rgba(255,85,69,0.07)] active:scale-95 transition-all duration-300 backdrop-blur-sm">
            View Archive
          </button>
        </div>

        {/* Scroll hint */}
        <div className="mt-10 sm:mt-16 flex flex-col items-center gap-2 animate-fade-in opacity-0 [animation-fill-mode:forwards] animation-delay-1000">
          <span className="text-[rgba(255,255,255,0.25)] text-[10px] sm:text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-7 sm:h-10 bg-gradient-to-b from-[rgba(255,85,69,0.5)] to-transparent animate-pulse" />
        </div>
      </div>
    </section>
  );
};
