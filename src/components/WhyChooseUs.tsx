import { ShieldCheck, Heart, Sparkles, Scale, RefreshCw } from 'lucide-react';

export default function WhyChooseUs() {
  const values = [
    {
      title: 'Our 5-Point Full Integrity Inspection',
      description: 'We don’t just paint over rust. Every appliance undergoes load-testing on the compressor, heating elements, drain pumps, cycle timers, and main motherboard.',
      icon: <ShieldCheck className="w-5 h-5 text-success-700" />,
      color: 'bg-success-50 border-success-200'
    },
    {
      title: 'Real Parts, Real Service Warranties',
      description: 'We back up both our appliance sales (up to 12 months showroom warranty) and our diagnostic repairs. If a part we replaced fails, we swap it for free—no excuses.',
      icon: <Sparkles className="w-5 h-5 text-primary-600" />,
      color: 'bg-primary-50 border-primary-200'
    },
    {
      title: 'Ethical Diagnostics (No Upsells)',
      description: 'If your compressor is blown on a 20-year-old machine, we’ll advise you NOT to repair it. We prioritize customer budget over transactional commissions.',
      icon: <Scale className="w-5 h-5 text-amber-600" />,
      color: 'bg-amber-50 border-amber-200'
    },
    {
      title: 'Hospital-Grade Steam Sanitization',
      description: 'Who wants to buy somebody else’s lint or food crumbs? Every single appliance is dry steam-sterilized, scrubbed, and completely deodorized inside & out.',
      icon: <RefreshCw className="w-5 h-5 text-primary-600 animate-spin-slow" />,
      color: 'bg-primary-100 border-primary-150'
    }
  ];

  return (
    <section id="why-us" className="py-16 md:py-24 bg-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main text header */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-105 text-primary-800 text-xs font-bold uppercase tracking-wider leading-none">
                The Star Difference
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight">
                Why Downriver Neighbors Choose Father &amp; Son Appliances
              </h2>
              <p className="text-gray-650 font-sans text-base">
                Big box retail stores look at you like an account number on a computer spreadsheet. Since 1981, we run our business on the strength of our handshakes and local reputation.
              </p>
            </div>

            {/* Quick check bullets comparison to big box */}
            <div className="space-y-3 bg-slate-50 p-6 rounded-3xl border border-slate-200 shadow-sm">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-primary-950">
                Better Than Retail / Competitors:
              </h4>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-600" />
                  <span>No delivery delays—we often deliver matching items on the <strong className="font-bold">same day</strong>.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-600" />
                  <span>We don’t use anonymous third-party delivery contractors—our family crew hooks everything up.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-600" />
                  <span>Transparent up-front repair pricing on major appliance repairs.</span>
                </li>
                <li className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-success-600" />
                  <span>Direct warranties backed up locally by developers who answer when you call.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Core values block cards */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {values.map((v, index) => (
              <div
                key={index}
                className="bg-white border border-slate-100 p-5 rounded-3xl shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-primary-200 hover:shadow-2xl transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border ${v.color}`}>
                    {v.icon}
                  </div>
                  <h3 className="text-base font-bold text-primary-950 font-display">
                    {v.title}
                  </h3>
                  <p className="text-xs text-gray-550 leading-relaxed">
                    {v.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
