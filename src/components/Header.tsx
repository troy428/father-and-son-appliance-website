import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, MapPin, Menu, X, Clock, Wrench } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { name: 'Inventory Room', href: '#inventory' },
    { name: 'Our Services', href: '#services' },
    { name: 'Our Story', href: '#about' },
    { name: 'Why Us', href: '#why-us' },
    { name: 'Reviews', href: '#reviews' },
    { name: 'Areas Served', href: '#areas' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
      const offset = 100; // accounting for sticky header
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      {/* Top Banner (Utility Bar) */}
      <div className="bg-primary-950 text-white text-[12px] sm:text-xs py-2 px-4 transition-all duration-300">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5 font-sans font-medium">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-primary-200">
              <Clock className="w-3.5 h-3.5" />
              <span>Mon-Fri 9-6 | Sat 9-5</span>
            </span>
            <span className="hidden md:flex items-center gap-1 text-primary-200">
              <MapPin className="w-3.5 h-3.5" />
              <span>2463 Oakwood Blvd, Melvindale, MI</span>
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-bold bg-success-600 text-white animate-pulse">
              SAME-DAY REPAIR CALLS AVAILABLE
            </span>
            <span className="text-gray-400">|</span>
            <span className="text-primary-100 font-bold">Trusted Since 1981</span>
          </div>
        </div>
      </div>

      {/* Main Sticky Header */}
      <header
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-md py-2 border-b border-primary-100'
            : 'bg-white py-4 border-b border-gray-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          
          {/* Logo and Branding */}
          <a href="#" className="flex items-center gap-2 sm:gap-3 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold shadow-md shadow-primary-200 shrink-0 group-hover:scale-105 transition-transform">
              <Wrench className="w-4.5 h-4.5 sm:w-5 sm:h-5 text-white" />
            </div>
            <div className="flex flex-col justify-center min-w-0">
              <span className="font-display font-extrabold text-slate-900 text-sm sm:text-base md:text-lg lg:text-xl tracking-tight leading-none truncate pr-1">
                Father &amp; Son Appliance
              </span>
              <span className="block text-[8px] sm:text-[9px] md:text-[10px] uppercase tracking-[0.15em] text-slate-500 font-bold mt-1 leading-none truncate">
                Appliances &amp; Repair
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8">
            {navItems.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="font-sans text-sm font-semibold text-gray-700 hover:text-primary-600 transition-colors py-2 relative group"
              >
                {item.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary-600 transition-all duration-300 group-hover:w-full"></span>
              </a>
            ))}
          </nav>

          {/* Contact Actions */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="sms:13133823888?body=Hi%20Father%20and%20Son%20Appliances,%20I'm%20interested%20in..."
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold text-primary-700 bg-primary-50 hover:bg-primary-100 border border-primary-200 hover:border-primary-300 transition-all group cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 text-primary-600 group-hover:scale-110 transition-transform" />
              <span className="hidden md:inline">Text Us Now</span>
              <span className="md:hidden">Text</span>
            </a>
            <a
              href="tel:3133823888"
              className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-100 transition-all group cursor-pointer"
            >
              <Phone className="w-4 h-4 fill-white text-primary-600 group-hover:animate-bounce" />
              <span>(313) 382-3888</span>
            </a>
          </div>

          {/* Smartphone Actions (only if extremely small screen, hide telephone but show standard menu) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href="tel:3133823888"
              className="sm:hidden p-2 rounded-xl bg-primary-600 text-white shadow-md cursor-pointer"
              aria-label="Call Father and Son"
            >
              <Phone className="w-4 h-4 fill-white text-primary-600" />
            </a>
            
            {/* Hamburger Button */}
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2.5 rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 focus:outline-none transition-colors"
              aria-label="Toggle Menu"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden bg-white border-b border-gray-250 sticky top-[72px] sm:top-[76px] z-45 overflow-hidden shadow-inner font-sans"
          >
            <div className="px-5 py-6 space-y-4 max-w-lg mx-auto">
              <div className="grid grid-cols-2 gap-3 pb-4 border-b border-gray-100">
                <a
                  href="tel:3133823888"
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-primary-50 border border-primary-200 text-primary-800 hover:bg-primary-100 transition-colors text-center"
                >
                  <Phone className="w-5 h-5 mb-1 fill-primary-700 text-primary-200" />
                  <span className="text-xs font-bold font-display">Call Our Shop</span>
                  <span className="text-[10px] text-primary-600 mt-0.5">(313) 382-3888</span>
                </a>
                <a
                  href="sms:13133823888?body=Hi%20Father%20and%20Son%20Appliances,%20I'm%20interested%20in..."
                  className="flex flex-col items-center justify-center p-3 rounded-xl bg-success-50 border border-success-200 text-success-800 hover:bg-success-100 transition-colors text-center"
                >
                  <MessageSquare className="w-5 h-5 mb-1 text-success-700" />
                  <span className="text-xs font-bold font-display">Text A Specialist</span>
                  <span className="text-[10px] text-success-600 mt-0.5">Instant Reply</span>
                </a>
              </div>

              {/* Navigation Items */}
              <div className="space-y-1.5">
                {navItems.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className="block px-4 py-2.5 rounded-lg text-base font-semibold text-gray-700 hover:text-primary-600 hover:bg-gray-50 transition-all"
                  >
                    {item.name}
                  </a>
                ))}
              </div>

              <div className="pt-4 border-t border-gray-100 flex flex-col items-center text-center text-xs text-gray-500 gap-1">
                <p className="font-medium text-gray-700">Father &amp; Son Appliances Showcase</p>
                <p>2463 Oakwood Blvd, Melvindale, MI 48122</p>
                <p>Open Monday - Saturday</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
