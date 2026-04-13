import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Prevent scrolling when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Blogs', href: '/blogs' },

    { name: 'Portfolio', href: '/portfolio' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <>
      <nav 
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          isScrolled 
            ? 'bg-background/80 backdrop-blur-xl py-3 md:py-4 shadow-[0_0_40px_rgba(0,0,0,0.3)] border-b border-white/5' 
            : 'bg-transparent py-5 md:py-6'
        }`}
      >
        <div className="flex justify-between items-center w-full px-6 md:px-8 max-w-[1920px] mx-auto">
          <Link to="/" className="flex items-center">
            <img src="/logos/digizinc-header-logo-dark.png" alt="DIGIZINC" className="h-6 md:h-8 w-auto object-contain" />
          </Link>
          
          <div className="flex items-center gap-6">
            {/* Burger Icon - Primary navigation trigger */}
            <button 
              onClick={() => setIsMenuOpen(true)}
              className="flex items-center justify-center p-2 text-on-surface hover:text-primary transition-all duration-300 group"
              aria-label="Open Menu"
            >
              <div className="flex flex-col gap-1.5 w-8">
                <span className="h-0.5 w-full bg-current rounded-full transition-all duration-300 group-hover:w-3/4"></span>
                <span className="h-0.5 w-full bg-current rounded-full"></span>
                <span className="h-0.5 w-3/4 bg-current rounded-full transition-all duration-300 group-hover:w-full"></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Full-screen Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black z-[100] transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isMenuOpen ? 'opacity-100 visible translate-y-0' : 'opacity-0 invisible translate-y-[-20px]'
        }`}
      >
        {/* Close Button */}
        <button 
          onClick={() => setIsMenuOpen(false)}
          className="absolute top-6 right-6 md:top-8 md:right-8 text-white hover:text-primary transition-colors z-[110]"
        >
          <span className="material-symbols-outlined text-3xl md:text-5xl font-light">close</span>
        </button>

        <div className="h-full w-full flex flex-col lg:flex-row px-8 md:px-24">
          {/* Brand Logo in Menu */}
          <div className="absolute top-8 left-8 md:top-12 md:left-24">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="flex items-center">
              <img src="/logos/digizinc-header-logo-dark.png" alt="DIGIZINC" className="h-8 md:h-10 w-auto object-contain" />
            </Link>
          </div>

          {/* Left Column: Navigation Links */}
          <div className="flex-1 flex flex-col justify-center py-24 md:py-32">
            <div className="flex flex-col gap-4 md:gap-6">
              {navLinks.map((link, idx) => (
                <Link 
                  key={idx}
                  to={link.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`text-lg md:text-3xl lg:text-4xl font-headline font-black text-white hover:text-primary transition-all duration-500 transform hover:translate-x-6 tracking-tighter uppercase leading-[1.1] ${
                    isMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${idx * 50 + 200}ms` }}
                >
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* Right Column: Info/Socials */}
          <div className={`hidden lg:flex flex-col justify-center border-l border-white/10 pl-24 w-1/3 transition-all duration-1000 delay-500 ${
            isMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <div className="mb-12">
              <p className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Our Sanctuary</p>
              <p className="text-white/60 text-lg leading-relaxed font-light">
                123 Innovation Drive<br />
                Cyber City, CC 50505
              </p>
            </div>
            <div className="mb-12">
              <p className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Direct Pulse</p>
              <p className="text-white/60 text-lg font-light">digital@digizinc.com</p>
              <p className="text-white/60 text-lg font-light">+91 97015 63362</p>
            </div>
            <div>
              <p className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-6">Synchronize</p>
              <div className="flex flex-col gap-3">
                <a href="#" className="text-white/40 hover:text-white transition-colors text-lg font-light">Instagram</a>
                <a href="#" className="text-white/40 hover:text-white transition-colors text-lg font-light">LinkedIn</a>
                <a href="#" className="text-white/40 hover:text-white transition-colors text-lg font-light">Twitter X</a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA for Mobile - Removed as per request */}
      </div>
    </>
  );
};
