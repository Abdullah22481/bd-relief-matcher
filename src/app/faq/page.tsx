'use client';

import { useState } from 'react';
import PublicShell from '@/components/PublicShell';
import { useLanguage } from '@/lib/languageContext';
import { Search, ChevronDown, ChevronUp, X } from 'lucide-react';

type FAQItem = {
  id: number;
  category: string;
  en: { q: string; a: string };
  bn: { q: string; a: string };
};

const faqData: FAQItem[] = [
  // Category 1: App, PIN & 2G SMS (6)
  {
    id: 1,
    category: '1',
    en: { q: 'How do I request help if 4G/5G mobile internet is completely down?', a: 'You can use 2G SMS. Send a text to our designated number with your GPS coordinates and request details in the specified format available on our emergency flyer. Our system automatically processes these to log your rescue mission.' },
    bn: { q: 'মোবাইল ইন্টারনেট (4G/5G) না থাকলে কীভাবে সাহায্য চাইব?', a: 'আপনি ২জি এসএমএস ব্যবহার করতে পারেন। আমাদের নির্ধারিত নম্বরে আপনার জিপিএস কোঅর্ডিনেট এবং অনুরোধের বিস্তারিত আমাদের জরুরী ফ্লায়ারে উল্লেখিত ফরম্যাটে টেক্সট করুন। আমাদের সিস্টেম স্বয়ংক্রিয়ভাবে এগুলো প্রসেস করে আপনার উদ্ধার মিশন লগ করবে।' }
  },
  {
    id: 2,
    category: '1',
    en: { q: 'Do I have to shout my 4-digit PIN across floodwater?', a: 'No, absolutely not. Never shout your PIN. Show your phone screen to the volunteer, or they can verify using your caller ID or the last 4 digits of your phone number for identity checks.' },
    bn: { q: 'বন্যা পরিস্থিতির মধ্যে কি আমার ৪ সংখ্যার পিন চিৎকার করে বলতে হবে?', a: 'না, একেবারেই না। পিন কখনই চিৎকার করে বলবেন না। আপনার ফোনের স্ক্রিন ভলান্টিয়ারকে দেখান, অথবা তারা আপনার কলার আইডি বা আপনার ফোন নম্বরের শেষ ৪ সংখ্যা ব্যবহার করে পরিচয় যাচাই করতে পারবে।' }
  },
  {
    id: 3,
    category: '1',
    en: { q: 'How do I know the person arriving is my real volunteer?', a: 'Check the phone number on your app ticket, pre-arrival call verification, and ask for their ID. Verify they match the volunteer details provided in your accepted mission ticket.' },
    bn: { q: 'আগত ব্যক্তি যে আমার আসল ভলান্টিয়ার, তা কীভাবে বুঝব?', a: 'আপনার অ্যাপ টিকিটে থাকা ফোন নম্বরটি যাচাই করুন, আসার আগে কল ভেরিফিকেশন করুন এবং তাদের আইডি কার্ড দেখুন। নিশ্চিত করুন যে তারা আপনার গৃহীত মিশন টিকিটে দেওয়া ভলান্টিয়ারের বিবরণের সাথে মিলে যাচ্ছে।' }
  },
  {
    id: 4,
    category: '1',
    en: { q: 'Can two volunteers accidentally go to the same house?', a: 'No. We use atomic claim locking. Once a volunteer accepts a request, the mission is locked in the system and invisible to others, preventing duplicate visits.' },
    bn: { q: 'দুজন ভলান্টিয়ার কি ভুলবশত একই বাড়িতে চলে যেতে পারে?', a: 'না। আমরা অ্যাটমিক ক্লেইম লকিং ব্যবহার করি। একবার একজন ভলান্টিয়ার একটি অনুরোধ গ্রহণ করলে, মিশনটি সিস্টেমে লক হয়ে যায় এবং অন্যদের কাছে অদৃশ্য হয়ে যায়, যা একাধিক ভিজিট প্রতিরোধ করে।' }
  },
  {
    id: 5,
    category: '1',
    en: { q: 'Is BD Relief Matcher 100% free?', a: 'Yes. The platform is completely free for both residents requesting help and volunteers providing it.' },
    bn: { q: 'বিডি রিলিফ ম্যাচার কি ১০০% ফ্রি?', a: 'হ্যাঁ। প্ল্যাটফর্মটি সাহায্যপ্রার্থী বাসিন্দা এবং সাহায্যকারী ভলান্টিয়ার উভয়ের জন্যই সম্পূর্ণ ফ্রি।' }
  },
  {
    id: 6,
    category: '1',
    en: { q: 'What happens to my request after supplies are delivered?', a: 'Your request moves to the Verified Mission Archive, which can be viewed on our /success-cases page.' },
    bn: { q: 'সরবরাহ পৌঁছে দেওয়ার পর আমার অনুরোধের কী হয়?', a: 'আপনার অনুরোধটি ভেরিফাইড মিশন আর্কাইভে চলে যায়, যা আমাদের /success-cases পেজে দেখা যাবে।' }
  },
  // Category 2: Before Supplies Arrive (6)
  {
    id: 7,
    category: '2',
    en: { q: 'How should I ration limited drinking water?', a: 'Take small sips, prioritize children, the elderly, and the sick. Never drink raw floodwater.' },
    bn: { q: 'সীমিত খাবার পানি কীভাবে রেশন করব?', a: 'ছোট ছোট চুমুক দিন, শিশু, বৃদ্ধ এবং অসুস্থদের অগ্রাধিকার দিন। বন্যার পানি কখনই সরাসরি পান করবেন না।' }
  },
  {
    id: 8,
    category: '2',
    en: { q: 'How can I make emergency drinking water safe?', a: 'Boil for 1-3 minutes, use Halotab/chlorine tablets as per directions, or collect rainwater in clean containers.' },
    bn: { q: 'জরুরী খাবার পানি কীভাবে নিরাপদ করব?', a: '১-৩ মিনিট ফুটিয়ে নিন, নির্দেশ অনুযায়ী হ্যালোট্যাব/ক্লোরিন ট্যাবলেট ব্যবহার করুন, অথবা পরিষ্কার পাত্রে বৃষ্টির পানি সংগ্রহ করুন।' }
  },
  {
    id: 9,
    category: '2',
    en: { q: 'Phone battery low? How to keep it alive?', a: 'Turn off data/Wi-Fi/Bluetooth, use Airplane Mode between 15-minute check-ins, send one SMS first.' },
    bn: { q: 'ফোনের ব্যাটারি কম? কীভাবে টিকিয়ে রাখব?', a: 'ডেটা/ওয়াইফাই/ব্লুটুথ বন্ধ রাখুন, ১৫-মিনিটের চেকের মাঝে এয়ারপ্লেন মোড ব্যবহার করুন, প্রথমে একটি এসএমএস পাঠান।' }
  },
  {
    id: 10,
    category: '2',
    en: { q: 'Where to store NID, medicine, food?', a: 'High shelves, double-wrapped polythene bags, waterproof containers.' },
    bn: { q: 'এনআইডি, ওষুধ, খাবার কোথায় রাখব?', a: 'উঁচু তাক, ডাবল পলিথিন ব্যাগ, জলরোধী পাত্রে রাখুন।' }
  },
  {
    id: 11,
    category: '2',
    en: { q: 'How to tell if food spoiled?', a: 'Check smell, slime, bulging. Avoid cooked food left unrefrigerated over 6 hours.' },
    bn: { q: 'খাবার নষ্ট হয়েছে কি না কীভাবে বুঝব?', a: 'গন্ধ, পিচ্ছিলতা বা ফুলে যাওয়া চেক করুন। ৬ ঘণ্টার বেশি ফ্রিজ ছাড়া রাখা রান্না করা খাবার এড়িয়ে চলুন।' }
  },
  {
    id: 12,
    category: '2',
    en: { q: 'Should I wade through floodwater?', a: 'No, stay on high ground. Hidden dangers like manholes, snakes, and fast currents are life-threatening.' },
    bn: { q: 'বন্যার পানিতে কি হেঁটে যাওয়া উচিত?', a: 'না, উঁচু জায়গায় থাকুন। খোলা ম্যানহোল, সাপ এবং তীব্র স্রোতের মতো লুকানো বিপদ প্রাণঘাতী হতে পারে।' }
  },
  // Category 3: Signaling (5)
  {
    id: 13,
    category: '3',
    en: { q: 'How to signal from rooftop?', a: 'Wave bright cloth on bamboo pole, create large SOS/X on the roof.' },
    bn: { q: 'ছাদ থেকে কীভাবে সংকেত দেব?', a: 'বাঁশের মাথায় উজ্জ্বল কাপড় নাড়ান, ছাদে বড় করে এসওএস (SOS) বা এক্স (X) চিহ্ন তৈরি করুন।' }
  },
  {
    id: 14,
    category: '3',
    en: { q: 'Signal at night?', a: '3 short, 3 long, 3 short flashes with torch or phone screen. Use reflective material.' },
    bn: { q: 'রাতে কীভাবে সংকেত দেব?', a: 'টর্চ বা ফোনের স্ক্রিন দিয়ে ৩টি ছোট, ৩টি বড়, ৩টি ছোট ফ্লাশ দিন। রিফ্লেক্টিভ মেটেরিয়াল ব্যবহার করুন।' }
  },
  {
    id: 15,
    category: '3',
    en: { q: 'Attract attention if noisy?', a: 'Use a whistle in bursts of 3, or bang metal pots/spoons on grills.' },
    bn: { q: 'নয়েজের মধ্যে কীভাবে মনোযোগ আকর্ষণ করব?', a: 'বাঁশি ব্যবহার করুন (৩ বার), অথবা গ্রিল/পাইপের ওপর ধাতু বা চামচ দিয়ে আঘাত করুন।' }
  },
  {
    id: 16,
    category: '3',
    en: { q: 'What landmarks to include?', a: 'Mosque/school name, building color, floor level, signage.' },
    bn: { q: 'কী কী ল্যান্ডমার্ক উল্লেখ করব?', a: 'মসজিদ/স্কুলের নাম, ভবনের রঙ, তলা নম্বর, সাইনবোর্ড।' }
  },
  {
    id: 17,
    category: '3',
    en: { q: 'What if GPS pin is off?', a: 'Drag pin manually in the app or add floor/street directions in the description.' },
    bn: { q: 'জিপিএস পিন ভুল থাকলে কী করব?', a: 'অ্যাপে ম্যানুয়ালি পিন ড্র্যাগ করুন অথবা ডেসক্রিপশনে তলা/রাস্তার নির্দেশনা যোগ করুন।' }
  },
  // Category 4: Alone/Care (5)
  {
    id: 18,
    category: '4',
    en: { q: 'Trapped alone? First 5 steps?', a: '1. Power off, 2. Move items up, 3. SOS, 4. Notify family, 5. Stay near window.' },
    bn: { q: 'একাই আটকা পড়েছেন? প্রথম ৫টি পদক্ষেপ কী?', a: '১. বিদ্যুৎ বন্ধ করুন, ২. প্রয়োজনীয় জিনিস উপরে নিন, ৩. এসওএস পাঠান, ৪. পরিবারকে জানান, ৫. জানালার কাছে থাকুন।' }
  },
  {
    id: 19,
    category: '4',
    en: { q: 'Treat diarrhea/dehydration?', a: 'Give ORS (500ml) or homemade saline (6tsp sugar + 0.5tsp salt in 1L water) in small sips.' },
    bn: { q: 'ডায়রিয়া বা ডিহাইড্রেশনের চিকিৎসা কী?', a: 'ওআরএস (৫০০ মিলি) অথবা ঘরে তৈরি স্যালাইন (১ লিটার পানিতে ৬ চামচ চিনি + আধা চামচ লবণ) অল্প অল্প করে পান করান।' }
  },
  {
    id: 20,
    category: '4',
    en: { q: 'Treat cuts from dirty water?', a: 'Wash with clean soap/water, apply antiseptic, keep dry/covered.' },
    bn: { q: 'বন্যার পানিতে কাটা-ছেঁড়া কীভাবে সারাব?', a: 'পরিষ্কার সাবান/পানি দিয়ে ধোবেন, অ্যান্টিসেপটিক লাগান, শুকনো/ঢেকে রাখুন।' }
  },
  {
    id: 21,
    category: '4',
    en: { q: 'Precautions for babies/elderly?', a: 'Keep warm/dry, prioritize dry calorie food, note needs in SOS.' },
    bn: { q: 'শিশু/বৃদ্ধদের জন্য সতর্কতা কী?', a: 'উষ্ণ/শুকনো রাখুন, শুকনো খাবারকে অগ্রাধিকার দিন, এসওএস-এ তাদের বিশেষ প্রয়োজনের কথা উল্লেখ করুন।' }
  },
  {
    id: 22,
    category: '4',
    en: { q: 'How to stay calm overnight?', a: 'Controlled breathing, rotate watch shifts, keep dry clothes on.' },
    bn: { q: 'সারারাত শান্ত থাকার উপায় কী?', a: 'নিয়ন্ত্রিত শ্বাস-প্রশ্বাস, পালাক্রমে পাহারায় থাকা, শুকনো কাপড় পরে থাকা।' }
  },
  // Category 5: Disaster-Specific (6)
  {
    id: 23,
    category: '5',
    en: { q: 'Flash floods/Electrical danger?', a: 'Switch off main MCB before water reaches outlets. Do not touch wet walls.' },
    bn: { q: 'ফ্ল্যাশ ফ্লাড/বৈদ্যুতিক বিপদ?', a: 'পানি আউটলেটে পৌঁছানোর আগেই মেইন এমসিবি বন্ধ করুন। ভেজা দেয়াল স্পর্শ করবেন না।' }
  },
  {
    id: 24,
    category: '5',
    en: { q: 'Cyclones/Eye of the storm?', a: 'Evacuate before gale. Never go out during "eye" (calm), winds will return.' },
    bn: { q: 'ঘূর্ণিঝড়/আই অফ দ্য স্টর্ম কী?', a: 'ঝড় আসার আগেই সরে যান। ঝড়ের চোখের শান্ত সময়ে বাইরে যাবেন না, কারণ ঝড় আবার ফিরে আসবে।' }
  },
  {
    id: 25,
    category: '5',
    en: { q: 'Earthquake in Dhaka?', a: 'Drop, Cover, Hold On under sturdy table. Avoid elevators/stairs.' },
    bn: { q: 'ঢাকায় ভূমিকম্প হলে কী করবেন?', a: 'টেবিলের নিচে ড্রপ, কভার এবং হোল্ড অন করুন। লিফট/সিড়ি এড়িয়ে চলুন।' }
  },
  {
    id: 26,
    category: '5',
    en: { q: 'Urban waterlogging safety?', a: 'Avoid walking near submerged poles/drains.' },
    bn: { q: 'শহরের জলাবদ্ধতায় সতর্কতা?', a: 'পানির নিচের বৈদ্যুতিক খুঁটি বা ড্রেনের পাশ দিয়ে হাঁটা এড়িয়ে চলুন।' }
  },
  {
    id: 27,
    category: '5',
    en: { q: 'Fire/Gas leak after storm?', a: 'Do not flip switches/matches. Open windows, close cylinder, crawl low.' },
    bn: { q: 'ঝড় পরবর্তী আগুন বা গ্যাস লিকেজ?', a: 'সুইচ বা আগুন জ্বালাবেন না। জানালা খুলে দিন, সিলিন্ডার বন্ধ করুন, নিচু হয়ে বের হোন।' }
  },
  {
    id: 28,
    category: '5',
    en: { q: 'Returning to flooded home?', a: 'Check cracks, pests/snakes, electrical sockets, disinfect water tanks.' },
    bn: { q: 'বন্যা শেষে ঘরে ফেরা?', a: 'ফাটল, সাপ/পোকা, বৈদ্যুতিক সকেট চেক করুন, পানির ট্যাঙ্ক জীবাণুমুক্ত করুন।' }
  },
];

