'use client';

import PublicShell from '@/components/PublicShell';
import { useLanguage } from '@/lib/languageContext';
import { ShieldAlert, BookOpen, Truck, MessageSquare, CheckCircle, Smartphone } from 'lucide-react';

export default function GuidesPage() {
  const { language } = useLanguage();

  const isEn = language === 'en';

  const content = {
    title: isEn ? 'Field Safety & Supply Preservation Guides' : 'মাঠ পর্যায়ের নিরাপত্তা এবং ত্রাণ সামগ্রী সংরক্ষণ গাইড',
    manuals: [
      {
        id: 1,
        title: isEn ? 'Safe Handover & Mutual Identity Verification' : 'নিরাপদ হস্তান্তর ও পরিচয় যাচাইকরণ',
        icon: ShieldAlert,
        points: [
          { subtitle: isEn ? 'Pre-Arrival Confirmation' : 'আগমন পূর্ব নিশ্চিতকরণ', text: isEn ? 'Volunteer calls to confirm roof color, floor, or landmark.' : 'ভলান্টিয়ার ছাদে রং, তলা বা ল্যান্ডমার্ক নিশ্চিত করতে কল করবে।' },
          { subtitle: isEn ? 'Last-4-Digit Match' : 'শেষ ৪ সংখ্যার মিল', text: isEn ? 'Verify phone number last 4 digits on claim card.' : 'ক্লেইম কার্ডে থাকা ফোন নম্বরের শেষ ৪ সংখ্যা যাচাই করুন।' },
          { subtitle: isEn ? 'Silent One-Tap Confirmation' : 'সাইলেন্ট ওয়ান-ট্যাপ কনফার্মেশন', text: isEn ? 'Tap "Resident: Confirm I Received Aid" directly on your phone.' : 'সরাসরি আপনার ফোনে "Resident: Confirm I Received Aid" ট্যাপ করুন।' },
        ]
      },
      {
        id: 2,
        title: isEn ? 'Priority Relief Items' : 'জরুরী ত্রাণ সামগ্রী',
        icon: BookOpen,
        points: [
          { subtitle: isEn ? 'Dry Food' : 'শুকনো খাবার', text: isEn ? 'Chira, Gur, Muri, high-protein biscuits.' : 'চিড়া, গুড়, মুড়ি, উচ্চ প্রোটিন বিস্কুট।' },
          { subtitle: isEn ? 'Water & Purification' : 'পানি ও বিশুদ্ধকরণ', text: isEn ? 'Sealed water, ORS, Halotab.' : 'সিল করা পানি, ওআরএস, হ্যালোট্যাব।' },
        ]
      },
      {
        id: 3,
        title: isEn ? 'Waterproof Transport' : 'ওয়াটারপ্রুফ পরিবহন',
        icon: Truck,
        points: [
          { subtitle: isEn ? 'Double-Layer Waterproofing' : 'ডাবল-লেয়ার ওয়াটারপ্রুফিং', text: isEn ? 'Zip-lock + thick polythene.' : 'জিপ-লক + মোটা পলিথিন।' },
          { subtitle: isEn ? 'Battery Safety' : 'ব্যাটারি নিরাপত্তা', text: isEn ? 'Wrap separately in non-conductive plastic.' : 'আলাদাভাবে নন-কন্ডাক্টিভ প্লাস্টিকে মুড়িয়ে রাখুন।' },
        ]
      },
      {
        id: 4,
        title: isEn ? '2G Offline SMS Card' : '২জি অফলাইন এসএমএস কার্ড',
        icon: Smartphone,
        points: [
          { subtitle: isEn ? 'Templates' : 'টেমপ্লেট', text: isEn ? 'SOS WATER, SOS MEDICINE, OFFER BOAT.' : 'SOS WATER, SOS MEDICINE, OFFER BOAT.' },
        ]
      }
    ]
  };

  return (
    <PublicShell>
      <div className="max-w-4xl mx-auto p-6">
        <h1 className="text-3xl font-bold text-[#0B4F8A] mb-8">{content.title}</h1>
        <div className="space-y-8">
          {content.manuals.map((manual) => {
            const Icon = manual.icon;
            return (
              <div key={manual.id} className="bg-white p-6 rounded-2xl border border-[#F0F7FF] shadow-sm">
                <div className="flex items-center gap-4 mb-4">
                  <div className="p-3 bg-[#F0F7FF] rounded-lg text-[#0B4F8A]">
                    <Icon size={24} />
                  </div>
                  <h2 className="text-xl font-bold text-slate-800">{manual.title}</h2>
                </div>
                <ul className="space-y-3">
                  {manual.points.map((point, index) => (
                    <li key={index} className="flex gap-2">
                      <CheckCircle className="text-[#059669] mt-1 shrink-0" size={18} />
                      <div>
                        <span className="font-bold text-slate-900">{point.subtitle}: </span>
                        <span className="text-slate-600">{point.text}</span>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </PublicShell>
  );
}
