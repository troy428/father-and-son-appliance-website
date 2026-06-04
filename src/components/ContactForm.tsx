import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, MapPin, CheckCircle, Ticket, Hammer, ShoppingCart, User, Send, ChevronRight, Sparkles, Loader2, Calendar } from 'lucide-react';
import { ApplianceItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState<'Sales' | 'Repair'>('Sales');
  
  // Form input states
  const [selectedAppliance, setSelectedAppliance] = useState<ApplianceItem | null>(null);
  const [applianceCategory, setApplianceCategory] = useState('refrigerators');
  const [brandPreference, setBrandPreference] = useState('');
  const [issueDescription, setIssueDescription] = useState('');
  
  // Personal Details states
  const [fullName, setFullName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [emailAddress, setEmailAddress] = useState('');
  const [cityLocation, setCityLocation] = useState('Melvindale');
  const [preferredDate, setPreferredDate] = useState('');

  // Submission control
  const [submitting, setSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [ticketId, setTicketId] = useState('');

  useEffect(() => {
    // Listen to custom event when someone selects an appliance to inquire
    const handleInquiryItem = (e: Event) => {
      const customEvent = e as CustomEvent<ApplianceItem>;
      if (customEvent.detail) {
        setSelectedAppliance(customEvent.detail);
        setServiceType('Sales');
        setStep(2); // take them straight to details step
      }
    };

    // Listen to custom event to change service category
    const handleFormType = (e: Event) => {
      const customEvent = e as CustomEvent<string>;
      if (customEvent.detail) {
        setServiceType(customEvent.detail === 'Repair' ? 'Repair' : 'Sales');
        setStep(2);
      }
    };

    window.addEventListener('selectInventoryItem', handleInquiryItem);
    window.addEventListener('setFormType', handleFormType);

    return () => {
      window.removeEventListener('selectInventoryItem', handleInquiryItem);
      window.removeEventListener('setFormType', handleFormType);
    };
  }, []);

  const handleNextStep = () => {
    if (step < 3) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleFormSubmission = (e: React.FormEvent) => {
    e.preventDefault();
    if (fullName.trim() === '' || phoneNumber.trim() === '') return;

    setSubmitting(true);

    // Simulate reliable CRM backend persistence
    setTimeout(() => {
      setSubmitting(false);
      setSubmissionSuccess(true);
      setTicketId(`TS-${Math.floor(100000 + Math.random() * 900000)}`);
    }, 1800);
  };

  const resetForm = () => {
    setStep(1);
    setSelectedAppliance(null);
    setIssueDescription('');
    setFullName('');
    setPhoneNumber('');
    setEmailAddress('');
    setPreferredDate('');
    setSubmissionSuccess(false);
  };

  return (
    <section id="contact" className="py-16 md:py-24 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Block */}
        <div className="text-center max-w-2xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-primary-100 text-primary-800 text-xs font-bold uppercase tracking-wider leading-none">
            Get Connected
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight">
            Contact Father &amp; Son Today
          </h2>
          <p className="text-gray-650 font-sans text-sm">
            Ready to secure a lower appliance rate or schedule a certified repair tech? Submit the wizard below or call our staff directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch font-sans">
          
          {/* Left Column Dynamic Ticket Wizard Form */}
          <div className="lg:col-span-7 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 shadow-xl shadow-slate-200/50 flex flex-col justify-between">
            <div>
              
              {/* Step indicator header */}
              {!submissionSuccess && (
                <div className="flex items-center justify-between pb-4 border-b border-gray-100 mb-6 text-xs text-gray-400 font-bold">
                  <div className="flex items-center gap-1">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center border text-xs ${
                      step >= 1 ? 'bg-primary-650 text-white border-primary-650' : 'border-gray-200'
                    }`}>
                      1
                    </span>
                    <span className={step >= 1 ? 'text-primary-700' : 'text-gray-400'}>Goal Choice</span>
                  </div>
                  <div className="w-10 h-0.5 bg-gray-100" />
                  <div className="flex items-center gap-1">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center border text-xs ${
                      step >= 2 ? 'bg-primary-650 text-white border-primary-650' : 'border-gray-200'
                    }`}>
                      2
                    </span>
                    <span className={step >= 2 ? 'text-primary-700' : 'text-gray-400'}>Details Details</span>
                  </div>
                  <div className="w-10 h-0.5 bg-gray-100" />
                  <div className="flex items-center gap-1">
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center border text-xs ${
                      step >= 3 ? 'bg-primary-650 text-white border-primary-650' : 'border-gray-200'
                    }`}>
                      3
                    </span>
                    <span className={step >= 3 ? 'text-primary-700' : 'text-gray-400'}>Your Coordinates</span>
                  </div>
                </div>
              )}

              {/* Wizard Content Blocks */}
              <AnimatePresence mode="wait">
                {submissionSuccess ? (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="text-center py-8 space-y-5"
                  >
                    <div className="w-14 h-14 bg-success-50 rounded-full flex items-center justify-center mx-auto text-success-600 border border-success-200">
                      <CheckCircle className="w-8 h-8" />
                    </div>
                    
                    <div className="space-y-1">
                      <h3 className="text-xl font-bold font-display text-gray-900">Your Action Ticket is Active!</h3>
                      <p className="text-xs text-gray-550 max-w-sm mx-auto">
                        We loaded your request into our local dispatcher. Owner Mark or his son will call or text your number in under 2 hours.
                      </p>
                    </div>

                    <div className="p-4 bg-slate-50 border border-slate-200 rounded-2xl inline-block max-w-xs mx-auto text-left space-y-2 shadow-sm">
                      <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-wider">
                        <span>Michigan Local Dispatch</span>
                        <span>CONFIRMED</span>
                      </div>
                      <div className="flex items-center gap-2 text-primary-950 font-extrabold font-mono text-sm border-t border-gray-200 pt-2">
                        <Ticket className="w-4 h-4 text-primary-600" />
                        <span>{ticketId}</span>
                      </div>
                      <p className="text-[11px] text-gray-500 leading-tight">
                        Requested Type: <strong className="font-semibold text-gray-750">{serviceType === 'Sales' ?'Appliance Showroom Purchase' : 'Emergency Repair Call'}</strong>
                      </p>
                      {preferredDate && (
                        <p className="text-[11px] text-gray-550">
                          Target Slot: <span className="font-bold">{preferredDate}</span>
                        </p>
                      )}
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={resetForm}
                        className="text-xs font-bold text-primary-600 hover:text-primary-700 underline cursor-pointer"
                      >
                        Submit another task or catalog inquiry
                      </button>
                    </div>

                  </motion.div>
                ) : (
                  <form onSubmit={handleFormSubmission} className="space-y-6">
                    
                    {/* STEP 1: Select Type */}
                    {step === 1 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <h3 className="text-base font-extrabold text-primary-950 font-display">
                          What can Father &amp; Son help you with today?
                        </h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          
                          <div
                            onClick={() => setServiceType('Sales')}
                            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between h-[135px] ${
                              serviceType === 'Sales'
                                ? 'bg-primary-50 border-primary-600 ring-2 ring-primary-100'
                                : 'bg-white border-gray-150 hover:border-gray-300'
                            }`}
                          >
                            <ShoppingCart className={`w-6 h-6 ${serviceType === 'Sales' ? 'text-primary-600' : 'text-gray-450'}`} />
                            <div>
                              <h4 className="font-bold text-sm text-primary-950 font-display">Buy Showroom Appliance</h4>
                              <p className="text-[10px] text-gray-500 mt-1">Refurbished / Scratch &amp; Dent at 40-70% off with warranty.</p>
                            </div>
                          </div>

                          <div
                            onClick={() => setServiceType('Repair')}
                            className={`p-5 rounded-2xl border-2 cursor-pointer transition-all flex flex-col justify-between h-[135px] ${
                              serviceType === 'Repair'
                                ? 'bg-primary-50 border-primary-600 ring-2 ring-primary-101'
                                : 'bg-white border-gray-150 hover:border-gray-300'
                            }`}
                          >
                            <Hammer className={`w-6 h-6 ${serviceType === 'Repair' ? 'text-primary-600' : 'text-gray-450'}`} />
                            <div>
                              <h4 className="font-bold text-sm text-primary-950 font-display">Schedule Repair Repair</h4>
                              <p className="text-[10px] text-gray-500 mt-1">Diagnostics, compressor maintenance, leak repairs, same-day.</p>
                            </div>
                          </div>

                        </div>
                        <div className="pt-4 flex justify-end">
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex items-center gap-1 px-5 py-3 text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 hover:shadow-xs rounded-xl cursor-pointer"
                          >
                            Continue
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 2: Goal Details selection */}
                    {step === 2 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <h3 className="text-base font-extrabold text-primary-950 font-display">
                          {serviceType === 'Sales' ? 'Tell us what appliance you need' : 'Help us diagnose the issue'}
                        </h3>

                        {serviceType === 'Sales' ? (
                          <div className="space-y-4">
                            {selectedAppliance ? (
                              <div className="p-3 bg-primary-50 rounded-xl border border-primary-150 flex items-center justify-between">
                                <div className="text-xs">
                                  <p className="text-gray-500 font-semibold uppercase tracking-wider text-[9px]">Selected Showroom Item:</p>
                                  <p className="font-extrabold text-primary-950 font-display leading-tight">{selectedAppliance.name}</p>
                                  <p className="text-[10px] text-primary-700 mt-0.5">Price: ${selectedAppliance.price} / ID: {selectedAppliance.id}</p>
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setSelectedAppliance(null)}
                                  className="text-[10px] font-bold text-amber-700 bg-amber-50 hover:bg-amber-100 px-2 py-1 rounded"
                                >
                                  Clear choice
                                </button>
                              </div>
                            ) : (
                              <div className="grid grid-cols-2 gap-3 text-xs">
                                <div>
                                  <label className="block font-bold text-gray-600 mb-1">Appliance Type</label>
                                  <select
                                    value={applianceCategory}
                                    onChange={(e) => setApplianceCategory(e.target.value)}
                                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                                  >
                                    <option value="refrigerators">Refrigerators</option>
                                    <option value="washers">Washers</option>
                                    <option value="dryers">Dryers</option>
                                    <option value="ranges">Ranges / Stoves</option>
                                    <option value="dishwashers">Dishwashers</option>
                                    <option value="sets">Matching Laundry Sets</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block font-bold text-gray-600 mb-1">Brand Preference</label>
                                  <input
                                    type="text"
                                    placeholder="Whirlpool, GE, LG, or Any..."
                                    value={brandPreference}
                                    onChange={(e) => setBrandPreference(e.target.value)}
                                    className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                                  />
                                </div>
                              </div>
                            )}

                            <div>
                              <label className="block text-xs font-bold text-gray-600 mb-1">Custom specs, configuration options, or requests (Optional)</label>
                              <textarea
                                rows={2}
                                value={issueDescription}
                                onChange={(e) => setIssueDescription(e.target.value)}
                                placeholder="E.g. Ice dispenser required, depth restrictions, stainless steel look..."
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none"
                              />
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div className="grid grid-cols-2 gap-3 text-xs">
                              <div>
                                <label className="block font-bold text-gray-600 mb-1">Broken Appliance Category</label>
                                <select
                                  value={applianceCategory}
                                  onChange={(e) => setApplianceCategory(e.target.value)}
                                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                                >
                                  <option value="refrigerators">Refrigerator / Freezer</option>
                                  <option value="washers">Washing Machine</option>
                                  <option value="dryers">Dryer Vent / Heater</option>
                                  <option value="ranges">Range / Oven Cooktop</option>
                                  <option value="dishwashers">Dishwasher</option>
                                </select>
                              </div>
                              <div>
                                <label className="block font-bold text-gray-600 mb-1">Appliance Brand</label>
                                <input
                                  type="text"
                                  placeholder="E.g., Maytag, Samsung..."
                                  value={brandPreference}
                                  onChange={(e) => setBrandPreference(e.target.value)}
                                  className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block text-xs font-bold text-gray-600 mb-1">Describe what’s happening</label>
                              <textarea
                                required
                                rows={2.5}
                                value={issueDescription}
                                onChange={(e) => setIssueDescription(e.target.value)}
                                placeholder="E.g. Dishwasher is humming but not draining/refrigerator won't maintain cold temp..."
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg text-xs focus:outline-none"
                              />
                            </div>
                          </div>
                        )}

                        <div className="pt-4 flex justify-between">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="px-4.5 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold"
                          >
                            Back
                          </button>
                          <button
                            type="button"
                            onClick={handleNextStep}
                            className="inline-flex items-center gap-1 px-5 py-3 text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 hover:shadow-xs rounded-xl cursor-pointer"
                          >
                            Continue
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3: Contact and schedule dates */}
                    {step === 3 && (
                      <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-4"
                      >
                        <h3 className="text-base font-extrabold text-primary-950 font-display">
                          Where and who should we contact?
                        </h3>

                        <div className="space-y-3.5 text-xs">
                          <div>
                            <label className="block font-bold text-gray-600 mb-1">Your Full Name</label>
                            <div className="relative">
                              <User className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
                              <input
                                type="text"
                                required
                                placeholder="Johnathon Smith"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                className="w-full pl-10 pr-3 p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                              />
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block font-bold text-gray-600 mb-1">Phone Number (Call / Text)</label>
                              <div className="relative">
                                <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-4.5 h-4.5" />
                                <input
                                  type="tel"
                                  required
                                  placeholder="(313) 555-0199"
                                  value={phoneNumber}
                                  onChange={(e) => setPhoneNumber(e.target.value)}
                                  className="w-full pl-10 pr-3 p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                                />
                              </div>
                            </div>
                            <div>
                              <label className="block font-bold text-gray-600 mb-1">City Location</label>
                              <select
                                value={cityLocation}
                                onChange={(e) => setCityLocation(e.target.value)}
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none font-medium text-gray-700"
                              >
                                <option value="Melvindale">Melvindale, MI</option>
                                <option value="Dearborn">Dearborn, MI</option>
                                <option value="Allen Park">Allen Park, MI</option>
                                <option value="Taylor">Taylor, MI</option>
                                <option value="Southgate">Southgate, MI</option>
                                <option value="Lincoln Park">Lincoln Park, MI</option>
                                <option value="Detroit">Detroit, MI</option>
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div>
                              <label className="block font-bold text-gray-600 mb-1">Email Address</label>
                              <input
                                type="email"
                                placeholder="jsmith@gmail.com"
                                value={emailAddress}
                                onChange={(e) => setEmailAddress(e.target.value)}
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none"
                              />
                            </div>
                            <div>
                              <label className="block font-bold text-gray-600 mb-1 flex items-center gap-1">
                                <Calendar className="w-4 h-4 text-primary-600" />
                                Preferred Date
                              </label>
                              <input
                                type="date"
                                required
                                value={preferredDate}
                                onChange={(e) => setPreferredDate(e.target.value)}
                                className="w-full p-2.5 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none font-medium"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Interactive Estimate Helper */}
                        <div className="p-3 bg-primary-50 rounded-xl border border-primary-100 flex items-start gap-2.5 mt-2">
                          <Sparkles className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                          <div>
                            <h4 className="text-xs font-bold text-primary-950 font-display">Est. Dispatch Details</h4>
                            <p className="text-[11px] text-gray-550 mt-0.5 leading-relaxed">
                              {serviceType === 'Repair' 
                                ? 'Diagnostic service call is $65. We credit 100% of this fee back toward your eventual repair cost if you choose to fix' 
                                : 'Showroom items include complimentary delivery and haul-away inside bordering zips.'}
                            </p>
                          </div>
                        </div>

                        <div className="pt-4 flex justify-between">
                          <button
                            type="button"
                            onClick={handlePrevStep}
                            className="px-4.5 py-2.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 text-xs font-bold"
                          >
                            Back
                          </button>
                          <button
                            type="submit"
                            disabled={submitting}
                            className="inline-flex items-center gap-2 px-6 py-3 text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 hover:shadow-md hover:shadow-primary-100 rounded-xl cursor-pointer"
                          >
                            {submitting ? (
                              <>
                                <Loader2 className="w-4.5 h-4.5 animate-spin" />
                                Processing Ticket...
                              </>
                            ) : (
                              <>
                                <span>Get Free Booking Call</span>
                                <Send className="w-4.5 h-4.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </motion.div>
                    )}

                  </form>
                )}
              </AnimatePresence>

            </div>
          </div>

          {/* Right Column Physical Map Embed / Directory Information */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            
            {/* Showroom Map frame container */}
            <div className="bg-white rounded-3xl border border-slate-101 p-4 shadow-xl shadow-slate-200/50 flex-grow flex flex-col">
              <h3 className="text-sm font-bold text-primary-950 font-display mb-3 flex items-center gap-1.5">
                <MapPin className="w-4.5 h-4.5 text-primary-600 fill-primary-50" />
                <span>Visit Our Melvindale Showroom</span>
              </h3>
              
              {/* Maps Frame */}
              <div className="w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border border-slate-150 relative bg-gray-100">
                <iframe
                  title="Father and Son Appliance showroom map location on Oakwood Blvd"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2955.5186851214!2d-83.1818274d!3d42.279313!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x883b33da985a97dd%3A0xe54e83fdf89b97b0!2s2463%20Oakwood%20Blvd%2C%20Melvindale%2C%20MI%2048122!5e0!3m2!1sen!2sus!4v1717520000000"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="rounded-2xl"
                />
              </div>

              <div className="pt-4 text-xs space-y-2 text-gray-550">
                <p className="flex items-center gap-2">
                  <strong className="font-bold text-gray-700">Showroom Address:</strong>
                  <span>2463 Oakwood Blvd, Melvindale, MI 48122</span>
                </p>
                <p className="flex items-center gap-2">
                  <strong className="font-bold text-gray-700">Telephone Contact:</strong>
                  <a href="tel:3133823888" className="text-primary-600 font-semibold underline">(313) 382-3888</a>
                </p>
                <p className="flex items-center gap-1">
                  <strong className="font-bold text-gray-700">Directions:</strong>
                  <span>Located centrally on Oakwood Blvd near Allen Rd &amp; I-94. Easy access with free front lane parking!</span>
                </p>
              </div>
            </div>

            {/* Quick trust notes badges */}
            <div className="bg-primary-950 text-white rounded-3xl p-6 space-y-4 shadow-sm">
              <h4 className="text-xs font-extrabold uppercase tracking-widest text-primary-200">
                Contact Office Hours:
              </h4>
              
              <div className="space-y-2 text-xs font-sans text-primary-100">
                <div className="flex justify-between border-b border-primary-900 pb-1.5">
                  <span>Monday - Friday</span>
                  <span className="font-bold">9:00 AM - 6:00 PM</span>
                </div>
                <div className="flex justify-between border-b border-primary-900 pb-1.5">
                  <span>Saturday Showroom Hours</span>
                  <span className="font-bold">9:00 AM - 5:00 PM</span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday Showroom Closed</span>
                  <span className="text-amber-500 font-bold">Closed</span>
                </div>
              </div>

              <p className="text-[11px] text-primary-300 font-light italic leading-relaxed pt-2">
                * Note: Booking requests submitted outside of these hours will be handled immediately the following business morning. Emergency phone dispatch remains open.
              </p>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
