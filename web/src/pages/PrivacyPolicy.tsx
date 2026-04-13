import React from 'react';

export const PrivacyPolicy = () => {
  return (
    <main className="pt-32 pb-20 min-h-screen bg-background text-on-surface">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter mb-12">
          Privacy <span className="text-primary italic">Policy.</span>
        </h1>
        
        <div className="prose prose-invert prose-white max-w-none font-light text-on-surface-variant leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">01. Data Collection</h2>
            <p>
              DIGIZINC collects essential information required to execute market dominance for our clients. This includes corporate identifiers, return P2P addresses, and objective parameters provided through our secure transmission channels.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">02. Usage Protocols</h2>
            <p>
              Information gathered is utilized strictly for the engineering of strategic assets and the maintenance of secure communication loops. We do not sell data; we utilize it as ammunition for market infiltration.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">03. Disclosure Policy</h2>
            <p>
              We disclose information only when required by sovereign law or when necessary to protect the structural integrity of our global network. All third-party integrations are subjected to rigorous security vetting before data exchange.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">04. User Authority</h2>
            <p>
              Users retain the right to request the total deletion of their transmission records from our active servers, subject to existing contractual obligations during active deployment phases.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
