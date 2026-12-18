'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MapPin, Menu, X, MessageSquare } from 'lucide-react';
import { useLanguage } from '@/lib/languageContext';
import LanguageSwitcher from './LanguageSwitcher';

export default function PublicShell({ children }: { children: React.ReactNode }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isBotOpen, setIsBotOpen] = useState(false);
  const pathname = usePathname();
  const { language } = useLanguage();

  const t = {
    nav: {
      home: language === 'en' ? 'Home' : 'হোম',
      about: language === 'en' ? 'About' : 'আমাদের সম্পর্কে',
      howItWorks: language === 'en' ? 'How It Works' : 'কিভাবে কাজ করে',
      successCases: language === 'en' ? 'Success Cases' : 'সাফল্যের গল্প',
      guides: language === 'en' ? 'Guides' : 'গাইড',
      faq: language === 'en' ? 'FAQ' : 'প্রশ্নোত্তর',
      liveMap: language === 'en' ? 'Open Live Map →' : 'লাইভ ম্যাপ দেখুন →',
    },
    footer: {
      title: 'BD Relief Matcher',
      description: language === 'en'
        ? 'Coordinating community relief in Bangladesh with GPS-mapped, atomic claim-locked, 2G SMS fallback rescue logistics.'
        : 'বাংলাদেশে কমিউনিটি ত্রাণ সমন্বয়, জিপিএস ম্যাপড, অ্যাটমিক ক্লেইম-লকড, ২জি এসএমএস ফলব্যাক রেসকিউ লজিস্টিকস সহ।',
      platform: language === 'en' ? 'Platform' : 'প্ল্যাটফর্ম',
      liveTools: language === 'en' ? 'Live Tools' : 'লাইভ টুলস',
      emergency: language === 'en' ? 'Emergency Hotlines' : 'জরুরী হটলাইন',
    }
  };

  const navLinks = [
    { name: t.nav.home, path: '/' },
    { name: t.nav.about, path: '/about' },
    { name: t.nav.howItWorks, path: '/how-it-works' },
    { name: t.nav.successCases, path: '/success-cases' },
    { name: t.nav.guides, path: '/guides' },
    { name: t.nav.faq, path: '/faq' },
  ];

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white/95 backdrop-blur border-b border-slate-100 p-4">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-[#0B4F8A] rounded-lg flex items-center justify-center">
              <MapPin className="text-white w-5 h-5" />
            </div>
            <span className="font-bold text-xl text-[#0B4F8A]">BD Relief Matcher</span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-6 items-center text-slate-700 font-medium">
            {navLinks.map(link => (
              <Link
                key={link.path}
                href={link.path}
                className={`${pathname === link.path ? 'text-[#0B4F8A] font-bold' : 'hover:text-[#0B4F8A]'}`}
              >
                {link.name}
              </Link>
            ))}
            <LanguageSwitcher />
            <Link href="/dashboard" className="bg-[#0B4F8A] hover:bg-[#083B66] text-white rounded-full px-5 py-2.5">
              {t.nav.liveMap}
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex gap-4 items-center">
            <LanguageSwitcher />
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4">
            {navLinks.map(link => (
              <Link
                key={link.path}
                href={link.path}
                className={`${pathname === link.path ? 'text-[#0B4F8A] font-bold' : 'text-slate-700'}`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))
            }
            <Link href="/dashboard" className="bg-[#0B4F8A] text-white rounded-full px-5 py-2.5 text-center">
              {t.nav.liveMap}
            </Link>
          </div>
        )
        }
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#0B4F8A] text-white py-12 px-6">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4">{t.footer.title}</h3>
            <p className="text-sm opacity-90">{t.footer.description}</p>
          </div>
          <div>
            <h3 className="font-bold mb-4">{t.footer.platform}</h3>
            <ul className="text-sm space-y-2 opacity-90">
              <li><Link href="/about">{t.nav.about}</Link></li>
              <li><Link href="/how-it-works">{t.nav.howItWorks}</Link></li>
              <li><Link href="/success-cases">{t.nav.successCases}</Link></li>
              <li><Link href="/guides">{t.nav.guides}</Link></li>
              <li><Link href="/faq">{t.nav.faq}</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">{t.footer.liveTools}</h3>
            <ul className="text-sm space-y-2 opacity-90">
              <li><Link href="/dashboard">Live Map</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">{t.footer.emergency}</h3>
            <ul className="text-sm space-y-2 opacity-90">
              <li>National Emergency: <a href="tel:999" className="font-bold">999</a></li>
              <li>Flood/Disaster: <a href="tel:16163" className="font-bold">16163</a></li>
              <li>Helpline: <a href="tel:1090" className="font-bold">1090</a></li>
            </ul>
          </div>
        </div>
      </footer>

      {/* Floating Help Bot */}
      {isBotOpen && (
        <div className="fixed bottom-20 right-5 z-50 w-80 bg-white border border-slate-100 shadow-2xl rounded-2xl p-6">
          <button className="absolute top-2 right-2" onClick={() => setIsBotOpen(false)}><X /></button>
          <h3 className="font-bold text-[#0B4F8A] mb-4">Relief Help Bot</h3>
          <p className="text-sm text-slate-600 mb-4">How can I help you today?</p>
          <ul className="space-y-2 text-sm text-[#0B4F8A]">
            <li className="cursor-pointer hover:underline">How do I post an SOS?</li>
            <li className="cursor-pointer hover:underline">2G SMS Commands</li>
            <li className="cursor-pointer hover:underline">What is the 4-digit PIN?</li>
          </ul>
        </div>
      )}
      <button
        className="fixed bottom-5 right-5 z-50 bg-[#0B4F8A] text-white p-4 rounded-full shadow-lg"
        onClick={() => setIsBotOpen(!isBotOpen)}
      >
        <MessageSquare />
      </button>
    </div>
  );
}
