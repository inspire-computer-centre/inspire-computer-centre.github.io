import React, { useState, useEffect } from 'react';
import { Phone, MessageCircle, Menu, X, Sparkles, MapPin, Clock } from 'lucide-react';

interface NavbarProps {
  onOpenEnquiryModal?: (courseName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenEnquiryModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      const sections = ['home', 'about', 'courses', 'dtp', 'facilities', 'gallery', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home', id: 'home' },
    { name: 'About Us', href: '#about', id: 'about' },
    { name: 'Courses', href: '#courses', id: 'courses' },
    { name: 'DTP Work', href: '#dtp', id: 'dtp' },
    { name: 'Facilities', href: '#facilities', id: 'facilities' },
    { name: 'Gallery', href: '#gallery', id: 'gallery' },
    { name: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleEnquiryClick = () => {
    setMobileMenuOpen(false);
    if (onOpenEnquiryModal) {
      onOpenEnquiryModal();
    } else {
      const el = document.getElementById('enquiry');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 w-full transition-all duration-300">
      {/* Top Notification Bar */}
      <div className="bg-[#071B49] text-white text-xs sm:text-sm py-2 px-4 border-b border-white/10">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center space-x-3 text-slate-200">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F47721] text-white animate-pulse">
              <Sparkles className="w-3 h-3 mr-1" /> Admissions Open
            </span>
            <span className="hidden md:inline-flex items-center">
              <MapPin className="w-3.5 h-3.5 mr-1 text-[#F47721]" /> Govt Hospital Opposite, Bhalki
            </span>
            <span className="hidden lg:inline-flex items-center text-slate-300">
              <Clock className="w-3.5 h-3.5 mr-1 text-[#F47721]" /> Mon - Sat: 7:30 AM - 8:00 PM
            </span>
          </div>

          <div className="flex items-center space-x-4">
            <a 
              href="tel:9845556207" 
              className="inline-flex items-center font-medium hover:text-[#F47721] transition-colors"
              title="Call Inspire Computer Training Centre"
            >
              <Phone className="w-3.5 h-3.5 mr-1 text-[#F47721]" />
              <span>9845556207</span>
            </a>
            <span className="text-white/30 hidden sm:inline">|</span>
            <a 
              href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre,%20I%20want%20to%20enquire%20about%20admissions" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center text-emerald-400 hover:text-emerald-300 transition-colors font-medium"
              title="WhatsApp Chat"
            >
              <MessageCircle className="w-3.5 h-3.5 mr-1" />
              <span className="hidden sm:inline">WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav className={`bg-white transition-all duration-300 ${
        isScrolled ? 'shadow-lg py-2.5' : 'shadow-md py-3.5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Institute Logo & Brand Title */}
            <a href="#home" className="flex items-center space-x-3 group" onClick={(e) => handleNavClick(e, '#home')}>
              <div className="w-11 h-11 rounded-xl bg-[#071B49] flex items-center justify-center text-white shadow-md group-hover:scale-105 transition-transform">
                <div className="relative">
                  <span className="text-2xl font-black tracking-tighter text-[#F47721]">I</span>
                  <span className="text-2xl font-black tracking-tighter text-white">C</span>
                </div>
              </div>
              <div className="flex flex-col">
                <div className="flex items-center space-x-1.5">
                  <span className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#071B49]">
                    INSPIRE
                  </span>
                  <span className="text-xs uppercase font-bold tracking-widest text-[#F47721] bg-orange-50 px-1.5 py-0.5 rounded border border-orange-200">
                    BHALKI
                  </span>
                </div>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-wide">
                  Computer Training Centre
                </span>
                <span className="text-[10px] text-slate-400 font-medium hidden sm:block">
                  Run by Vaishnavi Educational Charitable Trust
                </span>
              </div>
            </a>

            {/* Desktop Navigation Links */}
            <div className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = activeSection === link.id;
                return (
                  <a
                    key={link.id}
                    href={link.href}
                    onClick={(e) => handleNavClick(e, link.href)}
                    className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                      isActive 
                        ? 'text-[#F47721] bg-orange-50 font-bold' 
                        : 'text-slate-700 hover:text-[#071B49] hover:bg-slate-100'
                    }`}
                  >
                    {link.name}
                  </a>
                );
              })}
            </div>

            {/* Desktop CTAs */}
            <div className="hidden md:flex items-center space-x-3">
              <a
                href="tel:9845556207"
                className="hidden xl:inline-flex items-center px-3.5 py-2 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 hover:border-[#071B49] hover:text-[#071B49] transition-all"
              >
                <Phone className="w-4 h-4 mr-1.5 text-[#F47721]" /> Call Now
              </a>

              <button
                type="button"
                onClick={handleEnquiryClick}
                className="inline-flex items-center justify-center px-4 py-2.5 rounded-lg text-sm font-bold text-white bg-[#F47721] hover:bg-[#D95F0B] shadow-md hover:shadow-orange-glow transition-all transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <Sparkles className="w-4 h-4 mr-1.5 text-white" />
                Admission Enquiry
              </button>
            </div>

            {/* Mobile Hamburger Toggle Button */}
            <div className="flex items-center space-x-2 lg:hidden">
              <button
                type="button"
                onClick={handleEnquiryClick}
                className="md:hidden inline-flex items-center px-3 py-1.5 rounded-md text-xs font-bold text-white bg-[#F47721]"
              >
                Enquiry
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-lg text-slate-700 hover:text-[#071B49] hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-[#071B49]"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-slate-200 shadow-xl px-4 pt-3 pb-6 space-y-2 animate-fadeIn">
            <div className="pb-2 border-b border-slate-100 text-xs text-slate-500 font-medium">
              Vaishnavi Educational Charitable Trust
            </div>
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className={`block px-3 py-2.5 rounded-lg text-base font-semibold ${
                  activeSection === link.id
                    ? 'text-[#F47721] bg-orange-50 font-bold'
                    : 'text-slate-800 hover:bg-slate-50'
                }`}
              >
                {link.name}
              </a>
            ))}
            <div className="pt-4 border-t border-slate-100 space-y-2.5">
              <button
                type="button"
                onClick={handleEnquiryClick}
                className="w-full flex items-center justify-center px-4 py-3 rounded-lg text-base font-bold text-white bg-[#F47721] shadow-md"
              >
                <Sparkles className="w-5 h-5 mr-2" />
                Admission Enquiry Now
              </button>
              <div className="grid grid-cols-2 gap-2">
                <a
                  href="tel:9845556207"
                  className="flex items-center justify-center py-2.5 px-3 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 bg-slate-50"
                >
                  <Phone className="w-4 h-4 mr-1.5 text-[#F47721]" /> Call Office
                </a>
                <a
                  href="https://wa.me/919845556207?text=Hello%20Inspire%20Computer%20Training%20Centre,%20I%20want%20to%20enquire%20about%20admissions"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center py-2.5 px-3 rounded-lg bg-emerald-600 text-white text-sm font-semibold shadow-sm"
                >
                  <MessageCircle className="w-4 h-4 mr-1.5" /> WhatsApp
                </a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
