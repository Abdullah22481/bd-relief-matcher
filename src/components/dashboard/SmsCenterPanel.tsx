'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/languageContext';
import { translations } from '@/lib/i18n';
import { Copy, ChevronDown, ChevronUp, Send, CheckCircle, MapPin, MessageSquare } from 'lucide-react';

interface SmsCenterPanelProps {
  onSuccess: () => void;
  onViewMap: () => void;
}

export default function SmsCenterPanel({ onSuccess, onViewMap }: SmsCenterPanelProps) {
  const { language } = useLanguage();
  const t = translations[language];

  const [smsType, setSmsType] = useState<'SOS' | 'OFFER'>('SOS');
  const [smsCategory, setSmsCategory] = useState('WATER');
  const [smsArea, setSmsArea] = useState('23.8583 90.2667');
  const [smsNote, setSmsNote] = useState('Need drinking water in Savar');
  const [simPhone, setSimPhone] = useState('01712345678');
  const [simMessage, setSimMessage] = useState('');
  const [simSending, setSimSending] = useState(false);
  const [simReply, setSimReply] = useState<string | null>(null);
  const [showGatewaySetup, setShowGatewaySetup] = useState(false);
  const [copied, setCopied] = useState(false);

  const generatedCommand = `${smsType} ${smsCategory} ${smsArea} ${smsNote}`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCommand);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSimSend = async () => {
    setSimSending(true);
    try {
      const response = await fetch('/api/sms-webhook', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          from: simPhone,
          text: simMessage,
          timestamp: new Date().toISOString(),
        }),
      });
      const data = await response.json();
      if (data.pin) {
        setSimReply(`Delivery CONFIRMED. Your 4-Digit PIN: ${data.pin}. Do not share until supplies received.`);
      } else {
        setSimReply(`Error: ${data.error || 'Unknown error'}`);
      }
    } catch (err) {
      setSimReply('Error sending SMS. Please try again.');
    } finally {
      setSimSending(false);
    }
  };

  const handleLoadIntoSimulator = () => {
    setSimMessage(generatedCommand);
  };

  const categoryOptions = [
    { value: 'WATER', label: language === 'bn' ? t.categoryWater : t.categoryWater },
    { value: 'FOOD', label: language === 'bn' ? t.categoryFood : t.categoryFood },
    { value: 'MEDICINE', label: language === 'bn' ? t.categoryMedicine : t.categoryMedicine },
    { value: 'POWER_BANK', label: language === 'bn' ? t.categoryPowerBank : t.categoryPowerBank },
    { value: 'BOAT', label: language === 'bn' ? t.categoryBoat : t.categoryBoat },
    { value: 'SHELTER', label: language === 'bn' ? t.categoryShelter : t.categoryShelter },
  ];

  const typeOptions = [
    { value: 'SOS', label: t.sos },
    { value: 'OFFER', label: t.offer },
  ];

  return (
    <div className="grid md:grid-cols-2 gap-6">
      {/* Left Column: Builder & Guide */}
      <div className="space-y-6">
        <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
          <h2 className="text-xl font-bold mb-4">{t.smsCommandBuilder}</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-bold text-zinc-600 mb-1">{t.selectType}</label>
              <select value={smsType} onChange={(e) => setSmsType(e.target.value as any)} className="w-full p-2 border border-zinc-300 rounded">
                {typeOptions.map(opt => <option key={opt.value} value={opt.value}>{opt.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-600 mb-1">{t.selectCategory}</label>
              <select value={smsCategory} onChange={(e) => setSmsCategory(e.target.value)} className="w-full p-2 border border-zinc-300 rounded">
                {categoryOptions.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-600 mb-1">{t.enterArea}</label>
              <input value={smsArea} onChange={(e) => setSmsArea(e.target.value)} className="w-full p-2 border border-zinc-300 rounded" placeholder="Lat Lng or Area Name" />
            </div>
            <div>
              <label className="block text-sm font-bold text-zinc-600 mb-1">Note / Message</label>
              <input value={smsNote} onChange={(e) => setSmsNote(e.target.value)} className="w-full p-2 border border-zinc-300 rounded" />
            </div>
            <div className="bg-zinc-900 p-3 rounded font-mono text-white text-sm break-all">{generatedCommand}</div>
            <div className="flex gap-2">
              <button onClick={copyToClipboard} className="flex-1 bg-zinc-200 py-2 rounded font-bold flex items-center justify-center gap-2">
                {copied ? <CheckCircle size={16} className="text-green-500" /> : <Copy size={16} />}
                {copied ? (language === 'bn' ? 'কপি হয়েছে!' : 'Copied!') : t.copySmsText}
              </button>
              <button onClick={handleLoadIntoSimulator} className="flex-1 bg-[#0B4F8A] text-white py-2 rounded font-bold flex items-center justify-center gap-2">
                <MapPin size={16} /> {t.loadIntoSimulator}
              </button>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
          <button onClick={() => setShowGatewaySetup(!showGatewaySetup)} className="w-full p-4 flex justify-between items-center font-bold bg-zinc-50">
            {t.realGatewaySetup} {showGatewaySetup ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
          </button>
          {showGatewaySetup && (
            <div className="p-4 border-t border-zinc-200 text-sm space-y-4">
              <div className="space-y-2">
                <p className="font-bold">{t.gatewayEndpoint}</p>
                <code className="bg-zinc-100 p-2 rounded block text-xs break-all">POST {window.location.origin}/api/sms-webhook</code>
              </div>
              <div className="space-y-2">
                <p className="font-bold">{t.gatewayMethod}</p>
                <code className="bg-zinc-100 p-2 rounded block text-xs">POST</code>
              </div>
              <div className="space-y-2">
                <p className="font-bold">{t.gatewayParams}</p>
                <code className="bg-zinc-100 p-2 rounded block text-xs break-all">{JSON.stringify({ from: '017XXXXXXXX', text: 'SOS WATER 23.8583 90.2667 Need water', timestamp: new Date().toISOString() }, null, 2)}</code>
              </div>
              <div className="space-y-2">
                <p className="font-bold">{t.gatewayHeaders}</p>
                <code className="bg-zinc-100 p-2 rounded block text-xs">Content-Type: application/json</code>
              </div>
              <div className="space-y-2">
                <p className="font-bold">{t.gatewayExample}</p>
                <code className="bg-zinc-100 p-2 rounded block text-xs break-all">{`curl -X POST YOUR_DOMAIN/api/sms-webhook -H "Content-Type: application/json" -d '{"from":"01712345678","text":"SOS WATER 23.8583 90.2667 Need water","timestamp":"..."}'`}</code>
              </div>
              <hr className="border-zinc-200" />
              <div className="space-y-2">
                <p className="font-bold">{t.gatewayAndroid}</p>
                <p className="text-zinc-600">{t.gatewayAndroidDesc}</p>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Right Column: Simulator */}
      <div className="bg-slate-900 rounded-3xl p-6 shadow-2xl flex flex-col items-center">
        <div className="w-full max-w-sm bg-white rounded-2xl p-4 space-y-4">
          <h3 className="text-lg font-bold text-center text-slate-900">{t.mobileSmsSimulator}</h3>
          <input value={simPhone} onChange={e => setSimPhone(e.target.value)} className="w-full p-2 border border-zinc-300 rounded font-mono" placeholder={t.phonePlaceholder} />
          <textarea value={simMessage} onChange={e => setSimMessage(e.target.value)} className="w-full p-2 border border-zinc-300 rounded h-24" placeholder="Type SMS message..." />
          <button onClick={handleSimSend} disabled={simSending} className="w-full bg-[#059669] text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2">
            {simSending ? t.sending : <><Send size={16} /> {t.sendTestSms}</>}
          </button>

          {simReply && (
            <div className="mt-6 border-t pt-4 space-y-4">
              <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl space-y-2">
                <div className="flex items-center gap-2 text-emerald-700 font-bold">
                  <MessageSquare size={18} /> {t.simulatorReply}
                </div>
                <p className="text-sm text-zinc-800 font-mono text-center text-lg">{simReply}</p>
              </div>
              <button onClick={() => { onSuccess(); onViewMap(); }} className="w-full bg-[#0B4F8A] text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2">
                <MapPin size={16} /> {t.viewPinOnMap}
              </button>
            </div>
          )}
          {!simReply && (
            <p className="text-center text-zinc-500 text-sm">{t.noReplyYet}</p>
          )}
        </div>
      </div>
    </div>
  );
}
