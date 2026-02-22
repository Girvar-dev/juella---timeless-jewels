import React, { useMemo, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CartSidebar from './components/CartSidebar';
import JewelryStylist from './components/JewelryStylist';
import CheckoutModal from './components/CheckoutModal';
import ProductDetailsModal from './components/ProductDetailsModal';
import { InfoModal } from './components/InfoModals';
import MonthlyDealSection from './components/MonthlyDealSection';
import ProfileModal from './components/ProfileModal';
import { PRODUCTS } from './constants';
import { CartItem, Category, MonthlyDeal, Product, SubscriptionPlan, UserProfile } from './types';

const App: React.FC = () => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isStylistOpen, setIsStylistOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalType, setModalType] = useState<'about' | 'contact' | 'success' | null>(null);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const [user, setUser] = useState<UserProfile>({
    id: 'u1',
    name: 'Guest Shopper',
    email: 'guest@threadhaus.com',
    addresses: [
      {
        id: 'a1',
        label: 'Home',
        street: '100 Cotton Street',
        city: 'Austin',
        state: 'TX',
        zipCode: '78701',
        country: 'USA',
        isDefault: true
      }
    ]
  });

  const monthlyDeal: MonthlyDeal = useMemo(
    () => ({
      id: 'annual-membership-highlight',
      title: 'Annual Tee Club: 5 Tees Delivered',
      description:
        'Join our subscription and receive 5 curated premium T-shirts across the year. Choose your size profile once, and we handle the drops.',
      discountPercentage: 20,
      validUntil: '2026-12-31',
      image:
        'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&q=80&w=1800',
      products: PRODUCTS.slice(0, 3)
    }),
    []
  );

  const filteredProducts = useMemo(
    () => PRODUCTS.filter((p) => activeCategory === 'All' || p.category === activeCategory),
    [activeCategory]
  );

  const cartTotal = useMemo(() => cart.reduce((acc, item) => acc + item.price * item.quantity, 0), [cart]);

  const handleAddToCart = (product: Product, isSubscription = false, selectedPlan: SubscriptionPlan | null = null) => {
    const cartId = `${product.id}-${isSubscription ? selectedPlan?.id ?? 'subscription' : 'one-time'}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.cartId === cartId);
      if (existing) {
        return prev.map((item) =>
          item.cartId === cartId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }

      return [
        ...prev,
        {
          ...product,
          cartId,
          quantity: 1,
          isSubscription,
          selectedPlan: isSubscription ? selectedPlan ?? undefined : undefined
        }
      ];
    });
  };

  const handleRemoveFromCart = (cartId: string) => {
    setCart((prev) => prev.filter((item) => item.cartId !== cartId));
  };

  const handleCheckoutSuccess = () => {
    setIsCheckoutOpen(false);
    setCart([]);
    setModalType('success');
  };

  const categories: Category[] = ['All', 'Essentials', 'Oversized', 'Graphic', 'Premium'];

  const scrollToShop = () => {
    const shop = document.getElementById('shop-section');
    shop?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#f6f3ee] text-gray-900 selection:bg-orange-700 selection:text-white">
      <Navbar
        onCartClick={() => setIsCartOpen(true)}
        cartCount={cart.reduce((a, b) => a + b.quantity, 0)}
        onAiStylistClick={() => setIsStylistOpen(true)}
        onHomeClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        onShopClick={scrollToShop}
        onAboutClick={() => setModalType('about')}
        onNewsClick={() => setModalType('contact')}
        onContactClick={() => setModalType('contact')}
      />

      <main>
        <Hero onShopNow={scrollToShop} />

        <MonthlyDealSection deal={monthlyDeal} onAddToCart={handleAddToCart} onViewDetails={setSelectedProduct} />

        <section id="shop-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 scroll-mt-20">
          <div className="flex items-center justify-between mb-16">
            <h2 className="text-4xl font-serif text-gray-900">Best Sellers</h2>
            <button
              onClick={() => setActiveCategory('All')}
              className="text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-black transition flex items-center gap-1 border-b border-gray-300 pb-1"
            >
              Shop all tees
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
            {filteredProducts.slice(0, 3).map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>
        </section>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-32">
          <div className="flex flex-col md:flex-row gap-4 mb-16 justify-center">
            <div className="flex flex-wrap justify-center bg-white p-1 rounded-full border border-gray-200 shadow-sm">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-8 py-2.5 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all ${
                    activeCategory === cat ? 'bg-black text-white' : 'text-gray-500 hover:text-gray-900'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
                onViewDetails={setSelectedProduct}
              />
            ))}
          </div>

          {filteredProducts.length === 0 && (
            <div className="py-20 text-center">
              <p className="text-gray-500 font-serif italic text-lg">No tees found in this category.</p>
            </div>
          )}
        </section>
      </main>

      <footer className="bg-[#151515] text-white py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
            <div className="md:col-span-2">
              <h2 className="text-2xl font-serif font-bold tracking-tight mb-6 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                ThreadHaus
              </h2>
              <p className="text-gray-300 max-w-sm font-light leading-relaxed text-sm">
                Premium T-shirts for daily rotation. Buy single pieces or subscribe to receive 5 curated tees every year.
              </p>
            </div>
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 text-gray-100">Explore</h4>
              <ul className="space-y-4 text-xs text-gray-300 font-medium">
                <li><button onClick={scrollToShop} className="hover:text-white transition">All T-Shirts</button></li>
                <li><button onClick={() => setModalType('about')} className="hover:text-white transition">About Brand</button></li>
                <li><button onClick={() => setIsStylistOpen(true)} className="hover:text-white transition">AI Stylist</button></li>
                <li><button onClick={() => setIsProfileOpen(true)} className="hover:text-white transition">My Profile</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-[11px] font-bold uppercase tracking-widest mb-6 text-gray-100">Support</h4>
              <ul className="space-y-4 text-xs text-gray-300 font-medium">
                <li><button onClick={() => setModalType('contact')} className="hover:text-white transition">Shipping & Returns</button></li>
                <li><button onClick={() => setModalType('contact')} className="hover:text-white transition">Contact Us</button></li>
                <li><button onClick={() => setModalType('contact')} className="hover:text-white transition">Subscription Help</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/20 text-[10px] text-gray-300 uppercase tracking-widest flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2026 THREADHAUS. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6">
              <button className="hover:text-white transition">Privacy Policy</button>
              <button className="hover:text-white transition">Terms of Service</button>
            </div>
          </div>
        </div>
      </footer>

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onRemove={handleRemoveFromCart}
        onCheckout={() => {
          setIsCartOpen(false);
          setIsCheckoutOpen(true);
        }}
      />

      <JewelryStylist isOpen={isStylistOpen} onClose={() => setIsStylistOpen(false)} products={PRODUCTS} onAddToCart={handleAddToCart} />

      <ProductDetailsModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        onSuccess={handleCheckoutSuccess}
        total={cartTotal}
      />

      <InfoModal isOpen={!!modalType} onClose={() => setModalType(null)} type={modalType || 'success'} />

      <ProfileModal isOpen={isProfileOpen} onClose={() => setIsProfileOpen(false)} user={user} onUpdateUser={setUser} />
    </div>
  );
};

export default App;
