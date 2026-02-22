import React, { useEffect, useState } from 'react';
import { UserProfile, Address } from '../types';

interface ProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: UserProfile;
  onUpdateUser: (user: UserProfile) => void;
}

const ProfileModal: React.FC<ProfileModalProps> = ({ isOpen, onClose, user, onUpdateUser }) => {
  const [activeTab, setActiveTab] = useState<'details' | 'addresses'>('details');
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState(user);

  useEffect(() => {
    if (isOpen) {
      setFormData(user);
      setIsEditing(false);
      setActiveTab('details');
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleSaveDetails = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateUser(formData);
    setIsEditing(false);
  };

  const handleAddAddress = () => {
    const newAddress: Address = {
      id: Date.now().toString(),
      label: 'New Address',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: '',
      isDefault: false,
    };
    setFormData({ ...formData, addresses: [...formData.addresses, newAddress] });
  };

  const handleUpdateAddress = (id: string, field: keyof Address, value: string) => {
    const updatedAddresses = formData.addresses.map(addr => 
      addr.id === id ? { ...addr, [field]: value } : addr
    );
    setFormData({ ...formData, addresses: updatedAddresses });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm transition-opacity" onClick={onClose} />
      
      <div className="relative bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl rounded-sm flex flex-col">
        <div className="p-6 border-b border-gray-100 flex justify-between items-center sticky top-0 bg-white z-10">
          <h2 className="text-2xl font-serif text-gray-900">My Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-black p-2">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="flex border-b border-gray-100">
          <button 
            onClick={() => setActiveTab('details')}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-colors ${activeTab === 'details' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Personal Details
          </button>
          <button 
            onClick={() => setActiveTab('addresses')}
            className={`flex-1 py-4 text-xs font-bold uppercase tracking-widest transition-colors ${activeTab === 'addresses' ? 'bg-black text-white' : 'text-gray-500 hover:bg-gray-50'}`}
          >
            Address Book
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'details' ? (
            <form onSubmit={handleSaveDetails} className="space-y-6">
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    disabled={!isEditing}
                    className="w-full border-gray-200 focus:border-black focus:ring-0 disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Email</label>
                  <input 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    disabled={!isEditing}
                    className="w-full border-gray-200 focus:border-black focus:ring-0 disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Phone</label>
                  <input 
                    type="tel" 
                    value={formData.phone || ''}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    disabled={!isEditing}
                    placeholder="+1 (555) 000-0000"
                    className="w-full border-gray-200 focus:border-black focus:ring-0 disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>
              </div>
              
              <div className="pt-4">
                {!isEditing ? (
                  <button type="button" onClick={() => setIsEditing(true)} className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition">
                    Edit Details
                  </button>
                ) : (
                  <div className="flex gap-4">
                    <button type="submit" className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition">
                      Save Changes
                    </button>
                    <button type="button" onClick={() => { setIsEditing(false); setFormData(user); }} className="border border-gray-200 text-gray-900 px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-50 transition">
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            </form>
          ) : (
            <div className="space-y-8">
              {formData.addresses.map((addr, idx) => (
                <div key={addr.id} className="border border-gray-100 p-6 relative group">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Label</label>
                      <input 
                        value={addr.label} 
                        onChange={(e) => handleUpdateAddress(addr.id, 'label', e.target.value)}
                        className="w-full border-none p-0 text-sm font-medium focus:ring-0 border-b border-transparent focus:border-black"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold uppercase text-gray-400 mb-1">Street</label>
                      <input 
                        value={addr.street} 
                        onChange={(e) => handleUpdateAddress(addr.id, 'street', e.target.value)}
                        className="w-full border-none p-0 text-sm text-gray-600 focus:ring-0 border-b border-transparent focus:border-black"
                      />
                    </div>
                    {/* Additional fields for City, State, Zip would go here similarly */}
                  </div>
                  <div className="mt-4 flex justify-end opacity-0 group-hover:opacity-100 transition-opacity">
                     <button 
                        onClick={() => {
                           const newAddrs = formData.addresses.filter(a => a.id !== addr.id);
                           setFormData({...formData, addresses: newAddrs});
                        }}
                        className="text-red-500 text-xs font-bold uppercase tracking-widest hover:text-red-700"
                     >Remove</button>
                  </div>
                </div>
              ))}
              <button onClick={handleAddAddress} className="w-full py-4 border border-dashed border-gray-300 text-gray-400 text-xs font-bold uppercase tracking-widest hover:border-black hover:text-black transition">
                + Add New Address
              </button>
              <button onClick={() => onUpdateUser(formData)} className="bg-black text-white px-8 py-3 text-xs font-bold uppercase tracking-widest hover:bg-gray-800 transition w-full">Save Address Book</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfileModal;
