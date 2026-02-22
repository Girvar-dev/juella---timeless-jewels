import React, { useEffect, useState } from 'react';
import { X, Star, Heart, ShoppingBag, ShieldCheck, Truck, RefreshCw } from 'lucide-react';
import { Product, SubscriptionPlan } from '../types';
import { formatINR } from '../utils/currency';

interface ProductDetailsModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, isSubscription?: boolean, selectedPlan?: SubscriptionPlan | null) => void;
}

const ProductDetailsModal: React.FC<ProductDetailsModalProps> = ({ product, onClose, onAddToCart }) => {
  const [isSubscription, setIsSubscription] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState<SubscriptionPlan | null>(null);

  useEffect(() => {
    setIsSubscription(false);
    setSelectedPlan(null);
  }, [product?.id]);

  if (!product) return null;

  const discountedPrice = selectedPlan
    ? product.price * (1 - selectedPlan.discountPercentage / 100)
    : product.price;

  const canAddSubscription = !isSubscription || !!selectedPlan;

  return (
    <div className="fixed inset-0 z-[130] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-md" onClick={onClose}></div>

      <div className="relative w-full max-w-5xl bg-white shadow-2xl rounded-2xl overflow-hidden flex flex-col md:flex-row max-h-[95vh]">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
        >
          <X className="w-6 h-6 text-gray-900" />
        </button>

        <div className="md:w-1/2 bg-gray-50 relative overflow-hidden h-[40vh] md:h-auto">
          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          <div className="absolute top-6 left-6 flex items-center gap-2 px-3 py-1.5 bg-white shadow-sm rounded-full">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span className="text-xs font-bold text-gray-900">{product.rating}</span>
            <span className="text-xs text-gray-400 border-l border-gray-200 pl-2">{product.reviews} reviews</span>
          </div>
        </div>

        <div className="md:w-1/2 p-8 md:p-12 overflow-y-auto">
          <div className="mb-8">
            <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-gray-400 mb-2">
              {product.category} • by {product.brand}
            </p>
            <h2 className="text-3xl md:text-4xl font-serif text-gray-900 mb-4">{product.name}</h2>
            <p className="text-2xl font-serif text-gray-900">{formatINR(discountedPrice)}</p>
          </div>

          <div className="space-y-6 mb-10">
            <div>
              <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-900 mb-2">Description</h4>
              <p className="text-sm text-gray-600 font-light leading-relaxed">{product.description}</p>
            </div>

            <div className="flex gap-8">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-900 mb-1">Color</h4>
                <p className="text-sm text-gray-500">{product.color || 'N/A'}</p>
              </div>
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-900 mb-1">Stock</h4>
                <p className="text-sm text-emerald-600 font-medium">In Stock</p>
              </div>
            </div>

            {product.isSubscriptionAvailable && product.subscriptionPlans && (
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest text-gray-900 mb-3">Purchase Options</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="purchaseType"
                      checked={!isSubscription}
                      onChange={() => {
                        setIsSubscription(false);
                        setSelectedPlan(null);
                      }}
                      className="w-4 h-4 text-black focus:ring-black"
                    />
                    <span className="text-sm text-gray-700">One-time purchase - {formatINR(product.price)}</span>
                  </label>

                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="purchaseType"
                      checked={isSubscription}
                      onChange={() => setIsSubscription(true)}
                      className="w-4 h-4 text-black focus:ring-black"
                    />
                    <span className="text-sm text-gray-700">Subscription - 5 tees per year</span>
                  </label>

                  {isSubscription &&
                    product.subscriptionPlans.map((plan) => (
                      <div key={plan.id} className="ml-7">
                        <label className="flex items-center gap-3 cursor-pointer">
                          <input
                            type="radio"
                            name="subscriptionPlan"
                            checked={selectedPlan?.id === plan.id}
                            onChange={() => setSelectedPlan(plan)}
                            className="w-3 h-3 text-black focus:ring-black"
                          />
                          <span className="text-sm text-gray-600">
                            {plan.name} - {formatINR(Number((product.price * (1 - plan.discountPercentage / 100)).toFixed(2)))} each
                            <span className="text-green-600 font-medium ml-2">Save {plan.discountPercentage}%</span>
                          </span>
                        </label>
                        <p className="text-xs text-gray-400 ml-6 mt-1">{plan.description}</p>
                      </div>
                    ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-col sm:flex-row gap-4 mb-10">
            <button
              onClick={() => {
                onAddToCart(product, isSubscription, selectedPlan);
                onClose();
              }}
              disabled={!canAddSubscription}
              className="flex-1 bg-black text-white py-4 px-8 text-xs font-bold uppercase tracking-[0.2em] hover:bg-gray-800 disabled:bg-gray-300 disabled:cursor-not-allowed transition flex items-center justify-center gap-3"
            >
              <ShoppingBag className="w-4 h-4" />
              {isSubscription ? 'Add subscription' : 'Add one-time'}
            </button>
            <button className="p-4 border border-gray-200 rounded-sm hover:bg-gray-50 transition" aria-label="Save to wishlist">
              <Heart className="w-5 h-5 text-gray-400" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-gray-100">
            <div className="flex items-start gap-3">
              <Truck className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-900">Free Shipping</p>
                <p className="text-[10px] text-gray-400">On all orders over {formatINR(1200)}</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RefreshCw className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-900">30-Day Returns</p>
                <p className="text-[10px] text-gray-400">Easy exchanges for all sizes</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-gray-400" />
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-gray-900">Secure Payment</p>
                <p className="text-[10px] text-gray-400">Encrypted checkout</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetailsModal;
