import React from 'react';
import { X, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';
import { formatINR } from '../utils/currency';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (cartId: string) => void;
  onCheckout: () => void;
}

const CartSidebar: React.FC<CartSidebarProps> = ({ isOpen, onClose, items, onRemove, onCheckout }) => {
  const total = items.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] overflow-hidden">
      <div className="absolute inset-0 bg-black/30 backdrop-blur-[2px]" onClick={onClose}></div>

      <div className="absolute top-0 right-0 w-full max-w-md h-full bg-white shadow-2xl flex flex-col border-l border-gray-100 animate-in slide-in-from-right duration-300">
        <div className="p-8 flex justify-between items-center border-b border-gray-100">
          <h2 className="text-xl font-serif tracking-tight text-gray-900">Your Cart</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition">
            <X className="w-5 h-5 text-gray-900" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-gray-400 space-y-6">
              <ShoppingBag className="w-12 h-12 stroke-[1]" />
              <p className="text-sm font-medium">Your cart is empty.</p>
              <button onClick={onClose} className="text-xs font-bold uppercase tracking-widest text-black border-b border-black pb-1">Start shopping</button>
            </div>
          ) : (
            <div className="space-y-8">
              {items.map((item) => (
                <div key={item.cartId} className="flex gap-6 group">
                  <div className="w-24 h-24 bg-gray-50 rounded-sm overflow-hidden">
                    <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 flex flex-col justify-between py-1">
                    <div>
                      <h3 className="text-sm font-medium text-gray-900 leading-snug">{item.name}</h3>
                      <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wider mt-1">{item.brand}</p>
                      {item.isSubscription && item.selectedPlan && (
                        <p className="text-[10px] text-emerald-700 font-semibold uppercase tracking-wider mt-1">
                          {item.selectedPlan.name}
                        </p>
                      )}
                      <p className="text-sm text-gray-900 font-bold mt-2">{formatINR(item.price)}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] text-gray-500">Qty: {item.quantity}</span>
                      <button
                        onClick={() => onRemove(item.cartId)}
                        className="text-[10px] text-gray-400 hover:text-red-500 uppercase tracking-widest font-bold transition"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-8 bg-gray-50 border-t border-gray-100">
          <div className="flex justify-between items-center mb-8">
            <span className="text-sm font-bold uppercase tracking-widest text-gray-400">Total</span>
            <span className="text-2xl font-serif text-gray-900">{formatINR(total)}</span>
          </div>
          <button
            disabled={items.length === 0}
            onClick={onCheckout}
            className="w-full py-5 bg-black hover:bg-gray-800 disabled:bg-gray-200 disabled:cursor-not-allowed text-white text-[11px] font-bold uppercase tracking-[0.2em] transition"
          >
            Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartSidebar;
