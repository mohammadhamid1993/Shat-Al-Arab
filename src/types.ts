export interface RestaurantInfo {
  nameAr: string;
  nameEn: string;
  tagline: string;
  aboutText: string;
  phone: string;
  whatsapp: string;
  deliveryFee: number;
  instagram: string;
  address: string;
  mapUrl: string;
  workingHours: string;
  deliveryInfo: string;
  heroImage: string;
  logoImage?: string;
  bgColor?: string;
}

export interface Category {
  id: string;
  name: string;
  image: string;
  order?: number;
}

export interface Meal {
  id: string;
  name: string;
  description: string;
  price: number;
  categoryId: string;
  image: string;
  origin?: string;
  cookingState?: string;
  unit?: string;
  ingredients?: string[];
  prepOptions?: string[];
  visible?: boolean;
  featured?: boolean;
  order?: number;
}

export interface MenuData {
  restaurant: RestaurantInfo;
  categories: Category[];
  meals: Meal[];
}

export interface CartItem {
  mealId: string;
  qty: number;
  prepOption?: string;
}

export type OrderType = 'dinein' | 'takeaway' | 'delivery';
export type ViewMode = 'wheel' | 'grid';
export type CookingFilter = 'all' | 'cooked' | 'raw' | 'marine' | 'river';
export type ActiveTab = 'menu' | 'favorites' | 'info';
