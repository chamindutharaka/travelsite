export type TourCategory =
  | "Culture"
  | "Beach"
  | "Adventure"
  | "Honeymoon"
  | "Wildlife"
  | "Family"
  | "Luxury"
  | "Wellness"
  | "Nature"
  | "Food"
  | "Hiking";

export type TourType = "multi-day" | "short-break" | "day" | "transfer";

export type PriceUnit = "per_person" | "per_vehicle" | "per_group";

export type TripStyle =
  | "Honeymoon"
  | "Family"
  | "Luxury"
  | "Solo"
  | "Stopover"
  | "Couples"
  | "Friends";

export type ComfortLevel = "Budget" | "Comfortable" | "Luxury";

export interface DayPlan {
  day: number;
  title: string;
  location: string;
  driveTime?: string;
  description: string;
  highlights: string[];
  meals: string;
  accommodationType: string;
}

export interface TourFaq {
  question: string;
  answer: string;
}

export interface Tour {
  slug: string;
  title: string;
  seoTitle?: string;
  tagline: string;
  type?: TourType;
  priceUnit?: PriceUnit;
  category: TourCategory;
  categories?: TourCategory[];
  tripStyles?: TripStyle[];
  comfortLevel?: ComfortLevel;
  durationDays: number;
  durationNights: number;
  durationLabel?: string;
  isDayExperience?: boolean;
  fromPriceUsd: number | null;
  heroImage: string;
  gallery?: string[];
  overview: string;
  highlights: string[];
  routeSummary: string[];
  bestSeasons: string;
  seasonNote?: string;
  bestMonths?: string[];
  suitableFor?: string[];
  bestFor?: string;
  popularRank?: number;
  fitnessLevel: "Easy" | "Moderate" | "Active";
  included: string[];
  excluded: string[];
  itinerary: DayPlan[];
  faqs?: TourFaq[];
  relatedSlugs?: string[];
}

export interface Destination {
  slug: string;
  name: string;
  sinhalaName?: string;
  region:
    | "Cultural Triangle"
    | "Hill Country"
    | "Southern Coast"
    | "East Coast"
    | "Northern Peninsula"
    | "Western Province";
  coordinates: { x: number; y: number };
  tagline: string;
  shortDescription: string;
  overview: string;
  heroImage: string;
  bestMonths: string[];
  climateSummary: string;
  highlights: string[];
  nearbyPlaces: string[];
  recommendedNights: number;
}

export interface Experience {
  slug: string;
  title: string;
  category:
    | "Wildlife"
    | "Heritage"
    | "Scenic"
    | "Coastal"
    | "Culinary"
    | "Wellness";
  duration: string;
  location: string;
  bestSeason: string;
  shortDescription: string;
  fullStory: string;
  heroImage: string;
  highlights: string[];
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  readTime: string;
  category: string;
  author: {
    name: string;
    role: string;
  };
  heroImage: string;
  content: string;
}

export interface Review {
  id: string;
  author: string;
  country: string;
  tourTaken: string;
  rating: number;
  date: string;
  quote: string;
  verified: boolean;
}

export interface FAQ {
  question: string;
  answer: string;
  category: "Planning" | "Private Guides" | "Money & Visas" | "Health & Safety";
}
