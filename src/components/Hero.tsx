import { ShieldCheck, Sparkles, Star, Users } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const handleScrollTo = (id: string, formType?: string) => {
    const element = document.querySelector(id);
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

    if (formType) {
      // Dispatch custom event to change contact form category
      const event = new CustomEvent('setFormType', { detail: formType });
      window.dispatchEvent(event);
    }
  };

  return (
    <div className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-white to-white py-12 md:py-20 lg:py-24">
      {/* Dynamic Background Grids */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#0284c712_1px,transparent_1px),linear-gradient(to_bottom,#0284c712_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        
        {/* Left Content Side */}
        <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-6">
          
          {/* Trust Pill */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-primary-100/80 border border-primary-200 text-primary-800 text-xs font-semibold font-sans uppercase tracking-wider"
          >
            <Sparkles className="w-3.5 h-3.5 text-primary-600 fill-primary-600" />
            <span>Downriver’s Top-Rated Appliance Specialist Since 1981</span>
          </motion.div>

          {/* Core Value Prop */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="space-y-4"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-display font-extrabold text-primary-950 tracking-tight leading-none">
              Honest, Certified{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-600 to-primary-800 relative">
                Pre-Owned Appliances
              </span>{' '}
              &amp; Repairs
            </h1>
            <p className="text-base sm:text-lg text-gray-650 font-sans max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              Don’t let retail appliance pricing drain your pockets. Save{' '}
              <strong className="text-primary-950 font-bold">40% to 70%</strong> on professionally cleaned,
              safety-tested, and fully warrantied premium refrigerators, washers, dryers, and stoves.
              Serviced by Melvindale’s beloved local family business.
            </p>
          </motion.div>

          {/* Quick Stats Grid */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="grid grid-cols-3 gap-3 w-full max-w-lg pt-2 pb-1"
          >
            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-150 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-extrabold text-primary-600 font-display">45+</p>
              <p className="text-[10px] sm:text-xs text-gray-500 font-sans font-medium uppercase tracking-wider">Years Active</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-150 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-extrabold text-primary-600 font-display">90-Day</p>
              <p className="text-[10px] sm:text-xs text-gray-500 font-sans font-medium uppercase tracking-wider">Full Warranty</p>
            </div>
            <div className="bg-white/80 backdrop-blur-sm p-3.5 rounded-2xl border border-gray-150 text-center shadow-xs">
              <p className="text-2xl sm:text-3xl font-extrabold text-primary-600 font-display">100%</p>
              <p className="text-[10px] sm:text-xs text-gray-500 font-sans font-medium uppercase tracking-wider">Tested &amp; Sanitized</p>
            </div>
          </motion.div>

          {/* Call To Actions */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto pt-2"
          >
            <button
              onClick={() => handleScrollTo('#inventory')}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-7 py-4 rounded-xl text-base font-bold text-white bg-primary-600 hover:bg-primary-700 hover:shadow-lg hover:shadow-primary-100 active:scale-98 transition-all cursor-pointer"
            >
              Browse Inventory
            </button>
            <button
              onClick={() => handleScrollTo('#contact', 'Repair')}
              className="flex-1 sm:flex-none inline-flex items-center justify-center px-7 py-4 rounded-xl text-base font-bold text-primary-800 bg-primary-50 hover:bg-primary-100 border border-primary-200 active:scale-98 transition-all cursor-pointer"
            >
              Book Repair Service
            </button>
          </motion.div>

          {/* Key Bullet Highlights */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex flex-wrap items-center justify-center lg:justify-start gap-x-6 gap-y-2 pt-4 border-t border-gray-100 w-full"
          >
            <div className="flex items-center gap-1.5 text-gray-600 text-xs sm:text-sm">
              <ShieldCheck className="w-4 h-4 text-success-600" />
              <span>Full Workmanship Warranty Included</span>
            </div>
            <div className="flex items-center gap-1.5 text-gray-600 text-xs sm:text-sm">
              <Users className="w-4 h-4 text-primary-600" />
              <span>Beloved Local Michigan Family Business</span>
            </div>
          </motion.div>

        </div>

        {/* Right Hero Image Spot */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center">
          
          {/* Main Visual Composition */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-full max-w-md sm:max-w-lg aspect-square sm:aspect-4/5 rounded-3xl overflow-hidden shadow-2xl shadow-gray-250 border-4 border-white glow-effect bg-gray-100"
          >
            <img
              src="https://images.unsplash.com/photo-1545173168-9f1947eebd01?auto=format&fit=crop&w=800&q=80"
              alt="Impeccable pre-owned refrigerators and washing machines line a clean, professional retail appliance warehouse"
              className="w-full h-full object-cover select-none"
            />
            {/* Dark gradient overlay bottom */}
            <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
            
            {/* Floater overlay index 1 */}
            <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-md px-3.5 py-2.5 rounded-2xl shadow-md border border-gray-100 flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-full bg-success-50 flex items-center justify-center">
                <Star className="w-4.5 h-4.5 fill-success-600 text-success-600" />
              </div>
              <div>
                <p className="text-[10px] text-gray-500 font-sans font-semibold uppercase tracking-wider">Showroom Quality</p>
                <p className="text-xs font-extrabold text-gray-900 leading-none">100% Sanitized &amp; Tested</p>
              </div>
            </div>

            {/* Floater overlay bottom 2 */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-md border border-gray-100 flex items-center justify-between">
              <div>
                <p className="text-[10px] text-gray-500 uppercase tracking-wider font-semibold">Ready to Install Today</p>
                <p className="text-sm font-extrabold text-primary-950">Showroom at 2463 Oakwood Blvd</p>
              </div>
              <a
                href="https://maps.google.com/?q=2463+Oakwood+Blvd,+Melvindale,+MI+48122"
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-primary-600 hover:text-primary-700 underline"
              >
                Get Directions
              </a>
            </div>
          </motion.div>

        </div>

      </div>
    </div>
  );
}
