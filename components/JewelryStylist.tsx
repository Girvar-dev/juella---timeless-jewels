import React, { useState } from 'react';
import { X, Sparkles, Send, Loader2, ArrowRight } from 'lucide-react';
import { getStylistRecommendations } from '../services/geminiService';
import { Product } from '../types';

interface StylistResult {
  summary: string;
  recommendations: Array<{ productId: string; reason: string }>;
}

interface JewelryStylistProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onAddToCart: (product: Product) => void;
}

const JewelryStylist: React.FC<JewelryStylistProps> = ({ isOpen, onClose, products, onAddToCart }) => {
  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StylistResult | null>(null);
  const [errorMessage, setErrorMessage] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setErrorMessage('');
    try {
      const data = await getStylistRecommendations(query, products);
      if (!data?.recommendations || !Array.isArray(data.recommendations)) {
        throw new Error('Invalid AI response format');
      }
      setResult(data);
    } catch (error) {
      console.error('AI Error:', error);
      setErrorMessage('Stylist is unavailable right now. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[120] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={onClose}></div>

      <div className="relative w-full max-w-2xl bg-white border border-gray-100 shadow-2xl rounded-sm overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-black rounded-full">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <h2 className="text-lg font-serif">AI T-Shirt Stylist</h2>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Find your next 5-tee rotation</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-black/5 rounded-full transition">
            <X className="w-5 h-5 text-gray-900" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-8 space-y-8">
          {!result && !loading && !errorMessage && (
            <div className="text-center space-y-4 py-12">
              <p className="text-gray-500 font-serif italic text-lg max-w-sm mx-auto">
                "I need 5 tees for office, weekend brunch, and travel."
              </p>
              <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em] font-bold italic">Describe your style and occasions</p>
            </div>
          )}

          {loading && (
            <div className="flex flex-col items-center justify-center py-20 gap-4">
              <Loader2 className="w-10 h-10 text-black animate-spin stroke-[1]" />
              <p className="text-[11px] text-gray-400 uppercase tracking-widest font-bold animate-pulse">Curating your tees...</p>
            </div>
          )}

          {errorMessage && (
            <div className="rounded-sm border border-red-200 bg-red-50 p-4 text-sm text-red-700">{errorMessage}</div>
          )}

          {result && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              <div className="bg-gray-50 border border-gray-100 p-6 rounded-sm">
                <p className="text-sm text-gray-700 leading-relaxed font-light italic">"{result.summary}"</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {result.recommendations.map((rec, idx) => {
                  const product = products.find((p) => p.id === rec.productId);
                  if (!product) return null;
                  return (
                    <div key={idx} className="bg-white rounded-sm overflow-hidden border border-gray-100 group flex flex-col">
                      <div className="aspect-square relative overflow-hidden bg-gray-50">
                        <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-110 transition duration-500" />
                      </div>
                      <div className="p-4 space-y-2 flex-1 flex flex-col">
                        <h4 className="text-[10px] font-bold text-gray-900 uppercase tracking-widest truncate">{product.name}</h4>
                        <p className="text-[10px] text-gray-500 leading-tight flex-1 font-light italic">{rec.reason}</p>
                        <button
                          onClick={() => {
                            onAddToCart(product);
                            onClose();
                          }}
                          className="w-full py-2 bg-black text-white text-[9px] font-bold uppercase tracking-widest transition flex items-center justify-center gap-1 mt-2"
                        >
                          Add one-time <ArrowRight className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        <div className="p-8 border-t border-gray-100 bg-gray-50">
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tell the stylist your outfits, color palette, and fit..."
              className="flex-1 bg-white border border-gray-200 rounded-sm px-6 py-4 text-sm focus:outline-none focus:border-black transition"
              disabled={loading}
            />
            <button
              type="submit"
              disabled={loading || !query.trim()}
              className="px-6 bg-black hover:bg-gray-800 disabled:opacity-50 text-white rounded-sm transition shadow-lg flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default JewelryStylist;
