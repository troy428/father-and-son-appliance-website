/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { Phone, MessageSquare, ArrowUp, CheckCircle, ShieldCheck } from 'lucide-react';
import Header from './components/Header';
import Hero from './components/Hero';
import ReviewMarquee from './components/ReviewMarquee';
import About from './components/About';
import ApplianceCatalog from './components/ApplianceCatalog';
import Services from './components/Services';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import AreasServed from './components/AreasServed';
import ContactForm from './components/ContactForm';
import SchemaMarkup from './components/SchemaMarkup';
import Footer from './components/Footer';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setShowScrollTop(window.scrollY > 400);
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  };

  return (
    <div className="bg-slate-50 min-h-screen text-slate-800 antialiased selection:bg-primary-100 selection:text-primary-900">
      
      {/* Schema LD-JSON SEO Markups */}
      <SchemaMarkup />

      {/* Primary Sticky Header */}
      <Header />

      {/* Main Core Compartments */}
      <main className="relative">
        <Hero />
        
        {/* Infinite scrolling Google review ribbon */}
        <ReviewMarquee />
        
        {/* Why Choose Us trust signals */}
        <WhyChooseUs />

        {/* Dynamic searchable product grid */}
        <ApplianceCatalog />

        {/* Company core solutions */}
        <Services />

        {/* Warm authentic corporate family story */}
        <About />

        {/* Verified citizen ratings & reviews list */}
        <Testimonials />

        {/* Serving locations list */}
        <AreasServed />

        {/* High Converting Quote Form & location maps */}
        <ContactForm />
      </main>

      {/* Global Brand Footer */}
      <Footer />

      {/* Floaters Widgets for Conversion Optimization */}
      
      {/* Right bottom floating CTA bubble widget */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2 font-sans items-end">
        
        {/* Floating Quick Phone Call CTA */}
        <a
          href="tel:3133823888"
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-primary-600 font-bold hover:bg-primary-700 text-white shadow-lg shadow-primary-200/50 hover:shadow-xl transition-all cursor-pointer animate-bounce"
        >
          <Phone className="w-4 h-4 fill-white text-primary-600" />
          <span className="text-xs">Quick Call: (313) 382-3888</span>
        </a>

        {/* Floating Quick Text SMS CTA */}
        <a
          href="sms:13133823888?body=Hi%20Father%2526Son,%20I'm%20interested%20in%20information..."
          className="hidden sm:flex items-center gap-2 px-4 py-2.5 rounded-full bg-success-600 font-bold hover:bg-success-700 text-white shadow-lg shadow-success-200/50 hover:shadow-xl transition-all cursor-pointer"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="text-xs">Text Specialist</span>
        </a>

        {/* Scroll back to top bubble */}
        <AnimatePresence>
          {showScrollTop && (
            <motion.button
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              onClick={scrollToTop}
              className="p-3 bg-white hover:bg-gray-50 border border-gray-200 text-gray-605 hover:text-primary-650 rounded-full shadow-lg transition-all cursor-pointer"
              aria-label="Scroll to top"
            >
              <ArrowUp className="w-5 h-5 text-primary-600" />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Sticky Bottom Bar for smartphone view (always screen sticky, hides on desktop) */}
      <div className="sm:hidden fixed inset-x-0 bottom-0 z-40 bg-white/95 backdrop-blur-md border-t border-gray-150 grid grid-cols-2 shadow-inner font-sans">
        <a
          href="tel:3133823888"
          className="flex items-center justify-center py-4 border-r border-gray-100 text-primary-700 hover:text-primary-850 font-extrabold text-sm gap-2"
        >
          <Phone className="w-4.5 h-4.5 fill-primary-600 text-primary-100" />
          <span>Call Shop</span>
        </a>
        <a
          href="sms:13133823888?body=Hi%20Father%2526Son,%20interested%20in%20appliances..."
          className="flex items-center justify-center py-4 text-success-700 hover:text-success-850 font-extrabold text-sm gap-2"
        >
          <MessageSquare className="w-4.5 h-4.5" />
          <span>Text Us</span>
        </a>
      </div>

    </div>
  );
}
