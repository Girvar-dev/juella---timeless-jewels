import React from 'react';
import { X, CheckCircle2, Mail, Phone, MapPin } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'about' | 'contact' | 'success';
}

export const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose, type }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-white shadow-2xl rounded-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-serif">
            {type === 'about' && 'About ThreadHaus'}
            {type === 'contact' && 'Contact Us'}
            {type === 'success' && 'Order Confirmed'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-8 text-center sm:text-left">
          {type === 'about' && (
            <div className="space-y-4">
              <p className="text-gray-600 text-sm leading-relaxed">
                ThreadHaus creates premium T-shirts with elevated cuts, long-lasting fabric, and modern everyday styling.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed">
                Our Annual Tee Club is designed for people who want a curated wardrobe: 5 tees per year, delivered across seasonal drops.
              </p>
            </div>
          )}

          {type === 'contact' && (
            <div className="space-y-6">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Contact Name</h4>
                <p className="text-sm text-gray-600">Girvar Singh</p>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Email</h4>
                  <p className="text-sm text-gray-600">support@happyhoursdeals.store , i.am.ask.arun@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Phone</h4>
                  <p className="text-sm text-gray-600">+191 7976388723</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gray-400 mt-1" />
                <div>
                  <h4 className="text-[10px] font-bold uppercase tracking-widest mb-1">Studio</h4>
                  <p className="text-sm text-gray-600">C-37, Mahadev Nagar,Murlipuar Scheme, Vaidh Ji Ka Chourha, Jaipur, Rajasthan 302013, India</p>
                </div>
              </div>
            </div>
          )}

          {type === 'success' && (
            <div className="py-8 flex flex-col items-center text-center space-y-6">
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-emerald-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-serif">Thanks for your order</h3>
                <p className="text-sm text-gray-500">Your T-shirt order is in progress. Confirmation details have been sent to your inbox.</p>
              </div>
              <button onClick={onClose} className="px-10 py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition">
                Continue Shopping
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
