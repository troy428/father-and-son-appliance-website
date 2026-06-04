export interface ApplianceItem {
  id: string;
  name: string;
  category: 'refrigerators' | 'washers' | 'dryers' | 'ranges' | 'dishwashers' | 'sets';
  brand: string;
  price: number;
  originalPrice?: number;
  status: 'In Stock' | 'Pending Sale' | 'Sold' | 'Coming Soon';
  condition: 'Refurbished' | 'Certified Pre-Owned' | 'Scratch & Dent';
  grade: 'A+' | 'A' | 'B'; // A+: pristine, A: faint wear, B: visible wear but checked, deeply discounted
  image: string;
  description: string;
  specs: string[];
  warranty: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  rating: number;
  date: string;
  text: string;
  verified: boolean;
}

export interface Service {
  id: string;
  title: string;
  iconName: string;
  description: string;
  points: string[];
}

export interface Area {
  name: string;
  zipCodes: string[];
  driveTime: string;
  highlight?: boolean;
}
