import React from 'react';

export const About = () => {
  const steps = [
    {
      stepLabel: "Step 1:",
      title: "Brand Discovery",
      bullets: [
        "Understand goals",
        "Analyze competition",
        "Identify brand gaps"
      ]
    },
    {
      stepLabel: "Step 2:",
      title: "Strategy & Planning",
      bullets: [
        "Define Messaging",
        "Choose media mix",
        "Set success metrics"
      ]
    },
    {
      stepLabel: "Step 3:",
      title: "Onboarding",
      bullets: [
        "Finalize asset delivery",
        "Kickoff execution phases",
        "Establish reporting loops"
      ]
    }
  ];

  return (
    <main className="pt-20 md:pt-32 pb-20 md:pb-32 min-h-screen bg-background text-on-surface overflow-hidden relative">
      {/* Massive watermark text */}
      <div className="absolute top-[12%] md:top-[10%] left-0 w-full opacity-[0.02] text-[15vw] md:text-[18vw] font-headline font-black leading-none uppercase pointer-events-none whitespace-nowrap overflow-hidden select-none">
         ORIGIN STORY
      </div>

      <div className="max-w-[1920px] mx-auto px-6 relative z-10 lg:pl-32 lg:pr-16 pt-8 md:pt-20">
         {/* Our Story / Founder Section */}
         <section className="mb-20 md:mb-40 animate-slide-up opacity-0 [animation-fill-mode:forwards]">
            <div className="text-center mb-16 md:mb-24">
               <h2 className="text-4xl md:text-7xl font-headline font-black uppercase tracking-tighter mb-4">
                  <span className="text-gradient">Our Story</span>
               </h2>
               <p className="text-on-surface-variant/60 font-light text-sm md:text-xl">Discover the passion and vision behind DigiZinc.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-20 items-center max-w-6xl mx-auto">
               <div className="relative group px-4 md:px-0">
                  <div className="absolute -inset-4 bg-gradient-to-r from-pink-500/20 to-purple-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                  <div className="relative rounded-2xl md:rounded-[2rem] overflow-hidden border border-outline-variant/20 bg-surface-container-low aspect-[4/5] md:aspect-square">
                     <img 
                        src="/logos/founder-image.jpg" 
                        alt="Bhargava Raj - Founder & CEO" 
                        className="w-full h-full object-cover transition-all duration-1000 scale-105 group-hover:scale-100"
                     />
                  </div>
               </div>

               <div className="flex flex-col justify-center px-4 md:px-0">
                  <h3 className="text-2xl md:text-4xl font-headline font-black text-white mb-6 md:mb-8 uppercase tracking-tight leading-tight">
                     A Message from <br className="hidden md:block" /> Our Founder
                  </h3>
                  <div className="relative">
                     <p className="text-on-surface-variant font-light text-base md:text-xl leading-relaxed mb-8 relative z-10 italic">
                        "At DigiZinc, we believe in the power of creativity amplified by intelligence. Our journey began with a vision to transform how brands connect with their audience in the digital age. We saw the immense potential of AI not just as a tool, but as a partner in crafting compelling narratives and delivering measurable impact."
                     </p>
                  </div>
                  <div className="border-l-4 border-primary pl-6 py-2">
                     <p className="text-white font-headline font-black text-lg md:text-2xl uppercase tracking-tighter">
                        — Bhargava Raj
                     </p>
                     <p className="text-secondary font-mono text-[10px] md:text-xs font-bold tracking-[0.2em] uppercase mt-1 opacity-70">
                        Founder & CEO
                     </p>
                  </div>
               </div>
            </div>
         </section>
         
         {/* Top Hero Editorial */}
         <div className="w-full lg:w-2/3 animate-slide-up opacity-0 [animation-fill-mode:forwards] animation-delay-200">
            <span className="text-secondary font-bold tracking-[0.3em] uppercase text-[10px] md:text-xs mb-6 md:mb-8 block ml-1 md:ml-2">EST. 2024 • THE VOID</span>
            <h1 className="text-4xl md:text-[clamp(3.5rem,8vw,8rem)] font-headline font-black uppercase leading-[0.85] tracking-tighter mb-8 md:mb-12">
               WE ARE <br/> <span className="text-gradient hover:blur-sm transition-all duration-500">INEVITABLE.</span>
            </h1>
         </div>
         
         {/* Initial Text Details */}
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mt-16 md:mt-40 items-end mb-16 md:mb-32">
            <div className="w-full lg:w-5/12 order-2 lg:order-1 animate-slide-up opacity-0 [animation-fill-mode:forwards] animation-delay-400">
               <div className="mb-10 md:mb-16">
                 <h3 className="text-lg md:text-xl font-headline font-bold uppercase tracking-widest text-primary mb-4 md:mb-6">The Manifesto</h3>
                 <p className="text-lg md:text-2xl font-light leading-relaxed text-on-surface-variant mb-6 md:mb-8">
                    DIGIZINC represents the final evolution of creative agencies. Built deliberately without boundaries, we do not adhere to traditional market cycles. We script them.
                 </p>
                 <p className="text-sm md:text-lg font-light leading-relaxed text-on-surface-variant/60 border-l border-primary/30 pl-4 md:pl-6 italic">
                    Militarized aesthetics combined with hyper-advanced algorithmic modeling. Our entire ethos is structured around absolute market domination for the exclusive partners we verify. We refuse mediocrity.
                 </p>
               </div>
               
               <div className="flex gap-8 md:gap-12">
                 <div>
                    <span className="block text-2xl md:text-4xl font-headline font-black text-secondary mb-1 md:mb-2">01</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">Uncompromising</span>
                 </div>
                 <div>
                    <span className="block text-2xl md:text-4xl font-headline font-black text-secondary mb-1 md:mb-2">02</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">Lethal Design</span>
                 </div>
                 <div>
                    <span className="block text-2xl md:text-4xl font-headline font-black text-secondary mb-1 md:mb-2">03</span>
                    <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-on-surface-variant">Algorithmic</span>
                 </div>
               </div>
            </div>
            
            <div className="w-full lg:w-7/12 order-1 lg:order-2 animate-zoom-in opacity-0 [animation-fill-mode:forwards] animation-delay-600">
               <div className="relative group overflow-hidden">
                  <img 
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBXkO1Z5w6DTRARR92OP724GwJgR5zh6YfaioIS2QJxE-Qy8t5UAUmsvSWuNT7bgMbBpof0HPMBDUbEE9b5lPIZg1uBjk75-SclPFdm6TsNKGl-sqxeRPzR4cHe4Mg2-r1pmzQqO8LVb7-l9jPzzo_XgSVSdneR1awKIu8po-VJZjHus-9EzeXpbFJmSGrEwvsyrAK9mnr50PmbJOy45UdsI3hG0v03l0UUivqeQersc-iJ6ekBmQc4-V-irq-v49spsuUdw9qET9g"
                    alt="Editorial Aesthetic"
                    className="w-full h-[500px] md:h-[700px] object-cover grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-1000 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 border border-outline-variant/10 m-8 pointer-events-none transition-all duration-500 group-hover:m-4 group-hover:border-primary/30"></div>
                  
                  {/* Decorative badge */}
                  <div className="absolute bottom-0 right-0 bg-background p-6 transform translate-x-4 translate-y-4">
                     <div className="w-24 h-24 border border-secondary flex justify-center items-center rounded-full animate-spin [animation-duration:10s]">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-primary text-center">Beyond <br/> Logic</span>
                     </div>
                  </div>
               </div>
            </div>
         </div>
         
         {/* Vertical Timeline Design (Steps Specification) */}
         <section className="mt-20 md:mt-40 mb-20 md:mb-32 relative">
            <div className="text-center mb-12 md:mb-24">
               <p className="text-[10px] md:text-sm font-bold tracking-[0.2em] text-white/60 mb-3 md:mb-4 uppercase">Protocol / Workflow</p>
               <h2 className="text-2xl md:text-7xl font-headline font-black tracking-tighter text-white uppercase leading-tight">Leading Brands to <br className="hidden md:block"/> Break the Bubble.</h2>
            </div>
            
            <div className="relative max-w-4xl mx-auto">
               {/* Vertical Line */}
               <div className="absolute left-1/2 top-4 bottom-4 w-px bg-gradient-to-b from-[#ff3333] via-purple-500 to-white/10 -translate-x-1/2"></div>
               
               <div className="flex flex-col gap-24">
                  {steps.map((step, idx) => (
                    <div key={idx} className="relative flex items-center justify-center w-full group">
                       
                       {/* Left side text */}
                       <div className="w-1/2 pr-6 md:pr-12 text-right">
                          <h3 className="text-lg md:text-4xl font-headline font-black text-white transition-all transform group-hover:-translate-x-2">
                            {step.stepLabel}
                          </h3>
                       </div>
 
                       {/* Center Node */}
                       <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10">
                          <div className="w-4 h-4 md:w-8 md:h-8 rounded-full border-2 md:border-4 border-[#ff3333]/30 bg-background flex items-center justify-center shadow-[0_0_15px_rgba(255,51,51,0.2)]">
                             <div className="w-1.5 h-1.5 md:w-2.5 md:h-2.5 rounded-full bg-[#ff3333]"></div>
                          </div>
                       </div>
 
                       {/* Right side content */}
                       <div className="w-1/2 pl-6 md:pl-12 text-left">
                          <h3 className="text-lg md:text-4xl font-headline font-black text-white mb-3 md:mb-6 transition-all transform group-hover:translate-x-2">
                             {step.title}
                          </h3>
                          <ul className="flex flex-col gap-3">
                            {step.bullets.map((bullet, i) => (
                               <li key={i} className="text-sm md:text-base text-white/70 font-light flex items-center gap-3">
                                  <span className="material-symbols-outlined text-[16px] text-white">arrow_forward</span>
                                  {bullet}
                               </li>
                            ))}
                          </ul>
                       </div>
 
                    </div>
                  ))}
               </div>
            </div>
         </section>
 
         {/* Extended Core Philosophy Section */}
         <section className="mt-20 md:mt-40 border-t border-outline-variant/20 pt-16 md:pt-32 grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16">
            <div>
              <h2 className="text-2xl md:text-6xl font-headline font-black uppercase mb-6 md:mb-8 leading-none">THE CORE <span className="text-secondary italic">PHILOSOPHY.</span></h2>
            </div>
            <div>
              <p className="text-base md:text-xl text-on-surface-variant font-light leading-relaxed mb-6 md:mb-8 opacity-80">
                 Algorithms change. Tactics expire. Platforms rise and fall. But pure psychological dominance remains eternal. We embed a brand deep within the cognitive framework of the consumer.
              </p>
              <p className="text-base md:text-xl text-on-surface-variant font-light leading-relaxed mb-0 md:mb-8 opacity-80">
                 It's not about being noticed; it's about being recognized automatically as the sovereign entity in your sector. We deploy data-backed strategies to ensure your signal cuts through the overwhelming noise of the modern digital landscape.
              </p>
            </div>
         </section>
 
      </div>
    </main>
  );
};
