import React, { useState, useEffect } from 'react';
import { Star, CheckCircle, Quote, Plus, Loader2 } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function Testimonials() {
  const [reviews, setReviews] = useState<Testimonial[]>(TESTIMONIALS);
  const [showForm, setShowForm] = useState(false);
  
  // Form elements state
  const [name, setName] = useState('');
  const [city, setCity] = useState('Melvindale, MI');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    // Load reviews from localstorage if present
    const saved = localStorage.getItem('father_son_reviews');
    if (saved) {
      try {
        setReviews(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to load saved reviews", e);
      }
    }
  }, []);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() === '' || text.trim() === '') return;

    setIsSubmitting(true);
    
    setTimeout(() => {
      const newReview: Testimonial = {
        id: `local-rev-${Date.now()}`,
        name,
        city,
        rating,
        date: new Date().toISOString().split('T')[0],
        text,
        verified: true
      };

      const updated = [newReview, ...reviews];
      setReviews(updated);
      localStorage.setItem('father_son_reviews', JSON.stringify(updated));
      
      setIsSubmitting(false);
      setSuccess(true);
      
      // Reset form variables
      setName('');
      setText('');
      
      setTimeout(() => {
        setSuccess(false);
        setShowForm(false);
      }, 2000);
    }, 1200);
  };

  return (
    <section id="reviews" className="py-16 md:py-24 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
          <div className="space-y-3">
            <span className="text-xs font-bold text-primary-600 uppercase tracking-widest block font-sans">
              Customer Love
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight">
              Honest Feedback From Downriver Michigan Families
            </h2>
            <p className="text-gray-650 font-sans max-w-2xl text-sm">
              We work hard to earn every star. See why our neighbors keep referring their friends and relatives to Star Father &amp; Son Appliances.
            </p>
          </div>
          <button
            onClick={() => setShowForm(!showForm)}
            className="inline-flex items-center gap-1.5 px-4.5 py-3 rounded-xl bg-primary-600 hover:bg-primary-750 text-white font-sans font-bold text-xs shadow-md shadow-primary-100 cursor-pointer transition-all shrink-0"
          >
            {showForm ? 'Cancel Review' : 'Write a Review'}
            {!showForm && <Plus className="w-4 h-4" />}
          </button>
        </div>

        {/* Dynamic Expandable Review Portal */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="bg-white border border-gray-150 rounded-2xl p-6 mb-10 max-w-xl mx-auto shadow-md overflow-hidden font-sans"
            >
              <h3 className="text-lg font-bold text-primary-950 font-display mb-4">
                Thank you for supporting our local business!
              </h3>

              {success ? (
                <div className="text-center py-8 space-y-2">
                  <div className="w-12 h-12 bg-success-50 rounded-full flex items-center justify-center mx-auto text-success-600">
                    <CheckCircle className="w-6 h-6" />
                  </div>
                  <h4 className="text-sm font-bold text-gray-900 font-display">Review Added successfully!</h4>
                  <p className="text-xs text-gray-500">Your genuine review is now active live in our inventory showcase list.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4 text-sm text-gray-700">
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Your Name</label>
                      <input
                        type="text"
                        required
                        placeholder="John D."
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:border-primary-500 focus:outline-none rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-600 mb-1">Your City Location</label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:border-primary-500 focus:outline-none rounded-lg text-xs font-medium"
                      >
                        <option value="Melvindale, MI">Melvindale, MI</option>
                        <option value="Dearborn, MI">Dearborn, MI</option>
                        <option value="Allen Park, MI">Allen Park, MI</option>
                        <option value="Taylor, MI">Taylor, MI</option>
                        <option value="Southgate, MI">Southgate, MI</option>
                        <option value="Wyandotte, MI">Wyandotte, MI</option>
                        <option value="Detroit, MI">Detroit, MI</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1.5 flex items-center gap-1.5">
                      Rating Selection: 
                      <span className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <button
                            key={s}
                            type="button"
                            onClick={() => setRating(s)}
                            className="p-0.5 hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Star className={`w-4.5 h-4.5 ${s <= rating ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} />
                          </button>
                        ))}
                      </span>
                    </label>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-gray-600 mb-1">Your Feedback Experience</label>
                    <textarea
                      required
                      rows={3}
                      placeholder="Share your honest thoughts about our repair speed, technician manners, appliance inventory value, or delivery team..."
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      className="w-full p-2.5 bg-gray-50 border border-gray-200 focus:border-primary-500 focus:outline-none rounded-lg text-xs placeholder-gray-400"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full p-3 bg-primary-600 hover:bg-primary-700 text-white font-bold rounded-lg text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4.5 h-4.5 animate-spin" />
                        Saving feedback securely...
                      </>
                    ) : (
                      'Publish Feedback live'
                    )}
                  </button>

                </form>
              )}

            </motion.div>
          )}
        </AnimatePresence>

        {/* Grid List of Reviews */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start font-sans">
          {reviews.map((el) => (
            <div
              key={el.id}
              className="bg-white border border-slate-100 rounded-3xl p-6 shadow-xl shadow-slate-200/50 flex flex-col justify-between hover:border-primary-200 hover:shadow-2xl transition-all duration-350 relative min-h-[180px]"
            >
              <div className="space-y-4">
                
                {/* Header Rating stars / Verified check */}
                <div className="flex justify-between items-center">
                  <div className="flex gap-0.5">
                    {[1, 2, 3, 4, 5].map((val) => (
                      <Star
                        key={val}
                        className={`w-4 h-4 ${
                          val <= el.rating ? 'fill-amber-500 text-amber-500' : 'text-gray-200'
                        }`}
                      />
                    ))}
                  </div>
                  {el.verified && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-bold text-success-700 uppercase tracking-wider bg-success-50 border border-success-100 rounded px-2 py-0.5">
                      <CheckCircle className="w-3 h-3 text-success-600" />
                      Verified Local Buyer
                    </span>
                  )}
                </div>

                {/* Quote Text */}
                <p className="text-xs sm:text-sm text-gray-650 leading-relaxed font-sans line-clamp-4 italic">
                  "{el.text}"
                </p>

              </div>

              {/* Author Footer */}
              <div className="mt-5 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div>
                  <h4 className="text-sm font-bold text-primary-950 font-display leading-none">
                    {el.name}
                  </h4>
                  <span className="text-[10px] text-gray-400 block mt-1 font-sans">
                    {el.city} &bull; Neighbor
                  </span>
                </div>
                <span className="text-[10px] text-gray-400 font-medium">
                  {el.date}
                </span>
              </div>

              {/* Floating Quote graphic */}
              <Quote className="absolute right-6 top-10 pointer-events-none opacity-5 text-gray-800 w-12 h-12" />

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
