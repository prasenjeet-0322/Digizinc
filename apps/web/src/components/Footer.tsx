import React from 'react';
import { Link } from 'react-router-dom';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-background text-white overflow-hidden relative font-body border-t border-white/5">
      {/* Decorative grain/noise overlay could go here if needed */}
      
      <div className="max-w-[1920px] mx-auto px-6 md:px-24 pt-20 pb-12">
        {/* Top Header Section */}
        <div className="flex flex-col items-center mb-16">
          <h2 className="text-2xl md:text-4xl font-headline font-black uppercase tracking-[0.1em] mb-8 text-center">
            IN SEARCH FOR SOME ACTION
          </h2>
          
          <div className="flex gap-8 items-center text-white/60">
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[24px]">mood</span>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[24px]">shapes</span>
            </a>
            <a href="https://www.instagram.com/digizinc_" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center justify-center">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 1.366.062 2.633.332 3.608 1.308.975.975 1.245 2.242 1.308 3.608.058 1.266.07 1.646.07 4.85s-.012 3.584-.07 4.85c-.063 1.366-.333 2.633-1.308 3.608-.975.975-2.242 1.245-3.608 1.308-1.266.058-1.646.07-4.85.07s-3.584-.012-4.85-.07c-1.366-.063-2.633-.333-3.608-1.308-.975-.975-1.245-2.242-1.308-3.608-.058-1.266-.07-1.646-.07-4.85s.012-3.584.07-4.85c.062-1.366.332-2.633 1.308-3.608.975-.975 2.242-1.245 3.608-1.308 1.266-.058 1.646-.07 4.85-.07zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.272 2.69.072 7.053.014 8.333 0 8.741 0 12s.014 3.667.072 4.947c.2 4.353 2.62 6.772 6.981 6.972 1.28.058 1.688.072 4.947.072s3.667-.014 4.947-.072c4.351-.2 6.77-2.62 6.97-6.972.058-1.28.072-1.688.072-4.947s-.014-3.667-.072-4.947c-.2-4.353-2.62-6.772-6.972-6.972C15.667.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors">
              <span className="material-symbols-outlined text-[24px]">article</span>
            </a>
            <a href="https://x.com/digizinc_" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors flex items-center justify-center">
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
          </div>
        </div>
        
        <div className="border-t border-white/10 mb-16"></div>
        
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          
          {/* Column 1: Brand */}
          <div className="flex flex-col">
            <Link to="/" className="flex items-center mb-6">
              <img src="/logos/digizinc-header-logo-dark.png" alt="DIGIZINC" className="h-8 md:h-10 w-auto object-contain" />
            </Link>
            <p className="text-sm text-white/40 leading-relaxed font-light mt-auto">
              © {currentYear} SaaVik Solutions Pvt. Ltd.<br/>
              All rights reserved.
            </p>
          </div>
          
          {/* Column 2: Newsletter */}
          <div className="flex flex-col">
            <h4 className="text-lg font-headline font-black uppercase tracking-tight mb-6">Subscribe to our Newsletter</h4>
            <p className="text-sm text-white/50 font-light mb-6 leading-relaxed">
              Get the latest news, articles, and resources, sent to your inbox weekly.
            </p>
            <div className="relative flex items-center group">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="w-full bg-black/40 border border-white/10 rounded-lg py-3 px-4 text-sm focus:outline-none focus:border-primary/50 transition-all placeholder:text-white/20"
              />
              <button className="absolute right-1.5 p-1.5 bg-primary rounded-md text-black hover:scale-105 active:scale-95 transition-all">
                <span className="material-symbols-outlined text-[20px] font-bold">send</span>
              </button>
            </div>
          </div>
          
          {/* Column 3: Legal */}
          <div className="flex flex-col">
            <h4 className="text-lg font-headline font-black uppercase tracking-tight mb-6">Legal</h4>
            <div className="flex flex-col gap-4">
              <Link to="/privacy-policy" className="text-sm text-white/60 hover:text-white transition-colors font-light">Privacy Policy</Link>
              <Link to="/terms-conditions" className="text-sm text-white/60 hover:text-white transition-colors font-light">Terms of Service</Link>
              <Link to="/cookie-policy" className="text-sm text-white/60 hover:text-white transition-colors font-light">Cookie Policy</Link>
            </div>
          </div>
          
          {/* Column 4: Locations */}
          <div className="flex flex-col">
            <h4 className="text-lg font-headline font-black uppercase tracking-tight mb-6">Our Locations</h4>
            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-3 group">
                <span className="material-symbols-outlined text-sm text-primary group-hover:animate-bounce">location_on</span>
                <span className="text-sm text-white/60 font-light">Hyderabad, India</span>
              </div>
              <div className="flex items-start gap-3 group">
                <span className="material-symbols-outlined text-sm text-primary group-hover:animate-bounce">location_on</span>
                <span className="text-sm text-white/60 font-light">Hyderabad, India</span>
              </div>
              <div className="flex items-start gap-3 group">
                <span className="material-symbols-outlined text-sm text-primary group-hover:animate-bounce">location_on</span>
                <span className="text-sm text-white/60 font-light">Dubai, UAE</span>
              </div>
              <div className="flex items-start gap-3 group">
                <span className="material-symbols-outlined text-sm text-primary group-hover:animate-bounce">location_on</span>
                <span className="text-sm text-white/60 font-light">Houston, USA</span>
              </div>
              
              <div className="flex flex-col gap-2 mt-4 text-sm text-primary font-bold uppercase tracking-widest">
                <a href="tel:+919701563362" className="flex items-center gap-3 hover:text-white transition-colors">
                  <span className="material-symbols-outlined text-[18px]">phone</span>
                  +91 97015 63362
                </a>
                <Link to="/locations" className="flex items-center gap-3 hover:gap-5 transition-all group">
                  <span className="material-symbols-outlined text-[18px]">language</span>
                  Explore Our Global Reach
                </Link>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </footer>
  );
};
