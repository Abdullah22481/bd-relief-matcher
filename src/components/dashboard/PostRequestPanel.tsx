'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { supabase } from '@/lib/supabase';
import { useLanguage } from '@/lib/languageContext';
import { translations } from '@/lib/i18n';
import { MapPin, Copy, Navigation, Loader2, CheckCircle } from 'lucide-react';
import { SAVAR_COORDS } from '@/lib/geo';
import 'leaflet/dist/leaflet.css';

// Dynamic Map component
const MapComponent = dynamic(() => import('./MapComponent'), { ssr: false });

export default function PostRequestPanel({ onSuccess, onViewMap }: { onSuccess: () => void, onViewMap: () => void }) {
    const { language } = useLanguage();
    const t = translations[language];

    const [type, setType] = useState<'need' | 'offer'>('need');
    const [category, setCategory] = useState<string>('water');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [areaName, setAreaName] = useState('');
    const [contactPhone, setContactPhone] = useState('');
    const [lat, setLat] = useState(SAVAR_COORDS.lat);
    const [lng, setLng] = useState(SAVAR_COORDS.lng);
    const [submitting, setSubmitting] = useState(false);
    const [errorMsg, setErrorMsg] = useState('');
    const [createdPin, setCreatedPin] = useState<string | null>(null);
    const [copied, setCopied] = useState(false);
    const [gpsLoading, setGpsLoading] = useState(false);

    useEffect(() => {
        import('leaflet').then((L) => {
            delete (L.Icon.Default.prototype as any)._getIconUrl;
            L.Icon.Default.mergeOptions({
                iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
                iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
                shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
            });
        });
    }, []);

    const handleGetGps = () => {
        setGpsLoading(true);
        navigator.geolocation.getCurrentPosition(
            (pos) => {
                setLat(pos.coords.latitude);
                setLng(pos.coords.longitude);
                setGpsLoading(false);
            },
            () => {
                setLat(SAVAR_COORDS.lat);
                setLng(SAVAR_COORDS.lng);
                setGpsLoading(false);
            }
        );
    };

    const handleSubmit = async () => {
        if (!title || !contactPhone || !areaName) {
            setErrorMsg('Please fill in all fields');
            return;
        }
        setSubmitting(true);
        setErrorMsg('');
        const pin = Math.floor(1000 + Math.random() * 9000).toString();
        const { error } = await supabase.from('relief_requests').insert({
            type,
            category,
            title,
            description,
            area_name: areaName,
            contact_phone: contactPhone,
            lat,
            lng,
            claim_pin: pin,
            status: 'open',
            source: 'web'
        });
        if (error) {
            setErrorMsg('Submission failed. Please try again.');
        } else {
            setCreatedPin(pin);
            onSuccess();
        }
        setSubmitting(false);
    };

    const copyPin = () => {
        if (createdPin) {
            navigator.clipboard.writeText(createdPin);
            setCopied(true);
            setTimeout(() => setCopied(false), 2000);
        }
    };

    return (
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-6 min-w-0">
            <div className="lg:col-span-7 min-w-0 space-y-4">
                <h2 className="text-2xl font-bold text-zinc-900">{t.postSosOffer}</h2>
                <div className="flex gap-4 p-1 bg-zinc-100 rounded-lg">
                    <button type="button" onClick={() => setType('need')} className={`flex-1 p-3 rounded-md font-bold shadow-sm ${type === 'need' ? 'bg-[#DC2626] text-white' : 'bg-white text-zinc-600'}`}>Need Help (SOS)</button>
                    <button type="button" onClick={() => setType('offer')} className={`flex-1 p-3 rounded-md font-bold shadow-sm ${type === 'offer' ? 'bg-[#059669] text-white' : 'bg-white text-zinc-600'}`}>Have Supplies (Offer)</button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                    {[
                        { key: 'water', en: 'Water', bn: 'পানি' },
                        { key: 'food', en: 'Food', bn: 'খাবার' },
                        { key: 'medicine', en: 'Medicine', bn: 'ওষুধ' },
                        { key: 'power_bank', en: 'Power Bank', bn: 'পাওয়ার ব্যাংক' },
                        { key: 'boat', en: 'Boat', bn: 'নৌকা' },
                        { key: 'shelter', en: 'Shelter', bn: 'আশ্রয়কেন্দ্র' }
                    ].map(c => (
                        <button key={c.key} type="button" onClick={() => setCategory(c.key)} className={`p-3 border rounded-lg text-sm font-bold ${category === c.key ? 'border-[#0B4F8A] bg-[#0B4F8A] text-white' : 'border-zinc-200'}`}>
                            {language === 'bn' ? c.bn : c.en}
                        </button>
                    ))}
                </div>
                <input type="text" placeholder="Title" value={title} onChange={e => setTitle(e.target.value)} className="w-full p-3 border border-zinc-300 rounded-lg" />
                <textarea placeholder="Description..." value={description} onChange={e => setDescription(e.target.value)} className="w-full p-3 border border-zinc-300 rounded-lg h-24" />
                <input type="text" placeholder="Area / Landmark Name" value={areaName} onChange={e => setAreaName(e.target.value)} className="w-full p-3 border border-zinc-300 rounded-lg" />
                <input type="tel" placeholder="BD Phone (01XXXXXXXXX)" value={contactPhone} onChange={e => setContactPhone(e.target.value)} className="w-full p-3 border border-zinc-300 rounded-lg" />
                {errorMsg && <p className="text-red-500 text-sm font-bold">{errorMsg}</p>}
                <div className="flex gap-2">
                    <button type="button" onClick={handleGetGps} className="flex-1 p-3 border border-zinc-300 rounded-lg text-sm font-bold hover:bg-zinc-50 flex items-center justify-center gap-2">
                        {gpsLoading ? <Loader2 className="animate-spin" /> : <MapPin size={16} />} Use My Current GPS
                    </button>
                    <button type="submit" onClick={handleSubmit} disabled={submitting} className="flex-1 p-3 bg-[#0B4F8A] text-white rounded-lg font-bold hover:bg-blue-900">{submitting ? 'Submitting...' : 'Submit Request'}</button>
                </div>
            </div>
            <div className="lg:col-span-5 min-w-0 space-y-4">
                <div className="h-[300px] rounded-xl overflow-hidden border border-slate-200 min-w-0">
                    <MapComponent lat={lat} lng={lng} setLat={setLat} setLng={setLng} />
                </div>
                <div className={`p-6 rounded-xl border border-[#0B4F8A]/20 border-dashed space-y-3 ${createdPin ? 'bg-[#F0F7FF]' : 'bg-zinc-50'} min-w-0`}>
                    {createdPin ? (
                        <>
                            <h3 className="font-bold text-[#0B4F8A]">Success! Your 4-Digit Delivery PIN</h3>
                            <p className="text-4xl font-mono font-bold text-zinc-900 tracking-widest">{createdPin}</p>
                            <div className="flex gap-2">
                                <button onClick={copyPin} className="flex-1 p-2 bg-white border border-zinc-300 rounded text-sm font-bold flex items-center justify-center gap-2">
                                    {copied ? <CheckCircle size={16} className="text-green-500" /> : <Copy size={16} />} Copy PIN
                                </button>
                                <button onClick={onViewMap} className="flex-1 p-2 bg-[#0B4F8A] text-white rounded text-sm font-bold">View on Live Map →</button>
                            </div>
                        </>
                    ) : (
                        <h3 className="font-bold text-zinc-500">Ready to Broadcast...</h3>
                    )}
                </div>
            </div>
        </div>
    );
}

