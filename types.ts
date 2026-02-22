
export type Category = 'All' | 'Essentials' | 'Oversized' | 'Graphic' | 'Premium';

export interface SubscriptionPlan {
  id: string;
  name: string;
  frequency: 'weekly' | 'monthly' | 'quarterly' | 'yearly';
  discountPercentage: number;
  description: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  category: Category;
  description: string;
  image: string;
  color?: string;
  isSubscriptionAvailable: boolean;
  subscriptionPlans?: SubscriptionPlan[];
  refillOptions?: string[];
}

export interface CartItem extends Product {
  cartId: string;
  quantity: number;
  isSubscription: boolean;
  selectedPlan?: SubscriptionPlan;
}

export interface Address {
  id: string;
  label: string; // e.g., 'Home', 'Work'
  street: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  isDefault: boolean;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  phone?: string;
  addresses: Address[];
}

export interface MonthlyDeal {
  id: string;
  title: string;
  description: string;
  discountPercentage: number;
  validUntil: string;
  products: Product[];
  image: string;
}
