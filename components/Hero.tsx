import React from 'react';

interface HeroProps {
  onShopNow: () => void;
}

const Hero: React.FC<HeroProps> = ({ onShopNow }) => {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#1f2937] text-white">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,#f97316_0%,transparent_45%),radial-gradient(circle_at_80%_30%,#22c55e_0%,transparent_40%),radial-gradient(circle_at_50%_80%,#fbbf24_0%,transparent_35%)] opacity-25" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
        <div className="space-y-8">
          <span className="inline-flex items-center rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em]">
            Premium T-Shirt Store
          </span>

          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-serif leading-[0.95]">
            Build your perfect
            <span className="block text-[#fbbf24]">5-tee yearly rotation.</span>
          </h1>

          <p className="max-w-xl text-base sm:text-lg text-gray-200 leading-relaxed">
            Shop standout tees one at a time, or subscribe to the Annual Tee Club and receive 5 curated drops each year at member pricing.
          </p>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={onShopNow}
              className="px-8 py-4 rounded-full bg-[#f97316] hover:bg-[#ea580c] text-white text-sm font-bold uppercase tracking-[0.2em] transition"
            >
              Shop T-Shirts
            </button>
            <button
              onClick={onShopNow}
              className="px-8 py-4 rounded-full border border-white/40 hover:bg-white/10 text-white text-sm font-bold uppercase tracking-[0.2em] transition"
            >
              Join Annual Plan
            </button>
          </div>

          <div className="grid grid-cols-3 gap-4 pt-4">
            <div>
              <p className="text-3xl font-serif">5</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-300">Tees / year</p>
            </div>
            <div>
              <p className="text-3xl font-serif">20%</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-300">Member savings</p>
            </div>
            <div>
              <p className="text-3xl font-serif">2-4d</p>
              <p className="text-xs uppercase tracking-[0.2em] text-gray-300">Fast delivery</p>
            </div>
          </div>
        </div>

        <div className="relative">
          <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-br from-orange-500/40 to-amber-300/30 blur-2xl" />
          <img
            src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&q=80&w=1200"
            alt="Premium t-shirt collection"
            className="relative w-full h-[520px] object-cover rounded-[2rem] shadow-2xl"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
