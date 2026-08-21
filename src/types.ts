export type Language = 'en' | 'hi' | 'gu';

export interface PriceBreakdown {
  per1g: number;
  per10g: number;
  per100g: number;
  perKg?: number;
}

export interface MetalPriceItem {
  name: string;
  purity: string;
  pricePer10g: number;
  pricePer1g: number;
  pricePer100g: number;
  pricePerKg?: number;
  changeAmount?: number;
  changePercentage?: number;
  isPositive?: boolean;
}

export interface LiveMarketData {
  gold24k: MetalPriceItem;
  gold22k: MetalPriceItem;
  gold18k: MetalPriceItem;
  silver: MetalPriceItem;
  lastUpdated: string;
  sources: Array<{ title: string; url: string }>;
  isLive: boolean;
  statusMessage?: string;
  disclaimer: string;
  location: string;
}

export interface GroundingSource {
  title: string;
  url: string;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  sources?: GroundingSource[];
  isCalculation?: boolean;
  calculationDetails?: {
    metal: string;
    purity: string;
    weight: number;
    basePrice: number;
    estimatedValue: number;
  };
}

export interface JewelleryProduct {
  id: string;
  name: string;
  category: string;
  purity: string;
  weightGrams?: number;
  price?: number;
  priceOnRequest: boolean;
  images: string[];
  videoUrl?: string;
  description: string;
  isNewArrival: boolean;
  isFeatured: boolean;
  isVisible: boolean;
  dateAdded: string;
  isOwnerUploaded?: boolean;
}

export interface BannerOffer {
  id: string;
  title: string;
  subtitle: string;
  badge: string;
  imageUrl: string;
  linkText: string;
  isActive: boolean;
}

export interface CustomerEnquiry {
  id: string;
  name: string;
  phone: string;
  email?: string;
  metalInterest: string;
  budgetRange?: string;
  message: string;
  productName?: string;
  date: string;
  status: 'new' | 'contacted' | 'resolved';
}

export interface ReviewItem {
  id: string;
  author: string;
  location: string;
  rating: number;
  comment: string;
  jewelleryType: string;
  date: string;
  verified: boolean;
}
