import React from 'react';
import { Star, CheckCircle } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function ReviewMarquee() {
  // Duplicate the reviews array to ensure seamless infinite looping animation
  const duplicatedReviews = [...TESTIMONIALS, ...TESTIMONIALS, ...TESTIMONIALS];

  return (
    <div className="bg-slate-100/60 border-y border-slate-200/80 py-6 overflow-hidden relative select-none w-full">
      {/* Subtle overlay gradients for fade off on left and right edges */}
      <div className="absolute inset-y-0 left-0 w-16 sm:w-24 bg-gradient-to-r from-slate-50 to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 sm:w-24 bg-gradient-to-l from-slate-50 to-transparent z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          {/* Custom Google 'G' icon with colors */}
          <div className="bg-white w-7 h-7 rounded-lg border border-slate-200/80 shadow-xs flex items-center justify-center font-serif text-slate-800 font-extrabold text-xs">
            <span className="text-blue-600">G</span>
            <span className="text-red-500">o</span>
            <span className="text-amber-500">o</span>
            <span className="text-blue-600 font-bold">g</span>
            <span className="text-green-500">l</span>
            <span className="text-red-500">e</span>
          </div>
          <div>
            <h3 className="text-sm font-extrabold text-slate-900 tracking-tight leading-none">
              Real 5-Star Reviews from Melvindale & Downriver
            </h3>
            <p className="text-[10px] sm:text-xs text-slate-500 mt-1 font-medium font-sans">
              Recent verified customers share their genuine repair & delivery experiences
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1.5 self-start sm:self-center text-xs font-bold text-slate-700 bg-white/70 px-2.5 py-1 rounded-full border border-slate-200">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>100% Five-Star Track Record</span>
        </div>
      </div>

      <div className="flex overflow-hidden relative">
        <div className="animate-marquee gap-5 px-4">
          {duplicatedReviews.map((review, idx) => (
            <div
              key={`${review.id}-${idx}`}
              className="bg-white border border-slate-150 rounded-2xl p-4 shadow-sm w-[280px] sm:w-[350px] shrink-0 flex flex-col justify-between hover:border-primary-300 transition-colors duration-200 cursor-pointer text-left"
            >
              <div>
                {/* Stars and verified status */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <Star
                        key={s}
                        className="w-3.5 h-3.5 fill-amber-500 text-amber-500"
                      />
                    ))}
                  </div>
                  <span className="flex items-center gap-1 text-[9px] font-extrabold text-emerald-700 bg-emerald-50/80 px-2 py-0.5 rounded border border-emerald-100">
                    <CheckCircle className="w-2.5 h-2.5 text-emerald-600" />
                    Verified Buyer
                  </span>
                </div>

                {/* Review Text */}
                <p className="text-xs text-slate-600 line-clamp-3 leading-relaxed font-sans italic">
                  "{review.text}"
                </p>
              </div>

              {/* Author footer */}
              <div className="mt-3.5 pt-2.5 border-t border-slate-100 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-extrabold text-slate-900 leading-none">
                    {review.name}
                  </h4>
                  <span className="text-[9px] text-slate-400 mt-1 block">
                    {review.city} &bull; Neighbor
                  </span>
                </div>
                <span className="text-[9px] text-slate-400 font-semibold bg-slate-50 px-1.5 py-0.5 rounded border border-slate-100">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
