import React, { useState } from 'react';
import { ShoppingBag, Menu, Sparkles, X } from 'lucide-react';

interface NavbarProps {
  onCartClick: () => void;
  cartCount: number;
  onAiStylistClick: () => void;
  onHomeClick: () => void;
  onShopClick: () => void;
  onAboutClick: () => void;
  onNewsClick: () => void;
  onContactClick: () => void;
}

const Navbar: React.FC<NavbarProps> = ({
  onCartClick,
  cartCount,
  onAiStylistClick,
  onHomeClick,
  onShopClick,
  onAboutClick,
  onNewsClick,
  onContactClick
}) => {
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const handleMobileAction = (fn: () => void) => {
    fn();
    setIsMobileOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#f6f3ee]/95 backdrop-blur-md border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <button onClick={onHomeClick} className="text-2xl font-serif font-bold tracking-tight text-gray-900">
            ThreadHaus
          </button>

          <div className="hidden md:flex items-center space-x-10 text-[13px] font-medium tracking-wide">
            <button onClick={onHomeClick} className="text-gray-900 hover:text-orange-700 transition">Home</button>
            <button onClick={onShopClick} className="text-gray-900 hover:text-orange-700 transition">Shop</button>
            <button onClick={onAboutClick} className="text-gray-900 hover:text-orange-700 transition">About</button>
            <button onClick={onNewsClick} className="text-gray-900 hover:text-orange-700 transition">Subscription</button>
            <button onClick={onContactClick} className="text-gray-900 hover:text-orange-700 transition">Contact</button>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={onAiStylistClick}
              className="hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-white border border-gray-200 text-gray-700 hover:bg-orange-50 transition"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="text-[11px] font-bold uppercase tracking-wider">Style AI</span>
            </button>

            <button onClick={onCartClick} className="relative p-2 text-gray-900">
              <ShoppingBag className="w-5 h-5 stroke-[1.5]" />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 min-w-4 h-4 px-1 bg-black text-white text-[8px] flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </button>

            <button className="md:hidden p-2" onClick={() => setIsMobileOpen((v) => !v)} aria-label="Toggle menu">
              {isMobileOpen ? <X className="w-5 h-5 text-gray-900" /> : <Menu className="w-5 h-5 text-gray-900" />}
            </button>
          </div>
        </div>
      </div>

      {isMobileOpen && (
        <div className="md:hidden border-t border-gray-200 bg-[#f6f3ee] px-4 py-4 space-y-3 text-sm font-medium">
          <button onClick={() => handleMobileAction(onHomeClick)} className="block w-full text-left">Home</button>
          <button onClick={() => handleMobileAction(onShopClick)} className="block w-full text-left">Shop</button>
          <button onClick={() => handleMobileAction(onAboutClick)} className="block w-full text-left">About</button>
          <button onClick={() => handleMobileAction(onNewsClick)} className="block w-full text-left">Subscription</button>
          <button onClick={() => handleMobileAction(onContactClick)} className="block w-full text-left">Contact</button>
          <button onClick={() => handleMobileAction(onAiStylistClick)} className="block w-full text-left">Open Style AI</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
