import React, { useEffect, useMemo, useState } from 'react';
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
import LegalDocumentPage from './components/LegalDocumentPage';
import { PRODUCTS } from './constants';
import { CartItem, Category, MonthlyDeal, Product, SubscriptionPlan, UserProfile } from './types';

const App: React.FC = () => {
  const [route, setRoute] = useState<
    'home' | 'privacy-policy' | 'terms-of-service' | 'shipping-delivery-policy' | 'return-policy'
  >(() => {
    if (typeof window === 'undefined') return 'home';
    const hash = window.location.hash.replace('#', '');
    return hash === 'privacy-policy' ||
      hash === 'terms-of-service' ||
      hash === 'shipping-delivery-policy' ||
      hash === 'return-policy'
      ? hash
      : 'home';
  });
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

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash.replace('#', '');
      setRoute(
        hash === 'privacy-policy' ||
          hash === 'terms-of-service' ||
          hash === 'shipping-delivery-policy' ||
          hash === 'return-policy'
          ? hash
          : 'home'
      );
      window.scrollTo({ top: 0, behavior: 'auto' });
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const openLegalPage = (
    target: 'privacy-policy' | 'terms-of-service' | 'shipping-delivery-policy' | 'return-policy'
  ) => {
    window.location.hash = target;
  };

  const returnHome = () => {
    history.replaceState(null, '', `${window.location.pathname}${window.location.search}`);
    setRoute('home');
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const privacyPolicySections = useMemo(
    () => [
      {
        heading: 'Information We Collect',
        content: [
          'We collect personal information you provide at checkout, account creation, or support contact, such as your name, email address, shipping address, and payment-related details.',
          'We also collect basic usage data, including device type, browser details, and interaction patterns, to improve site performance and shopping experience.'
        ]
      },
      {
        heading: 'How We Use Information',
        content: [
          'Your information is used to process orders, deliver products, manage subscriptions, provide customer support, and send important service communications.',
          'When you opt in, we may send promotional updates about new collections and offers. You can unsubscribe at any time.'
        ]
      },
      {
        heading: 'Sharing and Disclosure',
        content: [
          'We share information only with trusted service providers required to operate our business, such as payment processors, shipping partners, and analytics providers.',
          'We do not sell your personal information. We may disclose information if required by law or to protect the rights, safety, and operations of ThreadHaus and our customers.'
        ]
      },
      {
        heading: 'Data Retention and Security',
        content: [
          'We retain personal information only as long as necessary for business, legal, and tax obligations. Data is then deleted or anonymized where practical.',
          'We apply reasonable administrative, technical, and physical safeguards, but no online system can be guaranteed fully secure.'
        ]
      },
      {
        heading: 'Your Rights and Choices',
        content: [
          'You may request access, correction, or deletion of your personal information by contacting support. We may verify identity before fulfilling requests.',
          'Depending on your location, you may have additional legal privacy rights. We will respond to valid requests within applicable timelines.'
        ]
      }
    ],
    []
  );

  const termsOfServiceSections = useMemo(
    () => [
      {
        heading: 'Use of Our Services',
        content: [
          'By using ThreadHaus, you agree to use the website for lawful purposes only and to provide accurate information for purchases, account details, and subscription management.',
          'We may modify or discontinue features at any time to maintain quality, security, or legal compliance.'
        ]
      },
      {
        heading: 'Orders, Pricing, and Payments',
        content: [
          'All prices and product availability are subject to change. We reserve the right to limit or cancel orders in cases of errors, suspected fraud, or inventory constraints.',
          'Payment must be authorized before shipment. You are responsible for applicable taxes, duties, and any fees charged by your payment provider.'
        ]
      },
      {
        heading: 'Subscriptions',
        content: [
          'Subscription products renew according to the selected plan unless canceled before the next billing cycle.',
          'By enrolling, you authorize recurring charges for the chosen plan. Cancellation terms, refund eligibility, and shipment policies are governed by the subscription details shown at purchase.'
        ]
      },
      {
        heading: 'Intellectual Property',
        content: [
          'All content on this site, including branding, logos, imagery, designs, and written materials, is owned by or licensed to ThreadHaus and is protected by applicable intellectual property laws.',
          'You may not copy, distribute, or commercially use site content without prior written permission.'
        ]
      },
      {
        heading: 'Limitation of Liability',
        content: [
          'To the maximum extent permitted by law, ThreadHaus is not liable for indirect, incidental, special, or consequential damages arising from use of the website, products, or services.',
          'Our total liability for any claim is limited to the amount paid for the specific product or service giving rise to the claim.'
        ]
      }
    ],
    []
  );

  const shippingDeliverySections = useMemo(
    () => [
      {
        heading: 'Processing and Dispatch',
        content: [
          'Orders are typically processed within 1-2 business days after payment confirmation. Orders placed on weekends or holidays are processed on the next business day.',
          'You will receive a shipping confirmation email with tracking details once your order is dispatched.'
        ]
      },
      {
        heading: 'Delivery Timelines',
        content: [
          'Standard delivery within the U.S. usually takes 3-7 business days after dispatch, depending on destination and carrier performance.',
          'Subscription shipments follow the schedule shown at checkout. Delivery dates are estimates and may vary during peak seasons or due to weather events.'
        ]
      },
      {
        heading: 'Shipping Charges',
        content: [
          'Shipping fees, if applicable, are shown at checkout before payment. Promotional free-shipping offers apply only to eligible orders and regions.',
          'Additional duties, taxes, or customs charges for international orders are the responsibility of the customer unless otherwise stated at checkout.'
        ]
      },
      {
        heading: 'Delivery Issues',
        content: [
          'If tracking shows delivered but you have not received the package, contact support within 7 days so we can assist with a carrier claim.',
          'Please ensure shipping details are accurate before placing an order. We are not responsible for delays or losses caused by incorrect address information.'
        ]
      }
    ],
    []
  );

  const returnPolicySections = useMemo(
    () => [
      {
        heading: 'Return Window',
        content: [
          'Returns are accepted within 30 days of delivery for unused items in original condition with tags and original packaging.',
          'Final sale items, gift cards, and customized products are non-returnable unless defective.'
        ]
      },
      {
        heading: 'Return Process',
        content: [
          'To start a return, contact support with your order number and item details. Approved returns must be shipped using the instructions provided by our team.',
          'Items sent back without prior return authorization may be refused.'
        ]
      },
      {
        heading: 'Refunds and Exchanges',
        content: [
          'After returned items are received and inspected, refunds are issued to the original payment method within 5-10 business days.',
          'Exchange requests are handled based on available stock at the time your return is processed.'
        ]
      },
      {
        heading: 'Damaged or Incorrect Items',
        content: [
          'If you receive a damaged, defective, or incorrect item, contact us within 7 days of delivery with clear photos and your order number.',
          'Once verified, we will arrange a replacement, exchange, or full refund at no additional cost.'
        ]
      }
    ],
    []
  );

  if (route === 'privacy-policy') {
    return (
      <LegalDocumentPage
        title="Privacy Policy"
        effectiveDate="February 22, 2026"
        sections={privacyPolicySections}
        onBackToHome={returnHome}
      />
    );
  }

  if (route === 'terms-of-service') {
    return (
      <LegalDocumentPage
        title="Terms of Service"
        effectiveDate="February 22, 2026"
        sections={termsOfServiceSections}
        onBackToHome={returnHome}
      />
    );
  }

  if (route === 'shipping-delivery-policy') {
    return (
      <LegalDocumentPage
        title="Shipping & Delivery Policy"
        effectiveDate="March 5, 2026"
        sections={shippingDeliverySections}
        onBackToHome={returnHome}
      />
    );
  }

  if (route === 'return-policy') {
    return (
      <LegalDocumentPage
        title="Return Policy"
        effectiveDate="March 5, 2026"
        sections={returnPolicySections}
        onBackToHome={returnHome}
      />
    );
  }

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
                <li><button onClick={() => openLegalPage('shipping-delivery-policy')} className="hover:text-white transition">Shipping & Delivery Policy</button></li>
                <li><button onClick={() => openLegalPage('return-policy')} className="hover:text-white transition">Return Policy</button></li>
                <li><button onClick={() => setModalType('contact')} className="hover:text-white transition">Contact Us</button></li>
                <li><button onClick={() => setModalType('contact')} className="hover:text-white transition">Subscription Help</button></li>
              </ul>
            </div>
          </div>
          <div className="pt-8 border-t border-white/20 text-[10px] text-gray-300 uppercase tracking-widest flex flex-col sm:flex-row justify-between items-center gap-4">
            <p>© 2026 THREADHAUS. ALL RIGHTS RESERVED.</p>
            <div className="flex gap-6">
              <button onClick={() => openLegalPage('privacy-policy')} className="hover:text-white transition">Privacy Policy</button>
              <button onClick={() => openLegalPage('terms-of-service')} className="hover:text-white transition">Terms of Service</button>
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
