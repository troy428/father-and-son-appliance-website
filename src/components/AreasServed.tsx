import { MapPin, Navigation, Compass, Sparkles } from 'lucide-react';
import { AREAS_SERVED } from '../data';

export default function AreasServed() {
  return (
    <section id="areas" className="py-16 md:py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column Areas serving details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-100 text-primary-800 text-xs font-bold uppercase tracking-wider leading-none">
                Local Presence
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight leading-none">
                All of Downriver Michigan Is Our Backyard
              </h2>
              <p className="text-gray-650 font-sans text-sm sm:text-base leading-relaxed">
                Why wait weeks for commercial shipping services from corporate warehouses? Being centrally positioned in Melvindale on Oakwood Blvd allows our delivery vans and immediate repair vehicles to respond with lightning speed to our surrounding neighborhoods.
              </p>
            </div>

            {/* Areas Table/Pill Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              {AREAS_SERVED.map((area, index) => (
                <div
                  key={index}
                  className={`p-3.5 rounded-2xl border transition-all ${
                    area.highlight
                      ? 'bg-slate-900 text-white border-slate-900 shadow-xl shadow-slate-200/50'
                      : 'bg-slate-50 border-slate-200 hover:border-primary-100'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <MapPin className={`w-4 h-4 shrink-0 ${area.highlight ? 'text-primary-300' : 'text-primary-600'}`} />
                    <h4 className="text-sm font-extrabold font-display leading-none">{area.name}</h4>
                  </div>
                  <p className={`text-[10px] uppercase font-sans tracking-wide leading-none ${area.highlight ? 'text-primary-200' : 'text-gray-400'}`}>
                    {area.driveTime}
                  </p>
                </div>
              ))}
            </div>

            {/* Help Note */}
            <p className="text-xs text-gray-500 font-sans italic">
              * Don't see your zip code listed? If you live anywhere in southern Wayne County, give us a call! We regularly extend our map for our repeat buyers.
            </p>
          </div>

          {/* Right Column Location Highlights */}
          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-3xl p-6 sm:p-8 space-y-6 shadow-sm">
            <div className="flex gap-4">
              <div className="w-12 h-12 bg-primary-100 border border-primary-200 text-primary-850 rounded-2xl flex shrink-0 items-center justify-center">
                <Navigation className="w-5 h-5 text-primary-600" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-primary-950 font-display">Convenient Showroom Hub</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  We are situated at <strong className="font-semibold text-gray-900">2463 Oakwood Blvd, Melvindale</strong>. Stop in today, meet our technicians, inspect our models, and verify quality grades before making decisions.
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-3 border-t border-slate-200">
              <div className="w-12 h-12 bg-success-50 border border-success-200 text-success-850 rounded-2xl flex shrink-0 items-center justify-center">
                <Compass className="w-5 h-5 text-success-700" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-primary-950 font-display">Fast Dispatch Diagnostics</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  Repair trucks leave our Melvindale depot fully pre-stocked with replacement water lines, solenoid sensors, thermostat fuses, and heater loops. That means we resolve repairs on the <strong className="font-semibold text-gray-900">first visit</strong>.
                </p>
              </div>
            </div>

            <div className="flex gap-4 pt-3 border-t border-slate-200">
              <div className="w-12 h-12 bg-primary-100 border border-primary-200 text-primary-850 rounded-2xl flex shrink-0 items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-600" />
              </div>
              <div className="space-y-1">
                <h3 className="text-base font-bold text-primary-950 font-display">Free Local Delivery &amp; Haul-away</h3>
                <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-sans">
                  For major appliances purchased in Melvindale and immediately bordering cities, we will deliver, install, level, and carry away your old heavy broken machine 100% free of charge!
                </p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
