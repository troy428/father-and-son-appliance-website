import { ShoppingBag, Wrench, Truck, ShieldCheck, Check } from 'lucide-react';
import { SERVICES } from '../data';

export default function Services() {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'ShoppingBag':
        return <ShoppingBag className="w-6 h-6 text-primary-600 group-hover:scale-110 transition-transform duration-300" />;
      case 'Wrench':
        return <Wrench className="w-6 h-6 text-primary-600 group-hover:scale-110 transition-transform duration-300" />;
      case 'Truck':
        return <Truck className="w-6 h-6 text-primary-600 group-hover:scale-110 transition-transform duration-300" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-success-600 group-hover:scale-110 transition-transform duration-300" />;
      default:
        return <Wrench className="w-6 h-6 text-primary-600" />;
    }
  };

  const handleScrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      const offset = 100;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = contactSection.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" className="py-16 md:py-24 bg-gradient-to-b from-white to-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-14">
          <div className="lg:col-span-8 space-y-3">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest block font-sans">
              Expert Solutions
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight leading-none">
              Services We Provide to Downriver Communities
            </h2>
            <p className="text-gray-650 font-sans max-w-2xl text-base">
              From supplying direct certified matching laundry sets to rescuing your warm refrigerator with quick diagnostic calls, we do it all with local standards.
            </p>
          </div>
          <div className="lg:col-span-4 flex lg:justify-end">
            <button
              onClick={handleScrollToContact}
              className="inline-flex items-center justify-center px-5 py-3 rounded-xl text-sm font-bold text-white bg-primary-600 hover:bg-primary-700 hover:shadow-lg transition-all cursor-pointer"
            >
              Get a Free Estimate Call
            </button>
          </div>
        </div>

        {/* Services Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 font-sans">
          {SERVICES.map((svc) => (
            <div
              key={svc.id}
              className="group bg-white rounded-3xl border border-slate-100 p-6 sm:p-8 hover:border-primary-200 shadow-xl shadow-slate-200/50 hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-4">
                
                {/* Icon Circle */}
                <div className="w-13 h-13 rounded-2xl bg-primary-50 flex items-center justify-center border border-primary-100 group-hover:bg-primary-100 transition-colors">
                  {getIcon(svc.iconName)}
                </div>

                {/* Info Text */}
                <div className="space-y-2">
                  <h3 className="text-xl font-extrabold text-primary-950 font-display">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-gray-550 leading-relaxed">
                    {svc.description}
                  </p>
                </div>

                {/* Bullet details */}
                <div className="pt-4 border-t border-gray-100 space-y-2">
                  {svc.points.map((pt, i) => (
                    <div key={i} className="flex gap-2.5 items-start text-xs sm:text-sm text-gray-700">
                      <Check className="w-4 h-4 text-success-600 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>

              </div>

              {/* Action trigger links */}
              <div className="mt-8 pt-2">
                <button
                  onClick={handleScrollToContact}
                  className="text-xs font-extrabold text-primary-600 hover:text-primary-750 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform cursor-pointer"
                >
                  Schedule Service / Inquire &rarr;
                </button>
              </div>

            </div>
          ))}
        </div>

        {/* Sub highlight banner */}
        <div className="mt-14 bg-primary-950 rounded-3xl p-6 sm:p-10 text-white relative overflow-hidden">
          {/* Subtle logo vector */}
          <div className="absolute right-0 bottom-0 translate-y-12 translate-x-12 w-64 h-64 bg-primary-900/40 rounded-full blur-2xl z-0" />
          
          <div className="relative z-10 max-w-3xl space-y-5">
            <span className="px-2.5 py-1 rounded bg-primary-800 text-primary-200 text-[10px] font-bold uppercase tracking-wider">
              Emergency Service Dispatch
            </span>
            <h3 className="text-2xl sm:text-3xl font-display font-bold leading-tight">
              Is your refrigerator warm or wash machine leaking?
            </h3>
            <p className="text-sm sm:text-base text-primary-200 max-w-xl font-sans font-light">
              Don’t let spoiled food ruin your day. We offer priority dispatch across Melvindale and surrounding zip codes. Emergency repairs are answered 24/7.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="tel:3133823888"
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-white text-primary-950 hover:bg-primary-50 transition-colors font-bold text-sm text-center"
              >
                Call (313) 382-3888 Now
              </a>
              <a
                href="sms:13133823888?body=Hi%20Father%2526Son,%20I%20have%20an%20urgent%20appliance%20repair%20need..."
                className="inline-flex items-center justify-center px-5 py-3.5 rounded-xl bg-primary-850 hover:bg-primary-800 text-white border border-primary-750 transition-colors font-semibold text-sm text-center"
              >
                Text Dispatcher Line
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
