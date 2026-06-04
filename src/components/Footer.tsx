import React from 'react';
import { Phone, MessageSquare, MapPin, Shield, Star, Wrench, Clock, Heart } from 'lucide-react';

export default function Footer() {
  const handleScrollToTop = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      const offset = 100;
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
    <footer className="bg-primary-950 text-white font-sans border-t border-primary-900 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 mb-12">
        
        {/* Brand visual block */}
        <div className="lg:col-span-4 space-y-4">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-primary-600 flex items-center justify-center text-white font-bold">
              <Wrench className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-display font-extrabold text-base tracking-tight text-white leading-none">
              STAR FATHER &amp; SON APPLIANCES
            </span>
          </div>
          <p className="text-xs text-primary-200 leading-relaxed font-sans max-w-sm">
            Providing honest, certified pre-owned appliances and same-day repair diagnostics to Melvindale, Dearborn, Taylor, and surrounding Downriver communities since 1981.
          </p>
          <div className="flex gap-2.5 pt-2">
            <a
              href="tel:3133823888"
              className="p-2 bg-primary-900 hover:bg-primary-800 rounded-lg text-white transition-colors"
              aria-label="Phone Link"
            >
              <Phone className="w-4 h-4 fill-white text-primary-900" />
            </a>
            <a
              href="sms:13133823888?body=Hi%20Father%20and%20Son%20Appliances,%20I'm%20interested%20in..."
              className="p-2 bg-primary-900 hover:bg-primary-800 rounded-lg text-white transition-colors"
              aria-label="SMS Text Link"
            >
              <MessageSquare className="w-4 h-4 text-white" />
            </a>
          </div>
        </div>

        {/* Directory Links columns */}
        <div className="lg:col-span-2 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary-300">
            Showroom
          </h4>
          <ul className="text-xs space-y-2 text-primary-100">
            <li>
              <a href="#inventory" onClick={(e) => handleScrollToTop(e, '#inventory')} className="hover:text-white transition-colors">
                Inventory Catalog
              </a>
            </li>
            <li>
              <a href="#about" onClick={(e) => handleScrollToTop(e, '#about')} className="hover:text-white transition-colors">
                Our Family Story
              </a>
            </li>
            <li>
              <a href="#services" onClick={(e) => handleScrollToTop(e, '#services')} className="hover:text-white transition-colors">
                Repair Solutions
              </a>
            </li>
            <li>
              <a href="#why-us" onClick={(e) => handleScrollToTop(e, '#why-us')} className="hover:text-white transition-colors">
                The Star Warranty
              </a>
            </li>
          </ul>
        </div>

        {/* Areas Served Column */}
        <div className="lg:col-span-3 space-y-3">
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary-300">
            Areas We Serve
          </h4>
          <ul className="text-xs space-y-2 text-primary-100">
            <li>Melvindale &bull; 48122</li>
            <li>Dearborn &bull; 48120, 48124, 48126</li>
            <li>Taylor &bull; 48180</li>
            <li>Allen Park &bull; 48101</li>
            <li>Southgate &bull; 48195</li>
            <li>Lincoln Park &bull; 48146</li>
          </ul>
        </div>

        {/* Showroom visual address */}
        <div className="lg:col-span-3 bg-primary-900/50 border border-primary-900 p-5 rounded-2xl space-y-3.5">
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary-200">
            Stop By Showroom:
          </h4>
          <div className="space-y-2.5 text-xs text-primary-100">
            <div className="flex gap-2.5 items-start">
              <MapPin className="w-4 h-4 text-primary-400 shrink-0 mt-0.5" />
              <span>2463 Oakwood Blvd, Melvindale, MI 48122</span>
            </div>
            <div className="flex gap-2.5 items-center">
              <Phone className="w-4 h-4 text-primary-400 shrink-0" />
              <span>Diagnostic lines: (313) 382-3888</span>
            </div>
            <div className="flex gap-2.5 items-center">
              <Clock className="w-4 h-4 text-primary-400 shrink-0" />
              <span>Mon-Sat: 9:00 AM - 6:00 PM (Sat 5pm)</span>
            </div>
          </div>
        </div>

      </div>

      {/* Under boundary copyright */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-primary-900 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-300 font-sans">
        <p>&copy; {new Date().getFullYear()} Star Father &amp; Son Appliances. All Rights Reserved.</p>
        
        <div className="flex items-center gap-4 text-primary-300">
          <span className="flex items-center gap-1">
            <Shield className="w-3.5 h-3.5 text-success-600" />
            <span>Licensed &amp; Insured MI Techs</span>
          </span>
          <span>&bull;</span>
          <span className="flex items-center gap-1 text-primary-200">
            <Heart className="w-3.5 h-3.5 text-primary-500 fill-primary-500" />
            <span>Built Local in Michigan</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
