import React from 'react';

export const Testimonials = () => {
  const testimonials = [
    {
      text: "DIGIZINC didn't just redesign our site; they redefined how our customers perceive luxury. Their AI-driven approach gave us insights we didn't know existed.",
      author: "Marcus Thorne",
      role: "CEO, Aether Co.",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBhqsNoB7f9Ol3iE4QarKuYbdRrjLbiDEkloSLYmo8lTMCTvgzPmyRNLVznsfS6t_MW3KZd2-Z1R1mUKQKdlGetAun6VyNIP779Fo0SK6ydbH5vO50qjUDAU9LyrjuLokIzxMSXlQYRnuNPaWSRHMEIm_fI6hXLZwcAsuQQw9_hMMvH_XXDthQCihNBku7nul4kntgGadqUs71tEiAzz1fBdQOJXRROFp1Fa0Wv0Ey5MKNn6l5zpMWztC1-W4EBwWLfGTW4aePEUaE"
    },
    {
      text: "The velocity at which they produce high-fidelity assets is unparalleled. Our campaign went from concept to viral in under 72 hours.",
      author: "Elena Vance",
      role: "Head of Growth, Neural Systems",
      image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAvOjr-0pJ6WrSfFu6e8n04jAv3C50tk0bjYPPuwmQ_u2I7h9kQd5jrr66IGCgGS_VhxVnnp_QxzfikUzct2IUzQkq_mEMYb3Qyio2sg4ub21xCJBgslZ8J239M9WL4pD7RjxB8f4RCHm2mnl-KVUxB2VonExATc8e_uApz1fQe7U7KlvzNPNIj5AsJdEoMNJiRizp19geZuGRpZZpjnCQTheav1M-25u1CFmSYSC7SmRzs16-C5aW-zuwwLnTLuwSrdhBe--LESxo"
    }
  ];

  return (
    <section className="py-16 md:py-32 px-6 max-w-7xl mx-auto">
      <div className="mb-12 md:mb-24 mt-8 md:mt-0">
        <h3 className="text-center text-xs md:text-2xl font-headline font-black uppercase tracking-[0.3em] text-on-surface-variant mb-10 md:mb-16 border-b border-outline-variant/10 inline-block px-6 md:px-12 pb-4 md:pb-6 w-full">
          Our Digital Partners
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 md:gap-16 items-center justify-items-center opacity-80 max-w-6xl mx-auto pb-6 md:pb-8">
          {[
            '/logos/logo-blakkucoffee.png',
            '/logos/logo-coffeeandcrisps.png',
            '/logos/logo-corsasports.png',
            '/logos/logo-ekaanivita.png',
            '/logos/logo-flamebackcapital.png',
            '/logos/logo-jayanthihospitals.png',
            '/logos/logo-nrallied.png',
            '/logos/logo-onegrasp.png',
            '/logos/logo-porchstudio.png',
            '/logos/logo-theholeinthewallcafe.png',
            '/logos/logo-vspkitchen.png'
          ].map((logo, idx) => (
            <img key={idx} src={logo} alt={`Partner logo ${idx}`} className="max-h-8 md:max-h-20 w-auto object-contain shrink-0 brightness-0 invert hover:scale-110 transition-transform duration-500" />
          ))}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
        {testimonials.map((t, idx) => (
          <div key={idx} className="glass-panel p-8 md:p-12 rounded-lg relative overflow-hidden group">
            <span className="text-4xl md:text-6xl text-primary opacity-20 absolute top-4 left-4 font-serif">“</span>
            <p className="text-base md:text-xl text-on-surface italic leading-relaxed mb-6 md:mb-8 relative z-10 font-light opacity-90">
              {t.text}
            </p>
            <div className="flex items-center gap-3 md:gap-4">
              <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-surface-container-high overflow-hidden border border-outline-variant/20">
                <img className="w-full h-full object-cover" alt={t.author} src={t.image} />
              </div>
              <div>
                <p className="font-headline font-black uppercase text-xs md:text-base tracking-tight">{t.author}</p>
                <p className="text-[10px] md:text-xs uppercase text-secondary font-bold tracking-widest">{t.role}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
