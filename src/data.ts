import { ApplianceItem, Testimonial, Service, Area } from './types';

export const APPLIANCE_INVENTORY: ApplianceItem[] = [
  {
    id: 'ref-001',
    name: 'Whirlpool Stainless Steel French Door Refrigerator',
    category: 'refrigerators',
    brand: 'Whirlpool',
    price: 899,
    originalPrice: 1999,
    status: 'In Stock',
    condition: 'Refurbished',
    grade: 'A+',
    image: 'https://images.unsplash.com/photo-1571175487738-f156470aa526?auto=format&fit=crop&w=800&q=80',
    description: 'Beautiful 25 cu. ft. capacity French Door Refrigerator with filtered water dispenser and spacious bottom freezer. Fully steam-cleaned, sterilized, and fitted with brand-new door gaskets.',
    specs: ['25 Cu. Ft. Capacity', 'Filtered Exterior Water/Ice', 'LED Spill-Proof Glass Shelves', 'Fingerprint Resistant Stainless Steel'],
    warranty: '90-Day Full Parts & Labor Warranty Included'
  },
  {
    id: 'set-001',
    name: 'Samsung Heavy-Duty HE Front-Load Washer & Electric Dryer Set',
    category: 'sets',
    brand: 'Samsung',
    price: 950,
    originalPrice: 2198,
    status: 'In Stock',
    condition: 'Certified Pre-Owned',
    grade: 'A',
    image: 'https://images.unsplash.com/photo-1610557892470-7661873f70d9?auto=format&fit=crop&w=800&q=80',
    description: 'High-efficiency matching front-load laundry pair. Washer features steam sanitize circle, and dryer delivers custom moisture-sensing cycles. Completely serviced with fresh drive belt and drum rollers.',
    specs: ['4.5 Cu. Ft. Washer / 7.5 Cu. Ft. Dryer', 'VRT Plus Vibration Reduction', 'Smart Moisture Sensing Technology', 'Stackable design configuration'],
    warranty: '180-Day Comprehensive Warranty Included'
  },
  {
    id: 'wash-001',
    name: 'Maytag Commercial Grade Top-Load Washer',
    category: 'washers',
    brand: 'Maytag',
    price: 499,
    originalPrice: 899,
    status: 'In Stock',
    condition: 'Refurbished',
    grade: 'A',
    image: 'https://images.unsplash.com/photo-1545173168-9f1947eebd01?auto=format&fit=crop&w=800&q=80',
    description: 'The absolute gold standard for reliability. Features an ultra-durable heavy-duty motor, legendary dual-action agitator, and classic analog controls. Re-calibrated, tested, and ready for another 15 years of heavy laundry.',
    specs: ['Dual-Action Spiral Agitator', 'Commercial Grade Drive Motor', 'Deep Fill Extra Water Option', 'Reinforced Heavy Gauge Steel Cabinet'],
    warranty: '1-Year Limited Motor Warranty'
  },
  {
    id: 'dry-001',
    name: 'GE Heavy-Duty Large Capacity Gas Dryer',
    category: 'dryers',
    brand: 'GE',
    price: 380,
    originalPrice: 749,
    status: 'In Stock',
    condition: 'Refurbished',
    grade: 'A',
    image: 'https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?auto=format&fit=crop&w=800&q=80',
    description: 'Super-capacity GE Gas Dryer with Auto-Dry technology that monitors clothes temperature to prevent over-drying. Cleaned of all internal lint build-up and fully safety-tested with new thermal fuses.',
    specs: ['7.2 Cu. Ft. Duradrum Interior', '4 Heat Selections', 'Aluminized Steel Drum', 'Reversible Door Orientation'],
    warranty: '90-Day Parts & Labor Warranty Included'
  },
  {
    id: 'ran-001',
    name: 'Frigidaire Gallery Slide-In Gas Range Convection Stove',
    category: 'ranges',
    brand: 'Frigidaire',
    price: 549,
    originalPrice: 1349,
    status: 'Pending Sale',
    condition: 'Scratch & Dent',
    grade: 'B',
    image: 'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80',
    description: 'Beautiful slide-in gas stove with continuous corner-to-corner grates and heavy metal dials. Left side has minor cosmetic scuff marks (scratch & dent discount applied, fully invisible once installed in regular cabinets). Oven heated and recalibrated.',
    specs: ['5 Gas Burners with 17k BTU Power', 'True Convection Quick-Bake mode', 'Self-Cleaning Steam cycles', 'Continuous Cast Iron Grates'],
    warranty: '90-Day Full Appliance Guarantee'
  },
  {
    id: 'dish-001',
    name: 'Bosch 800 Series Super Quiet Stainless Steel Dishwasher',
    category: 'dishwashers',
    brand: 'Bosch',
    price: 450,
    originalPrice: 1149,
    status: 'In Stock',
    condition: 'Certified Pre-Owned',
    grade: 'A+',
    image: 'https://images.unsplash.com/photo-1581622558663-b2e33377dfb2?auto=format&fit=crop&w=800&q=80',
    description: 'Whisper-quiet (42dBA) high-end Bosch dishwasher. Features flexible 3rd rack, premium stainless steel interior tub, and leak protection sensors. Completely inspected, scale-flushed, and running perfectly.',
    specs: ['42 dBA Whisper-Quiet Performance', 'PrecisionWash Smart Spray Arms', 'Genuine Stainless Steel Tub', 'MyWay Flexible 3rd Loading Rack'],
    warranty: '90-Day Full Parts & Labor Warranty Included'
  },
  {
    id: 'ref-002',
    name: 'LG Smart Wi-Fi InstaView Door-in-Door Refrigerator',
    category: 'refrigerators',
    brand: 'LG',
    price: 1199,
    originalPrice: 2899,
    status: 'Coming Soon',
    condition: 'Refurbished',
    grade: 'A',
    image: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80',
    description: 'Gorgeous modern smart refrigerator. Knock twice to see inside without letting cold air escape. Beautiful showcase glass door. Fitted with LG’s updated linear compressor and full motherboard diagnostics.',
    specs: ['InstaView Glass Knock Door', 'Dual Ice Maker with Craft Ice', 'ThinQ Smart Diagnostics Integrated', 'Slim SpacePlus Door Ice System'],
    warranty: '180-Day Compressor and Parts Guarantee'
  },
  {
    id: 'set-002',
    name: 'GE Profile Premium Steam Wash & Dry Laundry Center',
    category: 'sets',
    brand: 'GE',
    price: 1100,
    originalPrice: 2499,
    status: 'In Stock',
    condition: 'Certified Pre-Owned',
    grade: 'A+',
    image: 'https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&w=800&q=80',
    description: 'A match made in heaven. Super-clean high-capacity matching set. Features direct drive motor and steam wrinkles removers in both units. Cleaned, safety-checked, and thoroughly certified by our senior techs.',
    specs: ['SmartDispense Bulk Detergent System', 'Sanitize with Oxi Washer Cycle', 'Steam Refresh & Odor Removal Dryer', 'UltraFresh Vent System with Microban'],
    warranty: '1-Year Major Components Warranty'
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'rev-001',
    name: 'Shukri Yahya',
    city: 'Melvindale, MI',
    rating: 5,
    date: '4 months ago',
    text: 'I had an excellent experience with Father & Son Appliance. Yasser came to my home to repair my washing machine and provided outstanding service. He was punctual, professional, and very knowledgeable. The issue was diagnosed accurately and resolved quickly.',
    verified: true
  },
  {
    id: 'rev-002',
    name: 'Nizar Alrouhi',
    city: 'Melvindale, MI',
    rating: 5,
    date: '3 months ago',
    text: 'I’ve dealt with Father & Son’s Appliances on multiple occasions to fix my washer and refrigerator, and they’ve been consistently excellent. They are honest, dependable, and highly knowledgeable in their work. They take the time to explain the issue, offer fair pricing, and get the job done right. I trust their service and confidently give them a five-star rating. I often go here to replace affordable, working clean appliances. They always treat me right when I go here thank you father and sons again for the nice electric dryer and the prompt delivery.',
    verified: true
  },
  {
    id: 'rev-003',
    name: 'Yusuf Hussain',
    city: 'Melvindale, MI',
    rating: 5,
    date: 'Edited a day ago',
    text: 'Had them come out for a repair and they handled it quick. Highly recommend for appliance repair!',
    verified: true
  },
  {
    id: 'rev-004',
    name: 'Troy Puste',
    city: 'Melvindale, MI',
    rating: 5,
    date: 'Edited a day ago',
    text: 'Got a refrigerator delivered and the whole process was smooth from start to finish. They showed up on time, handled everything carefully, and made sure it was set up right before leaving. Professional, respectful, and easy to deal with. Definitely recommend them if you want things done right!',
    verified: true
  },
  {
    id: 'rev-005',
    name: 'Troy Puste (Store Purchase)',
    city: 'Downriver, MI',
    rating: 5,
    date: '4 days ago',
    text: 'Absolutely outstanding service- phenomenal company. Was very honest and transparent. I’ve stopped by multiple shops. He was the best, they provide a warranty, and they are honest. Absolute great product we bought a refrigerator and it works perfectly just as the owner said. He helped load it in my truck, I couldn’t ask for a better deal. A+ business. He helps me get exactly what I was looking for. If you’re in Downriver, and need a reliable used appliance look no further.',
    verified: true
  }
];

