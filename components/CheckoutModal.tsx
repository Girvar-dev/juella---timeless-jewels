
import React, { useEffect, useState } from 'react';
import { X, ShieldCheck, CreditCard, User, Mail, MapPin } from 'lucide-react';
import { formatINR } from '../utils/currency';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
  total: number;
}

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose, onSuccess, total }) => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  useEffect(() => {
    if (!isOpen) {
      setStep(1);
      setFormData({
        name: '',
        email: '',
        address: '',
        city: '',
        zip: '',
        cardNumber: '',
        expiry: '',
        cvv: ''
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < 2) setStep(step + 1);
    else onSuccess();
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-md" onClick={onClose}></div>
      <div className="relative w-full max-w-lg bg-white shadow-2xl rounded-sm overflow-hidden flex flex-col max-h-[90vh]">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center">
          <h2 className="text-xl font-serif">Checkout</h2>
          <button onClick={onClose} className="p-2 hover:bg-gray-50 rounded-full transition"><X className="w-5 h-5" /></button>
        </div>

        <div className="p-8 overflow-y-auto">
          <div className="flex justify-between mb-10">
            <div className={`flex items-center gap-2 ${step >= 1 ? 'text-black' : 'text-gray-300'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] border ${step >= 1 ? 'bg-black text-white border-black' : 'border-gray-200'}`}>1</div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Shipping</span>
            </div>
            <div className="flex-1 border-t border-gray-100 mx-4 self-center"></div>
            <div className={`flex items-center gap-2 ${step >= 2 ? 'text-black' : 'text-gray-300'}`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] border ${step >= 2 ? 'bg-black text-white border-black' : 'border-gray-200'}`}>2</div>
              <span className="text-[10px] font-bold uppercase tracking-widest">Payment</span>
            </div>
          </div>

          <form onSubmit={handleNext} className="space-y-6">
            {step === 1 ? (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input required name="name" value={formData.name} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="Jane Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input required type="email" name="email" value={formData.email} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="jane@example.com" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Address</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input required name="address" value={formData.address} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="123 Timeless St" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">City</label>
                    <input required name="city" value={formData.city} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="New York" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Zip Code</label>
                    <input required name="zip" value={formData.zip} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="10001" />
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-4 animate-in fade-in slide-in-from-right-4 duration-300">
                <div className="bg-gray-50 p-4 rounded-sm flex items-center justify-between mb-4">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Total to pay</span>
                  <span className="text-xl font-serif text-black">{formatINR(total)}</span>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Card Number</label>
                  <div className="relative">
                    <CreditCard className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
                    <input required name="cardNumber" value={formData.cardNumber} onChange={handleChange} className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="0000 0000 0000 0000" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">Expiry (MM/YY)</label>
                    <input required name="expiry" value={formData.expiry} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="12/26" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-gray-500">CVV</label>
                    <input required name="cvv" value={formData.cvv} onChange={handleChange} className="w-full px-4 py-3 border border-gray-200 rounded-sm focus:outline-none focus:border-black text-sm" placeholder="123" />
                  </div>
                </div>
                <div className="flex items-center gap-2 py-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-500" />
                  <span className="text-[10px] text-gray-400 font-medium">Your payment information is encrypted and secure.</span>
                </div>
              </div>
            )}

            <button type="submit" className="w-full py-4 bg-black text-white text-[11px] font-bold uppercase tracking-[0.2em] hover:bg-gray-800 transition shadow-lg mt-4">
              {step === 1 ? 'Continue to Payment' : `Pay ${formatINR(total)}`}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CheckoutModal;
