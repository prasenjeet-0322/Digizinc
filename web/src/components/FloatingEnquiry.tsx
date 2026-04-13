import React from 'react';
import { Link } from 'react-router-dom';

export const FloatingEnquiry = () => {
  return (
    <div className="fixed bottom-8 right-8 md:bottom-auto md:top-1/2 md:right-0 md:-translate-y-1/2 z-[100]">
      <Link 
        to="/contact" 
        className="flex items-center justify-center bg-gradient-primary text-on-primary-container shadow-[0_0_20px_rgba(255,84,69,0.3)] hover:shadow-[0_0_35px_rgba(255,84,69,0.5)] transition-all duration-500 active:scale-95 group
                   w-16 h-16 rounded-full 
                   md:h-48 md:w-12 md:rounded-l-2xl md:rounded-r-none md:hover:w-16"
      >
        <div className="flex flex-col items-center gap-2 md:gap-4 w-full">
           {/* Vertical Text - Hidden on mobile, shown on desktop */}
           <span className="hidden md:block [writing-mode:vertical-lr] rotate-180 uppercase font-headline font-black text-[10px] tracking-[0.3em] whitespace-nowrap">
             ENQUIRY
           </span>
           {/* Icon - Always shown, slightly larger on mobile FAB */}
           <span className="material-symbols-outlined text-2xl md:text-lg">mail</span>
           {/* Mobile Label - Optional but helpful for "float freely" context if they want text */}
           <span className="md:hidden text-[8px] font-black uppercase tracking-tighter leading-none mt-[-4px]">Enquiry</span>
        </div>
      </Link>
    </div>
  );
};
