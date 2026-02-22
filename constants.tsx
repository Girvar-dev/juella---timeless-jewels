import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 't1',
    name: 'Classic White Crew Tee',
    brand: 'Threadline',
    price: 499,
    rating: 4.8,
    reviews: 1840,
    category: 'Essentials',
    description: 'Soft mid-weight organic cotton crew neck tee built for everyday wear.',
    image: 'images/1.jpeg',
    color: 'White',
    isSubscriptionAvailable: true,
    subscriptionPlans: [
      {
        id: 'annual-5',
        name: '5 Tees Annual Plan',
        frequency: 'yearly',
        discountPercentage: 20,
        description: 'Get 5 premium tees across the year with priority shipping.'
      }
    ],
    refillOptions: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 't2',
    name: 'Oversized Street Black Tee',
    brand: 'Urban Weave',
    price: 649,
    rating: 4.7,
    reviews: 1295,
    category: 'Oversized',
    description: 'Relaxed fit heavyweight black tee inspired by modern streetwear silhouettes.',
    image: 'https://images.unsplash.com/photo-1503341455253-b2e723bb3dbb?auto=format&fit=crop&q=80&w=900',
    color: 'Jet Black',
    isSubscriptionAvailable: true,
    subscriptionPlans: [
      {
        id: 'annual-5',
        name: '5 Tees Annual Plan',
        frequency: 'yearly',
        discountPercentage: 20,
        description: 'Get 5 premium tees across the year with priority shipping.'
      }
    ],
    refillOptions: ['S', 'M', 'L', 'XL', 'XXL']
  },
  {
    id: 't3',
    name: 'Vintage Washed Graphite Tee',
    brand: 'Noble Cotton',
    price: 799,
    rating: 4.9,
    reviews: 962,
    category: 'Premium',
    description: 'Garment-dyed premium cotton tee with soft handfeel and faded character.',
    image: 'images/2.jpeg',
    color: 'Graphite',
    isSubscriptionAvailable: true,
    subscriptionPlans: [
      {
        id: 'annual-5',
        name: '5 Tees Annual Plan',
        frequency: 'yearly',
        discountPercentage: 20,
        description: 'Get 5 premium tees across the year with priority shipping.'
      }
    ],
    refillOptions: ['S', 'M', 'L', 'XL']
  },
  {
    id: 't4',
    name: 'Sunset Graphic Artist Tee',
    brand: 'Canvas Apparel',
    price: 899,
    rating: 4.8,
    reviews: 745,
    category: 'Essentials',
    description: 'Statement graphic tee with breathable cotton blend and durable print.',
    image: 'https://images.unsplash.com/photo-1562157873-818bc0726f68?auto=format&fit=crop&q=80&w=900',
    color: 'Cream',
    isSubscriptionAvailable: false
  },
  {
    id: 't5',
    name: 'Navy Pocket Essential Tee',
    brand: 'Threadline',
    price: 549,
    rating: 4.6,
    reviews: 554,
    category: 'Graphic',
    description: 'Minimal pocket tee with refined stitching and breathable all-day comfort.',
    image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&q=80&w=900',
    color: 'Navy',
    isSubscriptionAvailable: true,
    subscriptionPlans: [
      {
        id: 'annual-5',
        name: '5 Tees Annual Plan',
        frequency: 'yearly',
        discountPercentage: 20,
        description: 'Get 5 premium tees across the year with priority shipping.'
      }
    ],
    refillOptions: ['XS', 'S', 'M', 'L', 'XL']
  },
  {
    id: 't6',
    name: 'Forest Green Comfort Tee',
    brand: 'Peak Thread',
    price: 699,
    rating: 4.7,
    reviews: 688,
    category: 'Graphic',
    description: 'Combed cotton jersey tee in a versatile regular fit and rich color depth.',
    image: 'images/5.jpeg',
    color: 'Forest Green',
    isSubscriptionAvailable: true,
    subscriptionPlans: [
      {
        id: 'annual-5',
        name: '5 Tees Annual Plan',
        frequency: 'yearly',
        discountPercentage: 20,
        description: 'Get 5 premium tees across the year with priority shipping.'
      }
    ],
    refillOptions: ['S', 'M', 'L', 'XL']
  },
  {
    id: 't7',
    name: 'Sand Minimal Box Tee',
    brand: 'Urban Weave',
    price: 999,
    rating: 4.5,
    reviews: 421,
    category: 'Premium',
    description: 'Boxy cut silhouette with soft drape and premium ribbed collar.',
    image: 'images/3.jpeg',
    color: 'Sand',
    isSubscriptionAvailable: false
  },
  {
    id: 't8',
    name: 'Heather Gray Everyday Tee',
    brand: 'Noble Cotton',
    price: 1199,
    rating: 4.8,
    reviews: 2042,
    category: 'Oversized',
    description: 'Ultra-soft heather jersey tee designed for layering and daily comfort.',
    image: 'images/6.jpeg',
    color: 'Heather Gray',
    isSubscriptionAvailable: true,
    subscriptionPlans: [
      {
        id: 'annual-5',
        name: '5 Tees Annual Plan',
        frequency: 'yearly',
        discountPercentage: 20,
        description: 'Get 5 premium tees across the year with priority shipping.'
      }
    ],
    refillOptions: ['XS', 'S', 'M', 'L', 'XL', 'XXL']
  }
];