export default function FAQPage() {
  const { language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('0'); // 0 for All
  const [openId, setOpenId] = useState<number | null>(null);

  const categories = [
    { id: '0', en: 'All (28)', bn: 'সব (২৮)' },
    { id: '1', en: 'App, PIN & 2G SMS (6)', bn: 'অ্যাপ, পিন ও ২জি এসএমএস (৬)' },
    { id: '2', en: 'Before Supplies Arrive (6)', bn: 'ত্রাণ আসার আগে (৬)' },
    { id: '3', en: 'Signaling Rescuers (5)', bn: 'উদ্ধারকারীকে সংকেত (৫)' },
    { id: '4', en: 'Alone & Medical Care (5)', bn: 'একাকী ও চিকিৎসা সেবা (৫)' },
    { id: '5', en: 'By Disaster Type (6)', bn: 'দুর্যোগের ধরন (৬)' },
  ];

  const filteredFaqs = faqData.filter(faq => {
    const matchesCategory = activeCategory === '0' || faq.category === activeCategory;
    const matchesSearch =
      faq.en.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.en.a.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.bn.q.includes(searchQuery) ||
      faq.bn.a.includes(searchQuery);
    return matchesCategory && matchesSearch;
  });

  return (
    <PublicShell>
      <div className="bg-gradient-to-b from-[#EFF6FF] to-white py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-[#0B4F8A] font-bold tracking-widest text-sm uppercase">28+ Essential Questions & Survival Protocols</span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#0B4F8A] mt-4 mb-6">Disaster Survival & Platform FAQ</h1>
          <p className="text-slate-600 text-lg mb-10">Everything you need to know about using BD Relief Matcher, signaling rescuers, surviving alone before supplies arrive, and handling specific disasters in Bangladesh.</p>

          <div className="relative max-w-xl mx-auto">
            <Search className="absolute left-4 top-3.5 text-slate-400" />
            <input
              type="text"
              placeholder={language === 'en' ? "Search questions..." : "প্রশ্ন অনুসন্ধান করুন..."}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-10 py-3 rounded-full border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#0B4F8A]"
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-4 top-3.5 text-slate-400">
                <X size={20} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map(cat => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium ${activeCategory === cat.id ? 'bg-[#0B4F8A] text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-[#0B4F8A]'}`}
            >
              {language === 'en' ? cat.en : cat.bn}
            </button>
          ))}
        </div>

        <div className="space-y-4">
          {filteredFaqs.map(faq => (
            <div key={faq.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id)}
                className="w-full text-left p-6 flex justify-between items-center"
              >
                <span className="font-bold text-slate-800">{language === 'en' ? faq.en.q : faq.bn.q}</span>
                {openId === faq.id ? <ChevronUp className="text-[#0B4F8A]" /> : <ChevronDown className="text-[#0B4F8A]" />}
              </button>
              {openId === faq.id && (
                <div className="px-6 pb-6 text-slate-600">
                  {language === 'en' ? faq.en.a : faq.bn.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 bg-[#0B4F8A] text-white p-8 rounded-2xl text-center">
          <h3 className="text-xl font-bold mb-4">{language === 'en' ? 'Emergency Hotlines' : 'জরুরী হটলাইন'}</h3>
          <div className="flex justify-center gap-8 mb-6 text-lg font-bold">
            <span>999</span>
            <span>16163</span>
            <span>1090</span>
          </div>
          <a href="/dashboard" className="bg-white text-[#0B4F8A] px-6 py-3 rounded-full font-bold">
            {language === 'en' ? 'Go to Dashboard' : 'ড্যাশবোর্ডে যান'}
          </a>
        </div>
      </div>
    </PublicShell>
  );
}
