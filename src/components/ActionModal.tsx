'use client';

import { useState } from 'react';
import { claimReliefRequest, verifyAndResolveRequest, requesterConfirmDelivery, ReliefRequest } from '@/lib/supabase';
import { X, MapPin, Phone, Navigation } from 'lucide-react';

type Props = {
  isOpen: boolean;
  onClose: () => void;
  request: ReliefRequest | null;
  userLat: number;
  userLng: number;
  onSuccess: () => void;
};

export default function ActionModal({ isOpen, onClose, request, userLat, userLng, onSuccess }: Props) {
  const [input, setInput] = useState('');
  const [note, setNote] = useState('');
  const [activeTab, setActiveTab] = useState<'pin' | 'requester'>('pin');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !request) return null;

  // Clear error when switching tabs or when modal opens/closes
  const handleTabChange = (tab: 'pin' | 'requester') => {
    setActiveTab(tab);
    setError(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      if (request.status === 'open') {
        const phoneRegex = /^(\+8801|01)[0-9]{9}$/;
        if (!phoneRegex.test(input)) {
          setError("Invalid phone format. Use 01XXXXXXXXX or +8801XXXXXXXXX");
          setSubmitting(false);
          return;
        }
        await claimReliefRequest(request.id, input);
        onSuccess();
        onClose();
      } else if (request.status === 'claimed') {
        if (activeTab === 'pin') {
            if (!/^[0-9]{4}$/.test(input)) {
                setError("Invalid 4-digit PIN.");
                setSubmitting(false);
                return;
            }
            const success = await verifyAndResolveRequest(request.id, input, note);
            if (!success) {
                setError("Invalid PIN.");
                setSubmitting(false);
                return;
            }
            onSuccess();
            onClose();
        } else {
            const phoneRegex = /^(\+8801|01)[0-9]{9}$/;
            if (!phoneRegex.test(input)) {
                setError("Invalid phone format.");
                setSubmitting(false);
                return;
            }
            const success = await requesterConfirmDelivery(request.id, input, note);
            if (!success) {
                setError("Phone does not match request.");
                setSubmitting(false);
                return;
            }
            onSuccess();
            onClose();
        }
      }
    } catch (err: any) {
      console.error(err);
      setError("An error occurred. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-[9999] flex items-center justify-center p-4">
      <div className="bg-white rounded-lg w-full max-w-md p-6 relative">
        <button onClick={onClose} className="absolute top-4 right-4"><X /></button>

        {request.status === 'open' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Claim Request</h2>
            <div>
                <p className="font-bold">{request.title}</p>
                <p className="text-sm text-gray-600">{request.category} • {request.area_name}</p>
            </div>
            <a href={`tel:${request.contact_phone}`} className="flex items-center gap-2 text-primary font-semibold"><Phone size={18}/> Call Requester: {request.contact_phone}</a>
            <a target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${request.lat},${request.lng}`} className="flex items-center gap-2 text-primary font-semibold"><Navigation size={18}/> Directions</a>

            <form onSubmit={handleSubmit} className="space-y-2">
                <input type="tel" placeholder="Your Phone (01XXXXXXXXX)" required className="w-full p-2 border rounded" value={input} onChange={e => setInput(e.target.value)} />
                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full bg-primary text-white py-2 rounded font-bold">{submitting ? 'Claiming...' : 'Claim Request'}</button>
            </form>
          </div>
        )}

        {request.status === 'claimed' && (
          <div className="space-y-4">
            <h2 className="text-xl font-bold">Verify & Resolve</h2>

            <div className="flex gap-2">
                <button className={`flex-1 py-1 rounded ${activeTab === 'pin' ? 'bg-primary text-white' : 'bg-gray-200'}`} onClick={() => handleTabChange('pin')}>Volunteer PIN</button>
                <button className={`flex-1 py-1 rounded ${activeTab === 'requester' ? 'bg-primary text-white' : 'bg-gray-200'}`} onClick={() => handleTabChange('requester')}>Resident Confirm</button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-2">
                {activeTab === 'pin' ? (
                    <input type="text" placeholder="4-digit Delivery PIN" required maxLength={4} className="w-full p-2 border rounded font-mono text-center text-xl tracking-widest" value={input} onChange={e => setInput(e.target.value.replace(/[^0-9]/g, ''))} />
                ) : (
                    <input type="tel" placeholder="Requester Phone (01XXXXXXXXX)" required className="w-full p-2 border rounded" value={input} onChange={e => setInput(e.target.value)} />
                )}

                <input type="text" placeholder="Handover Story / Note (Optional)" className="w-full p-2 border rounded" value={note} onChange={e => setNote(e.target.value)} />

                {error && <p className="text-red-500 text-sm">{error}</p>}
                <button type="submit" disabled={submitting} className="w-full bg-green-600 text-white py-2 rounded font-bold">{submitting ? 'Verifying...' : 'Verify & Resolve'}</button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
