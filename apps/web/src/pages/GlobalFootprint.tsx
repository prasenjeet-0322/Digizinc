import React from 'react';
import { Link } from 'react-router-dom';

const locations = [
  {
    id: 'hyderabad-main',
    name: 'Hyderabad Main Office',
    address: 'H. No. 1-98/9/3/32T, Plot No. 50, 4th Floor, Sai Dham Building, Opposite S.R.K. House, Cyber Hills Colony, VIP Hills, Silicon Valley, Image Garden Road, Madhapur, Hyderabad, Telangana 500081, India',
    city: 'Hyderabad',
    country: 'India',
    type: 'HQ & Creative Lab',
    mapUrl: 'https://goo.gl/maps/placeholder1',
    icon: 'hub'
  },
  {
    id: 'hyderabad-malakpet',
    name: 'Hyderabad Malakpet Office',
    address: '16-2-701/d/2, Palton, Dayanand Nagar, Malakpet, Hyderabad, Telangana 500036, India',
    city: 'Hyderabad',
    country: 'India',
    type: 'Regional Operations',
    mapUrl: 'https://goo.gl/maps/placeholder2',
    icon: 'corporate_fare'
  },
  {
    id: 'dubai',
    name: 'Dubai Business Centre',
    address: 'Business Centre, Al Hanaa Center - 2nd Floor - Al Jaffiliya, Dubai, UAE',
    city: 'Dubai',
    country: 'UAE',
    type: 'Global Strategy Hub',
    mapUrl: 'https://goo.gl/maps/placeholder3',
    icon: 'location_city'
  },
  {
    id: 'houston',
    name: 'Houston Office',
    address: '6250 West Park Dr Ste 319, Houston, TX 77057, USA',
    city: 'Houston',
    country: 'USA',
    type: 'US Market Relations',
    mapUrl: 'https://goo.gl/maps/placeholder4',
    icon: 'apartment'
  }
];

export const GlobalFootprint = () => {
  return (
    <main className="min-h-screen bg-background text-on-surface pt-32 pb-24 overflow-hidden relative">
      {/* Decorative Gradients */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -translate-y-1/2 translate-x-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/5 blur-[120px] rounded-full translate-y-1/2 -translate-x-1/2 pointer-events-none" />

      <div className="max-w-[1920px] mx-auto px-6 lg:px-24 relative z-10">
        <header className="mb-16 md:mb-24 text-center max-w-4xl mx-auto">
          <p className="text-primary font-mono tracking-[0.3em] uppercase text-[10px] mb-6 animate-fade-in">Global Scale // Infinite Reach</p>
          <h1 className="text-4xl md:text-6xl font-headline font-black uppercase tracking-tighter text-white leading-[0.9] mb-8 animate-slide-up">
            OUR GLOBAL <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-primary bg-[length:200%_auto] animate-gradient-flow">FOOTPRINT.</span>
          </h1>
          <p className="text-on-surface-variant font-light text-base leading-relaxed opacity-70 animate-fade-in [animation-delay:200ms]">
            Strategically positioned in centers of innovation, our offices serve as command centers for creative disruption and algorithmic growth.
          </p>
        </header>

        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {locations.map((loc, idx) => (
            <div 
              key={loc.id}
              className="group bg-surface-container border border-white/5 rounded-xl p-5 hover:border-primary/30 transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,85,69,0.05)] animate-slide-up"
              style={{ animationDelay: `${idx * 150 + 400}ms` }}
            >
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-start mb-5">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-primary/20 to-secondary/10 border border-primary/20 flex items-center justify-center group-hover:from-primary/30 transition-all">
                    <span className="material-symbols-outlined text-primary text-xl">{loc.icon}</span>
                  </div>
                  <span className="text-[9px] font-mono text-white/20 uppercase tracking-[0.1em]">{loc.country} // {loc.city}</span>
                </div>

                <div className="flex-grow">
                  <p className="text-primary text-[8px] font-bold uppercase tracking-widest mb-1.5">{loc.type}</p>
                  <h2 className="text-lg font-headline font-black uppercase text-white mb-3 leading-tight group-hover:text-primary transition-colors">
                    {loc.name}
                  </h2>
                  <p className="text-on-surface-variant font-light text-xs leading-relaxed mb-5 opacity-80 line-clamp-3">
                    {loc.address}
                  </p>
                </div>

                <div className="mt-auto pt-4 border-t border-white/5 flex items-center justify-between">
                  <a 
                    href={loc.mapUrl} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 text-white/40 hover:text-white transition-colors text-[9px] font-bold uppercase tracking-widest"
                  >
                    Map
                    <span className="material-symbols-outlined text-[14px]">open_in_new</span>
                  </a>
                  <Link 
                    to="/contact" 
                    className="flex items-center gap-1.5 text-primary font-bold uppercase tracking-widest text-[9px] hover:gap-3 transition-all"
                  >
                    Contact
                    <span className="material-symbols-outlined text-[14px]">arrow_forward</span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </section>


        <footer className="mt-24 md:mt-40 text-center">
          <div className="inline-flex flex-col items-center">
            <h3 className="text-2xl font-headline font-black uppercase text-white mb-8">Ready to start your journey?</h3>
            <Link 
              to="/contact" 
              className="px-12 py-5 bg-gradient-to-r from-primary to-secondary text-black font-headline font-black uppercase text-sm tracking-widest rounded-full hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(255,85,69,0.3)]"
            >
              Initiate Collaboration
            </Link>
          </div>
        </footer>
      </div>
    </main>
  );
};
