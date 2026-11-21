import React, { useState, useEffect } from 'react';
import { MessageCircle, ArrowUp, Phone } from 'lucide-react';

export const FloatingActions: React.FC = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowScrollTop(window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end space-y-3 pointer-events-none">
      
      {/* Scroll to Top Button */}
      {showScrollTop && (
        <button
          type="button"
          onClick={scrollToTop}
          className="pointer-events-auto w-11 h-11 rounded-full bg-[#071B49] text-white shadow-xl hover:bg-[#0C235E] border-2 border-white flex items-center justify-center transition-all duration-300 transform hover:-translate-y-1 active:translate-y-0"
          aria-label="Scroll to top"
          title="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* Floating Call Button for Mobile */}
      <a
        href="tel:9845556207"
        className="pointer-events-auto sm:hidden w-12 h-12 rounded-full bg-[#071B49] text-white shadow-xl flex items-center justify-center border-2 border-white hover:bg-[#0C235E] transition-all"
        title="Call 9845556207"
        aria-label="Call Inspire Computer Centre"
      >
        <Phone className="w-5 h-5 text-[#F47721]" />
      </a>

      {/* Floating WhatsApp Quick Chat Button */}
      <a
        href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre,%20I%20want%20to%20enquire%20about%20admissions"
        target="_blank"
        rel="noopener noreferrer"
        className="pointer-events-auto group relative flex items-center justify-center w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-2xl hover:shadow-emerald-500/50 transition-all duration-300 transform hover:scale-105"
        title="Chat on WhatsApp (+91 9845556207)"
        aria-label="WhatsApp Admission Enquiry"
      >
        <MessageCircle className="w-7 h-7" />
        
        {/* Subtle Online Pulse Ring */}
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-300 border-2 border-white" />
        </span>

        {/* Desktop Tooltip */}
        <span className="hidden md:group-hover:inline-block absolute right-16 px-3 py-1.5 rounded-lg bg-[#071B49] text-white text-xs font-bold whitespace-nowrap shadow-lg border border-white/10">
          WhatsApp Admission Desk
        </span>
      </a>

    </div>
  );
};
