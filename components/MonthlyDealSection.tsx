import React from 'react';
import { MonthlyDeal, Product } from '../types';
import ProductCard from './ProductCard';

interface MonthlyDealSectionProps {
  deal: MonthlyDeal;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const MonthlyDealSection: React.FC<MonthlyDealSectionProps> = ({ deal, onAddToCart, onViewDetails }) => {
  return (
    <section className="bg-[#111827] text-white py-24 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-full opacity-15 pointer-events-none">
        <img src={deal.image} alt="Annual tee membership" className="w-full h-full object-cover" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-orange-300 font-bold tracking-widest uppercase text-xs mb-2 block">
              Subscription Spotlight
            </span>
            <h2 className="text-4xl md:text-5xl font-serif mb-4 text-white">{deal.title}</h2>
            <p className="text-gray-200 text-lg font-light leading-relaxed">{deal.description}</p>
          </div>
          <div className="text-right bg-white/10 border border-white/20 rounded-2xl px-6 py-5">
            <div className="text-3xl font-bold text-white mb-1">Save {deal.discountPercentage}%</div>
            <p className="text-xs text-gray-300 uppercase tracking-widest">
              Offer valid until {new Date(deal.validUntil).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {deal.products.map((product) => (
            <div key={product.id} className="bg-white rounded-2xl p-2">
              <ProductCard
                product={{
                  ...product,
                  price: Number((product.price * (1 - deal.discountPercentage / 100)).toFixed(2)),
                  originalPrice: product.price
                }}
                onAddToCart={onAddToCart}
                onViewDetails={onViewDetails}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MonthlyDealSection;
