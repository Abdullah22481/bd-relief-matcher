'use client';

import { useState } from 'react';
import { supabase } from '@/lib/supabase';
import { X, MapPin, Target, Copy, CheckCircle, AlertCircle } from 'lucide-react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  initialLat?: number;
  initialLng?: number;
};

export default function CreateRequestModal({ isOpen, onClose, initialLat, initialLng }: Props) {
  const [type, setType] = useState<'need' | 'offer'>('need');
  const [category, setCategory] = useState<'water' | 'food' | 'medicine' | 'power_bank' | 'boat' | 'shelter'>('water');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [areaName, setAreaName] = useState('');
  const [phone, setPhone] = useState('');
  const [lat, setLat] = useState<number | null>(initialLat || null);
  const [lng, setLng] = useState<number | null>(initialLng || null);
  const [claimPin, setClaimPin] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    if (lat === null || lng === null) {
      setErrorMessage("Please set a location on the map first");
      return;
    }

    // Validate phone (Bangladeshi mobile format: 01XXXXXXXXX or +8801XXXXXXXXX)
    const phoneRegex = /^(\+8801|01)[0-9]{9}$/;
    if (!phoneRegex.test(phone)) {
        setErrorMessage("Invalid phone format. Use 01XXXXXXXXX or +8801XXXXXXXXX");
        return;
    }

    setSubmitting(true);
    const pin = Math.floor(1000 + Math.random() * 9000).toString();

    // Use clean .insert([payload]) without .select() to avoid RLS issues
    const { error } = await supabase.from('relief_requests').insert([{
      type,
      category,
      title,
      description,
      lat,
      lng,
      area_name: areaName,
      contact_phone: phone,
      source: 'web',
      status: 'open',
      claim_pin: pin,
    }]);

    setSubmitting(false);
    if (error) {
      console.error('Insert error:', error);
      setErrorMessage(error.message || "Error submitting request. Please try again.");
    } else {
      setClaimPin(pin);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[9999] flex items-center justify-center p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl w-full max-w-md p-6 relative shadow-2xl border border-slate-200">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-1 rounded-full hover:bg-slate-100 text-slate-500 transition-colors"
        >
          <X size={20} />
        </button>

        {claimPin ? (
          <div className="text-center py-4">
            <div className="w-16 h-16 bg-[#059669]/10 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="text-[#059669] w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Request Live!</h2>
            <p className="text-slate-600 mb-6">Save your 4-digit Delivery PIN receipt:</p>
            <div className="text-6xl font-mono font-bold text-[#0B4F8A] bg-slate-50 py-6 rounded-lg mb-6 border border-slate-200 tracking-tighter">
              {claimPin}
            </div>
            <p className="text-sm text-slate-500 mb-8 px-4">
              Share this PIN with the volunteer <span className="font-bold text-slate-900">ONLY</span> when supplies arrive to mark this ticket resolved.
            </p>
            <div className="flex gap-3">
                <button
                  onClick={() => {
                    navigator.clipboard.writeText(claimPin);
                    alert("PIN copied to clipboard!");
                  }}
                  className="flex-1 flex items-center justify-center gap-2 bg-slate-100 text-slate-700 font-semibold px-4 py-3 rounded-lg hover:bg-slate-200 transition-colors"
                >
                  <Copy size={18} /> Copy PIN
                </button>
                <button
                  onClick={onClose}
                  className="flex-1 bg-[#0B4F8A] text-white font-semibold px-4 py-3 rounded-lg hover:bg-[#093d6b] transition-colors shadow-lg shadow-blue-900/10"
                >
                  Done
                </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <h2 className="text-2xl font-bold text-[#0B4F8A]">Post SOS / Offer</h2>
              <p className="text-slate-500 text-sm">Fill in the details to get or provide help.</p>
            </div>

            <div className="flex gap-2 p-1 bg-slate-100 rounded-lg">
              <button
                type="button"
                onClick={() => setType('need')}
                className={`flex-1 py-2 rounded-md font-bold transition-all ${type === 'need' ? 'bg-[#DC2626] text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}
              >
                Need Help (SOS)
              </button>
              <button
                type="button"
                onClick={() => setType('offer')}
                className={`flex-1 py-2 rounded-md font-bold transition-all ${type === 'offer' ? 'bg-[#059669] text-white shadow-md' : 'text-slate-600 hover:bg-slate-200'}`}
              >
                Have Supplies (Offer)
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
                {(['water', 'food', 'medicine', 'power_bank', 'boat', 'shelter'] as const).map(c => (
                    <button
                      type="button"
                      key={c}
                      onClick={() => setCategory(c)}
                      className={`p-2 border rounded-lg text-[10px] uppercase tracking-wider font-bold transition-all ${category === c ? 'border-[#0B4F8A] bg-[#0B4F8A]/5 text-[#0B4F8A] ring-1 ring-[#0B4F8A]' : 'border-slate-200 text-slate-500 hover:border-slate-300'}`}
                    >
                      {c.replace('_', ' ')}
                    </button>
                ))}
            </div>

            <div className="space-y-3">
              <input
                type="text"
                placeholder="Title (e.g., Need 10L water)"
                required
                minLength={3}
                className="w-full p-3 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B4F8A] focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                value={title}
                onChange={e => setTitle(e.target.value)}
              />
              <textarea
                placeholder="Description / Specific items"
                rows={2}
                className="w-full p-3 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B4F8A] focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                value={description}
                onChange={e => setDescription(e.target.value)}
              />
              <input
                type="text"
                placeholder="Area / Landmark Name"
                required
                className="w-full p-3 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B4F8A] focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                value={areaName}
                onChange={e => setAreaName(e.target.value)}
              />
              <input
                type="tel"
                placeholder="Contact Phone (01XXXXXXXXX)"
                required
                className="w-full p-3 bg-white text-slate-900 border border-slate-300 rounded-lg focus:ring-2 focus:ring-[#0B4F8A] focus:border-transparent outline-none transition-all placeholder:text-slate-400"
                value={phone}
                onChange={e => setPhone(e.target.value)}
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => {
                  if (navigator.geolocation) {
                    navigator.geolocation.getCurrentPosition(pos => {
                      setLat(pos.coords.latitude);
                      setLng(pos.coords.longitude);
                    });
                  }
                }}
                className={`flex-1 flex items-center justify-center gap-2 p-3 rounded-lg text-sm font-semibold transition-all ${lat !== null ? 'bg-[#059669]/10 text-[#059669] border border-[#059669]/20' : 'bg-slate-100 text-slate-700 border border-slate-200 hover:bg-slate-200'}`}
              >
                <MapPin className="w-4 h-4"/> {lat !== null ? 'Location Set' : 'Use Current GPS'}
              </button>
            </div>

            {errorMessage && (
              <div className="bg-red-50 text-[#DC2626] p-3 rounded-lg text-sm border border-red-100 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#0B4F8A] text-white py-4 rounded-xl font-bold text-lg hover:bg-[#093d6b] transition-all disabled:opacity-50 shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  Submitting...
                </>
              ) : 'Submit Request'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
