import { useState, useMemo, useEffect } from 'react';
import { Search, SlidersHorizontal, Info, CheckCircle2, ShieldAlert, BadgeHelp, Check } from 'lucide-react';
import { APPLIANCE_INVENTORY } from '../data';
import { ApplianceItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

export default function ApplianceCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedGrade, setSelectedGrade] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  
  // Appliance Modal Viewer state
  const [previewItem, setPreviewItem] = useState<ApplianceItem | null>(null);

  // Categories list
  const categories = [
    { id: 'all', name: 'All Inventory' },
    { id: 'refrigerators', name: 'Refrigerators' },
    { id: 'washers', name: 'Washers' },
    { id: 'dryers', name: 'Dryers' },
    { id: 'ranges', name: 'Ranges & Ovens' },
    { id: 'dishwashers', name: 'Dishwashers' },
    { id: 'sets', name: 'Laundry Sets' }
  ];

  const processedInventory = useMemo(() => {
    let list = [...APPLIANCE_INVENTORY];

    // Filter by Category
    if (selectedCategory !== 'all') {
      list = list.filter(item => item.category === selectedCategory);
    }

    // Filter by Grade
    if (selectedGrade !== 'all') {
      list = list.filter(item => item.grade === selectedGrade);
    }

    // Filter by Search Query
    if (searchQuery.trim() !== '') {
      const q = searchQuery.toLowerCase();
      list = list.filter(item => 
        item.name.toLowerCase().includes(q) || 
        item.brand.toLowerCase().includes(q) || 
        item.description.toLowerCase().includes(q) || 
        item.specs.some(s => s.toLowerCase().includes(q))
      );
    }

    // Sort list
    if (sortBy === 'price-asc') {
      list.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      list.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'grade') {
      const gradeOrder: Record<string, number> = { 'A+': 3, 'A': 2, 'B': 1 };
      list.sort((a, b) => (gradeOrder[b.grade] || 0) - (gradeOrder[a.grade] || 0));
    }

    return list;
  }, [selectedCategory, searchQuery, selectedGrade, sortBy]);

  const handleInquireNow = (item: ApplianceItem) => {
    // Scroll down to contact section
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

    // Emit event to auto-populate form
    const event = new CustomEvent('selectInventoryItem', { detail: item });
    window.dispatchEvent(event);
    
    // Close modal if open
    setPreviewItem(null);
  };

  return (
    <section id="inventory" className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Block */}
        <div className="text-center max-w-3xl mx-auto space-y-3 mb-12">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary-100 text-primary-800 text-xs font-bold font-sans uppercase tracking-wider">
            Real Inventory Showcase
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-extrabold text-primary-950 tracking-tight">
            Browse Our Local Showroom Inventory
          </h2>
          <p className="text-gray-650 font-sans">
            Our items sell fast! We update this catalog daily. Walk into our showroom or inquire online to lock in pricing and schedule local delivery.
          </p>
        </div>

        {/* Filters and Search Bar Container */}
        <div className="bg-slate-50 border border-slate-200 rounded-3xl p-4 sm:p-6 mb-8 shadow-sm">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
            
            {/* Search Input */}
            <div className="lg:col-span-4 relative">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search brands (GE, Maytag, Whirlpool)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-gray-200 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 rounded-xl text-sm font-sans placeholder-gray-400 focus:outline-none"
              />
            </div>

            {/* Selector Filters */}
            <div className="lg:col-span-8 flex flex-wrap sm:flex-nowrap gap-3">
              
              {/* Grade Filter */}
              <div className="flex-1 min-w-[125px] flex items-center bg-white border border-gray-200 rounded-xl px-3 py-1.5">
                <SlidersHorizontal className="text-gray-400 w-4 h-4 mr-2" />
                <div className="w-full">
                  <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold leading-none">Condition Grade</label>
                  <select
                    value={selectedGrade}
                    onChange={(e) => setSelectedGrade(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-gray-700 font-sans focus:outline-none border-none py-0.5 mt-0.5"
                  >
                    <option value="all">All Grades</option>
                    <option value="A+">A+ (Pristine / Like-New)</option>
                    <option value="A">A (Excellent Condition)</option>
                    <option value="B">B (Deep Discounted Scuffs)</option>
                  </select>
                </div>
              </div>

              {/* Sort Filter */}
              <div className="flex-1 min-w-[125px] flex items-center bg-white border border-gray-200 rounded-xl px-3 py-1.5">
                <SlidersHorizontal className="text-gray-400 w-4 h-4 mr-2" />
                <div className="w-full">
                  <label className="block text-[9px] uppercase tracking-wider text-gray-400 font-bold leading-none">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-gray-700 font-sans focus:outline-none border-none py-0.5 mt-0.5"
                  >
                    <option value="featured">Featured First</option>
                    <option value="price-asc">Price: Low to High</option>
                    <option value="price-desc">Price: High to Low</option>
                    <option value="grade">Grade: High-Rated First</option>
                  </select>
                </div>
              </div>

            </div>
          </div>

          {/* Quick Info Bar */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-1.5 mt-4 pt-4 border-t border-slate-200 text-xs text-gray-550 font-sans">
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-success-600" />
              <strong className="text-gray-700 font-bold">Grade A+:</strong> Brand new performance, flawless looks.
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-success-600" />
              <strong className="text-gray-700 font-bold">Grade A:</strong> Steam sanitized, minor pre-owned wear.
            </span>
            <span className="flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4 text-success-600" />
              <strong className="text-gray-700 font-bold">Grade B:</strong> Visual cosmetics (scratch &amp; dent) but checked 100%.
            </span>
          </div>
        </div>

        {/* Category Horizontal Buttons */}
        <div className="flex flex-wrap gap-2 mb-8 items-center justify-center font-sans">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4.5 py-2 rounded-full text-xs font-bold border cursor-pointer transition-all ${
                selectedCategory === cat.id
                  ? 'bg-primary-600 text-white border-primary-600 shadow-md shadow-primary-100'
                  : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Results Counter / Clear filters */}
        <div className="flex justify-between items-center mb-6 font-sans text-xs">
          <p className="text-gray-500 font-medium">
            Showing <span className="text-gray-900 font-bold">{processedInventory.length}</span> verified appliances
          </p>
          {(searchQuery !== '' || selectedGrade !== 'all' || selectedCategory !== 'all') && (
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('all');
                setSelectedGrade('all');
              }}
              className="text-primary-600 font-bold hover:text-primary-700 underline cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        {/* Main Grid View */}
        {processedInventory.length === 0 ? (
          <div className="text-center py-16 bg-slate-50 border border-slate-200 rounded-3xl p-8 font-sans max-w-lg mx-auto shadow-sm">
            <SlidersHorizontal className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-gray-900">No appliances match your criteria</h3>
            <p className="text-sm text-gray-550 mt-1 max-w-md mx-auto">
              We might have these items arriving in our truck today! Submit a custom request or contact Father &amp; Son directly to let us Source it for you.
            </p>
            <button
              onClick={() => handleInquireNow({ id: 'custom', name: 'Custom Sourced Appliance Request' } as ApplianceItem)}
              className="mt-5 inline-flex items-center gap-1 px-4 py-2 text-xs font-bold text-white bg-primary-600 hover:bg-primary-700 rounded-lg shadow-sm"
            >
              Request Custom Item
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 font-sans">
            {processedInventory.map((item) => (
              <div
                key={item.id}
                className="group bg-white rounded-3xl border border-slate-100 overflow-hidden shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:border-primary-200 transition-all flex flex-col h-full"
              >
                
                {/* Product Image Wrapper */}
                <div className="relative aspect-4/3 bg-gray-50 overflow-hidden cursor-pointer" onClick={() => setPreviewItem(item)}>
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    loading="lazy"
                  />
                  
                  {/* Category Pill Tag */}
                  <span className="absolute top-3 left-3 bg-white/95 backdrop-blur-md px-2.5 py-1 rounded-md text-[10px] font-extrabold text-primary-950 shadow-xs uppercase tracking-wider">
                    {item.brand}
                  </span>

                  {/* Condition badge / Grade overlay */}
                  <span className={`absolute top-3 right-3 px-2.5 py-1 rounded-md text-[10px] font-extrabold text-white shadow-xs ${
                    item.grade === 'A+' ? 'bg-success-700' : item.grade === 'A' ? 'bg-primary-600' : 'bg-amber-600'
                  }`}>
                    Graded {item.grade}
                  </span>

                  {/* Status Overlay ribbon */}
                  {item.status !== 'In Stock' && (
                    <div className="absolute inset-x-0 bottom-0 bg-primary-950/80 backdrop-blur-xs text-white text-center py-1.5 text-[10px] font-extrabold uppercase tracking-widest">
                      {item.status}
                    </div>
                  )}
                </div>

                {/* Card Info Body */}
                <div className="p-5 flex flex-col flex-grow">
                  <div className="space-y-1.5">
                    <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider leading-none">
                      {item.condition}
                    </p>
                    <h3
                      onClick={() => setPreviewItem(item)}
                      className="text-base font-extrabold text-primary-950 font-display leading-tight hover:text-primary-600 transition-colors line-clamp-2 cursor-pointer"
                    >
                      {item.name}
                    </h3>
                  </div>

                  {/* Highlight Specs */}
                  <div className="mt-4 space-y-1.5 text-xs text-gray-600 py-3 border-y border-gray-100 flex-grow">
                    {item.specs.slice(0, 3).map((spec, index) => (
                      <div key={index} className="flex gap-2 items-start leading-tight">
                        <Check className="w-4 h-4 text-success-600 shrink-0 mt-0.5" />
                        <span>{spec}</span>
                      </div>
                    ))}
                  </div>

                  {/* Pricing and Action */}
                  <div className="mt-4 pt-1 flex items-baseline justify-between">
                    <div className="flex flex-col">
                      <span className="text-xl font-extrabold text-primary-900 leading-none">
                        ${item.price}
                      </span>
                      {item.originalPrice && (
                        <span className="text-xs text-gray-400 font-medium line-through mt-1">
                          Reg. ${item.originalPrice}
                        </span>
                      )}
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-success-700 font-bold block uppercase leading-none">
                        WARRANTY
                      </span>
                      <span className="text-[10px] text-gray-500 font-medium mt-1 block">
                        Included
                      </span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mt-5">
                    <button
                      onClick={() => setPreviewItem(item)}
                      className="inline-flex items-center justify-center p-2.5 rounded-xl border border-gray-200 text-gray-600 hover:text-primary-600 hover:bg-gray-50 transition-colors text-xs font-bold leading-none cursor-pointer"
                    >
                      View Specs
                    </button>
                    <button
                      onClick={() => handleInquireNow(item)}
                      className="inline-flex items-center justify-center p-2.5 rounded-xl text-white bg-primary-600 hover:bg-primary-700 hover:shadow-md hover:shadow-primary-100 transition-all text-xs font-bold leading-none cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>

                </div>
              </div>
            ))}
          </div>
        )}

      </div>

      {/* Slide-In Side Drawer / Modal for Appliance inspection details */}
      <AnimatePresence>
        {previewItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 bg-gray-950/60 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          >
            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, y: 15 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.95, y: 15 }}
              className="bg-white rounded-3xl w-full max-w-4xl overflow-hidden shadow-2xl relative grid grid-cols-1 md:grid-cols-12 max-h-[90vh] md:max-h-[85vh]"
            >
              
              {/* Close Button right edge */}
              <button
                onClick={() => setPreviewItem(null)}
                className="absolute top-4 right-4 z-10 p-2 text-gray-400 bg-white/90 backdrop-blur-xs hover:bg-white hover:text-gray-900 border border-gray-150 rounded-full transition-colors focus:outline-none"
              >
                Close (✖)
              </button>

              {/* Left Column Graphic */}
              <div className="md:col-span-6 bg-gray-50 relative h-[250px] md:h-auto min-h-[250px]">
                <img
                  src={previewItem.image}
                  alt={previewItem.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-4 left-4 bg-primary-950/90 text-white px-3 py-1.5 rounded-md text-xs font-bold">
                  {previewItem.condition} &bull; Graded {previewItem.grade}
                </span>
              </div>

              {/* Right Column Specifications details */}
              <div className="md:col-span-6 p-6 sm:p-8 flex flex-col overflow-y-auto max-h-[calc(90vh-250px)] md:max-h-full font-sans">
                
                {/* Brand label */}
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-2 py-0.5 rounded-md bg-primary-50 border border-primary-200 text-primary-700 text-[10px] font-bold uppercase tracking-wider">
                    {previewItem.brand}
                  </span>
                  <span className="text-gray-400 text-xs">ID: {previewItem.id}</span>
                </div>

                <h3 className="text-xl sm:text-2xl font-display font-extrabold text-primary-950 mb-3 leading-tight">
                  {previewItem.name}
                </h3>

                {/* Rates */}
                <div className="flex items-baseline gap-3 mb-4">
                  <span className="text-2xl font-extrabold text-primary-900">${previewItem.price}</span>
                  {previewItem.originalPrice && (
                    <span className="text-sm text-gray-400 font-medium line-through">
                      Est. Retail: ${previewItem.originalPrice}
                    </span>
                  )}
                  <span className="text-xs text-success-700 bg-success-50 font-bold px-2.5 py-1 rounded-md border border-success-100 ml-auto leading-none">
                    Save {(100 - (previewItem.price / (previewItem.originalPrice || 2 * previewItem.price)) * 100).toFixed(0)}% Off
                  </span>
                </div>

                {/* Description info */}
                <p className="text-sm text-gray-600 mb-5 leading-relaxed bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                  {previewItem.description}
                </p>

                {/* Specifications list */}
                <div className="space-y-4 mb-6 flex-grow">
                  <div>
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-gray-500 mb-2">
                      Appliance Specifications
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                      {previewItem.specs.map((spec, i) => (
                        <div key={i} className="flex gap-2 items-start text-gray-700">
                          <Check className="w-4 h-4 text-success-600 shrink-0 mt-0.5" />
                          <span>{spec}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Warranty Block */}
                  <div className="p-3 bg-primary-50 rounded-xl border border-primary-100 flex items-start gap-2.5">
                    <SlidersHorizontal className="w-5 h-5 text-primary-600 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-primary-950 font-display">Showroom Warranty Included</h4>
                      <p className="text-[11px] text-primary-850 mt-0.5">{previewItem.warranty}</p>
                    </div>
                  </div>
                </div>

                {/* Buttons controls */}
                <div className="grid grid-cols-2 gap-3 pt-3 border-t border-gray-100">
                  <button
                    onClick={() => setPreviewItem(null)}
                    className="p-3 border border-gray-200 text-gray-600 hover:bg-gray-50 rounded-xl text-sm font-bold text-center cursor-pointer"
                  >
                    Close Specs
                  </button>
                  <button
                    onClick={() => handleInquireNow(previewItem)}
                    className="p-3 bg-primary-600 hover:bg-primary-700 text-white rounded-xl text-sm font-bold text-center hover:shadow-lg hover:shadow-primary-100 transition-all cursor-pointer animate-pulse"
                  >
                    Lock In Pre-Price
                  </button>
                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
