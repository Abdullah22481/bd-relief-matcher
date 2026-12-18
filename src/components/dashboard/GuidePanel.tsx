'use client';

import React, { useState } from 'react';
import { useLanguage } from '@/lib/languageContext';
import { translations } from '@/lib/i18n';
import { AlertCircle, CheckSquare, Phone, BookOpen, ExternalLink, Shield, MapPin } from 'lucide-react';

interface GuidePanelProps {
  onOpenPost: () => void;
  onOpenMap: () => void;
}

export default function GuidePanel({ onOpenPost, onOpenMap }: GuidePanelProps) {
  const { language, t } = useLanguage();

  const [checklist, setChecklist] = useState([false, false, false, false, false, false]);
  const readyCount = checklist.filter(Boolean).length;

  const checklistItems = [
    t('checklistCallVerified'),
    t('checklistDigitsMatched'),
    t('checklistWaterproofed'),
    t('checklistInsulated'),
    'Boat weight distribution balance', // No translation in i18n yet, will use fallback
    'Clear verbal confirmation of supply drop', // No translation in i18n yet, will use fallback
  ];

  return (
    <div className="space-y-6">
      {/* Section A: Legend */}
      <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">{t('quickLegend')}</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { color: '#DC2626', title: t('legendSos'), desc: t('legendSosDesc') },
            { color: '#059669', title: t('legendOffer'), desc: t('legendOfferDesc') },
            { color: '#D97706', title: t('legendClaimed'), desc: t('legendClaimedDesc') },
          ].map((item, i) => (
            <div key={i} className="bg-white p-4 rounded-xl border-l-4 border border-zinc-200 shadow-sm flex items-start gap-3">
              <div className="w-4 h-4 rounded-full mt-1" style={{ backgroundColor: item.color }} />
              <div>
                  <p className="font-bold text-sm">{item.title}</p>
                  <p className="text-xs text-zinc-500">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section B: 3-Step Rescue Flow */}
      <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">{t('rescueFlow')}</h2>
        <div className="grid md:grid-cols-3 gap-4">
          {[
            { step: t('step1'), desc: t('step1Desc'), icon: MapPin, color: '#DC2626' },
            { step: t('step2'), desc: t('step2Desc'), icon: Shield, color: '#D97706' },
            { step: t('step3'), desc: t('step3Desc'), icon: CheckSquare, color: '#059669' },
          ].map((item, i) => (
            <div key={i} className="p-4 rounded-xl border border-zinc-200 relative">
              <div className="absolute -top-3 left-3 w-6 h-6 rounded-full flex items-center justify-center text-white font-bold text-sm" style={{ backgroundColor: item.color }}>
                {i + 1}
              </div>
              <div className="pt-4">
                <div className="flex items-center gap-2 mb-2">
                  <item.icon size={20} style={{ color: item.color }} />
                  <p className="font-bold text-sm">{item.step}</p>
                </div>
                <p className="text-xs text-zinc-600">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Section C: Checklist */}
      <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-bold">{t('handoverChecklist')}</h2>
            <span className="font-bold bg-blue-100 text-blue-800 px-3 py-1 rounded-full">{readyCount} / {checklistItems.length} Ready</span>
        </div>
        <div className="grid md:grid-cols-2 gap-3">
            {checklistItems.map((task, i) => (
                <button key={i} onClick={() => setChecklist(prev => prev.map((v, idx) => idx === i ? !v : v))} className={`p-3 border rounded-lg flex items-center gap-3 text-sm ${checklist[i] ? 'bg-green-50 border-green-200' : 'bg-white border-zinc-200 hover:border-green-300'}`}>
                    <CheckSquare size={18} className={checklist[i] ? 'text-green-600' : 'text-zinc-300'} /> {task}
                </button>
            ))}
        </div>
      </div>

      {/* Section D: Hotlines */}
      <div className="bg-white p-6 rounded-xl border border-zinc-200 shadow-sm">
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">{t('emergencyHotlines')}</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[
                { label: t('hotline999'), tel: '999' },
                { label: t('hotline16163'), tel: '16163' },
                { label: t('hotline1090'), tel: '1090' },
                { label: t('faqLink'), link: '/faq' },
            ].map((h, i) => (
                h.tel ? (
                    <a key={i} href={`tel:${h.tel}`} className="bg-zinc-100 p-4 rounded-lg text-center flex flex-col items-center gap-2 hover:bg-zinc-200 font-bold text-sm">
                        <Phone size={20} /> {h.label}
                    </a>
                ) : (
                    <a key={i} href={h.link} className="bg-[#0B4F8A] text-white p-4 rounded-lg text-center flex flex-col items-center gap-2 hover:bg-blue-900 font-bold text-sm">
                        <ExternalLink size={20} /> {h.label}
                    </a>
                )
            ))}
        </div>
        <div className="mt-4 flex gap-4">
          <a href="/guides" className="flex-1 bg-blue-50 text-blue-700 p-4 rounded-lg text-center font-bold hover:bg-blue-100">{t('guidesLink')}</a>
          <a href="/faq" className="flex-1 bg-emerald-50 text-emerald-700 p-4 rounded-lg text-center font-bold hover:bg-emerald-100">{t('faqLink')}</a>
        </div>
      </div>
    </div>
  );
}