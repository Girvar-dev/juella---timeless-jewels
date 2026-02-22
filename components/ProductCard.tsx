import React from 'react';
import { Heart, Star } from 'lucide-react';
import { Product } from '../types';
import { formatINR } from '../utils/currency';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  onViewDetails: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart, onViewDetails }) => {
  return (
    <div className="group relative flex flex-col cursor-pointer" onClick={() => onViewDetails(product)}>
      <div className="aspect-square overflow-hidden bg-white relative mb-5 rounded-2xl border border-gray-100 shadow-sm">
        <div className="absolute top-4 left-4 flex items-center gap-1.5 px-2 py-1 bg-white/90 rounded-full z-10">
          <Star className="w-3 h-3 text-amber-500 fill-amber-500" />
          <span className="text-[10px] font-bold text-gray-700">{product.rating}</span>
          <span className="text-[10px] text-gray-400">({product.reviews})</span>
        </div>

        {product.isSubscriptionAvailable && (
          <div className="absolute bottom-4 left-4 px-2 py-1 bg-black text-white text-[9px] font-bold uppercase tracking-widest rounded-full z-10">
            Annual 5-tee plan
          </div>
        )}

        <button
          onClick={(e) => {
            e.stopPropagation();
          }}
          className="absolute top-4 right-4 p-2 bg-white/90 rounded-full hover:bg-white transition-colors z-10"
          aria-label="Save to wishlist"
        >
          <Heart className="w-4 h-4 text-gray-400 hover:text-red-400 transition-colors" />
        </button>

        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover transition duration-700 group-hover:scale-105"
        />

        <div className="absolute inset-0 bg-black/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product);
            }}
            className="w-full py-3 bg-white text-black text-[10px] font-bold uppercase tracking-widest text-center shadow-sm transform translate-y-4 group-hover:translate-y-0 transition-all hover:bg-black hover:text-white"
          >
            Add one-time
          </button>
        </div>
      </div>

      <div className="flex flex-col items-start gap-1">
        <h3 className="text-gray-900 text-sm font-medium leading-tight group-hover:underline underline-offset-4 decoration-1">
          {product.name}
        </h3>
        <p className="text-gray-500 text-[11px] font-medium italic">by {product.brand}</p>
        <div className="flex items-center justify-between w-full mt-2">
          <p className="text-gray-900 font-bold text-sm">{formatINR(product.price)}</p>
          <span className="text-[9px] font-bold uppercase tracking-widest text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
            View options
          </span>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
