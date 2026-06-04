import { Heart, ShieldCheck, History, Landmark } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-16 md:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Photos Side */}
          <div className="lg:col-span-5 relative flex justify-center lg:justify-start">
            <div className="relative w-full max-w-sm sm:max-w-md aspect-5/6 rounded-3xl overflow-hidden shadow-xl shadow-slate-200/50 border-4 border-white bg-slate-100">
              <img
                src="https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80"
                alt="Smiling junior and senior family appliance repair experts standing proudly together in front of tools in local Michigan shop"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-transparent to-transparent" />
              
              {/* Overlay Stat Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md p-4 rounded-2xl shadow-lg border border-primary-100">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-primary-100 flex items-center justify-center text-primary-750">
                    <History className="w-5 h-5 text-primary-600" />
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-primary-950 font-display">Over 45 Years of Service</h4>
                    <p className="text-xs text-gray-550 font-sans">Serving Downriver families since 1981</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Copy Side */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold text-primary-600 uppercase tracking-widest block font-sans">
                Our Family Story
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight">
                Honest, Hand-Turned Service Handed Down From Father &amp; Son
              </h2>
            </div>

            <p className="text-gray-650 font-sans leading-relaxed">
              In 1981, we started with a single set of tools, a second-hand truck, and a simple promise:{' '}
              <strong className="text-gray-900 font-bold">
                treat every customer like family, charge standard honest prices, and never sell junk.
              </strong>{' '}
              Today, known across Melvindale, Taylor, and Dearborn as{' '}
              <span className="text-primary-700 font-semibold font-display">Star Father &amp; Son Appliances</span>, we have
              grown, but our core principles remain completely unchanged.
            </p>

            <p className="text-gray-650 font-sans leading-relaxed">
              When you call or walk into our showroom on Oakwood Blvd, you are speaking directly to owners who value
              their neighbors' trust and their brand's community legacy. We don't employ aggressive high-pressure salespeople or hide diagnostic charges in fine print.
            </p>

            {/* Feature points */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              
              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex shrink-0 items-center justify-center text-primary-600 shadow-sm border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-success-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-primary-950 font-display">The "Real Parts" Difference</h3>
                  <p className="text-xs text-gray-550 mt-1 font-sans">
                    We don't just clean products. We proactive replace suspect belts, gaskets, heater loops, and structural pumps.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex shrink-0 items-center justify-center text-primary-600 shadow-sm border border-slate-200">
                  <Heart className="w-5 h-5 text-primary-600 fill-primary-100" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-primary-950 font-display">Deeply Rooted Local</h3>
                  <p className="text-xs text-gray-550 mt-1 font-sans">
                    Supporting our community through charitable appliance handouts, school drives, and free senior delivery.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex shrink-0 items-center justify-center text-primary-600 shadow-sm border border-slate-200">
                  <Landmark className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-primary-950 font-display">Showroom Accountability</h3>
                  <p className="text-xs text-gray-550 mt-1 font-sans">
                    We test every unit on-site directly in front of you so you know exactly what grade product you are buying.
                  </p>
                </div>
              </div>

              <div className="flex gap-3">
                <div className="w-10 h-10 rounded-xl bg-white flex shrink-0 items-center justify-center text-primary-600 shadow-sm border border-slate-200">
                  <ShieldCheck className="w-5 h-5 text-primary-600" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-primary-950 font-display">No Confusing Scams</h3>
                  <p className="text-xs text-gray-550 mt-1 font-sans">
                    We tell you if repairing your broken washer is worth it, or if you should go with a certified used replacement instead.
                  </p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
