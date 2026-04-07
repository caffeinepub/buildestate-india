export interface Project {
  id: number;
  name: string;
  location: string;
  city: string;
  propertyType: string;
  priceRangeMin: number;
  priceRangeMax: number;
  totalUnits: number;
  availableUnits: number;
  areaRangeSqft: string;
  possessionDate: string;
  reraNumber: string;
  status: string;
  description: string;
  amenities: string[];
  images: string[];
  featured: boolean;
}

export interface Testimonial {
  id: number;
  name: string;
  location: string;
  project: string;
  rating: number;
  comment: string;
}

export interface CompanyStats {
  projectsCompleted: number;
  yearsInBusiness: number;
  happyFamilies: number;
  citiesPresent: number;
}
