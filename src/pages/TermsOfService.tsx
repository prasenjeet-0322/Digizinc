import React from 'react';

export const TermsOfService = () => {
  return (
    <main className="pt-32 pb-20 min-h-screen bg-background text-on-surface">
      <div className="max-w-4xl mx-auto px-6">
        <h1 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter mb-12">
          Terms of <span className="text-primary italic">Engagement.</span>
        </h1>
        
        <div className="prose prose-invert prose-white max-w-none font-light text-on-surface-variant leading-relaxed space-y-8">
          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">01. Acceptance of Terms</h2>
            <p>
              By accessing the DIGIZINC network, you agree to adhere to these Terms of Engagement. If you do not accept these parameters, you are unauthorized to proceed through this interface.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">02. Intellectual Sovereignty</h2>
            <p>
              All visual assets, code fragments, and strategic methodologies hosted on this domain are the exclusive property of DIGIZINC. Unauthorized duplication or infiltration will be met with maximum legal resistance.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">03. Operational Limits</h2>
            <p>
              We provide creative and strategic services "as-is" for the purpose of market dominance. While we strive for absolute accuracy in our algorithmic modeling, we provide no guarantee of peripheral system compatibility.
            </p>
          </section>

          <section>
            <h2 className="text-xl font-bold uppercase tracking-widest text-white mb-4">04. Engagement Disputes</h2>
            <p>
              Any disputes arising from the use of this domain or our services shall be settled under the jurisdiction of the courts corresponding to our primary operational hub, as specified in our Coordinates.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