export const SERVICES: Service[] = [
  {
    id: 'svc-retail',
    title: 'Certified Used Appliance Sales',
    iconName: 'ShoppingBag',
    description: 'Explore premium refrigerators, washers, dryers, stoves, and more from major name-brands like Whirlpool, GE, Maytag, LG, and Samsung at 40-70% off retail pricing.',
    points: [
      'Rigorous 5-point performance and cosmetic testing',
      'Thoroughly steam-sanitized and polished inside & out',
      'Solid 90-to-365 day warranties included automatically',
      'Live in-showroom demonstrations before you pay a dime'
    ]
  },
  {
    id: 'svc-repair',
    title: 'Expert Appliance Repairs',
    iconName: 'Wrench',
    description: 'We diagnose and repair all major brands and models. Our trucks are pre-stocked with common OEM replacement parts for faster, single-visit resolution.',
    points: [
      'Same-day or next-day service calls across Downriver MI',
      'Honest up-front quotes—no sneaky hidden fees',
      'Diagnosis fee is fully credited toward your repair cost',
      'Experienced senior technicians with decades of expertise'
    ]
  },
  {
    id: 'svc-laundry',
    title: 'Delivery & Professional Installation',
    iconName: 'Truck',
    description: 'No heavy lifting or hooking up complicated hoses. Our specialized delivery professionals will install, balance, and safely connect your shiny new appliance.',
    points: [
      'Professional leveling for smooth, noise-free laundry cycles',
      'New secure braided water lines and heavy-duty gas connections',
      'Double-tested line connections to prevent any water or gas leaks',
      'Complimentary haul-away of your old broken appliances'
    ]
  },
  {
    id: 'svc-warranty',
    title: 'The Father & Son Double Guarantee',
    iconName: 'ShieldCheck',
    description: 'We believe family values mean standing by our labor. That’s why we offer a comprehensive double guarantee so you can shop and repair with absolute peace of mind.',
    points: [
      'Parts & Labor guaranteed on every diagnostic repair we execute',
      'Up to 12 months coverage on highly graded showroom certified units',
      'No hassle lemon protection: if we can’t fix it, we exchange it',
      'A local phone number you can call where real, local experts answer'
    ]
  }
];

export const AREAS_SERVED: Area[] = [
  { name: 'Melvindale', zipCodes: ['48122'], driveTime: 'Local Center (0-5 mins)', highlight: true },
  { name: 'Dearborn', zipCodes: ['48120', '48124', '48126', '48128'], driveTime: '5-10 mins' },
  { name: 'Allen Park', zipCodes: ['48101'], driveTime: '5-10 mins' },
  { name: 'Taylor', zipCodes: ['48180'], driveTime: '10-15 mins' },
  { name: 'Lincoln Park', zipCodes: ['48146'], driveTime: '5-10 mins' },
  { name: 'Southgate', zipCodes: ['48195'], driveTime: '10-15 mins' },
  { name: 'Wyandotte', zipCodes: ['48192'], driveTime: '12-18 mins' },
  { name: 'Detroit (Southwest / West)', zipCodes: ['48209', '48210', '48216', '48208'], driveTime: '10-15 mins' },
  { name: 'Riverview', zipCodes: ['48193'], driveTime: '15-20 mins' },
  { name: 'Woodhaven', zipCodes: ['48183'], driveTime: '15-22 mins' }
];
