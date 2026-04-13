import React from 'react';

export const CookiePolicy = () => {
  return (
    <main className="pt-32 pb-20 min-h-screen bg-background text-on-surface">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter mb-12">
          Cookie <span className="text-primary italic">Protocol.</span>
        </h1>
        
        <div className="prose prose-invert prose-white max-w-none font-light text-on-surface-variant leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">01. Understanding Cookies</h2>
            <p>
              Cookies are minor data fragments embedded in your transmission interface to optimize visual performance and synchronize user sessions. We deploy them to ensure the most lethal user experience possible.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">02. Essential Protocol Cookies</h2>
            <p>
              These are critical for the structural integrity of the site. They manage secure authentication and ensure that our algorithmic models render correctly on your hardware.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">03. Performance Monitoring</h2>
            <p>
              We utilize analytical fragments to track the efficiency of our site. This data is anonymized and used strictly to improve our deployment tactics and interface responsiveness.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">04. Authority over Cookies</h2>
            <p>
              You maintain total authority to disable cookies via your browser parameters. However, doing so may degrade the visual fidelity and functional performance of the DIGIZINC network.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
