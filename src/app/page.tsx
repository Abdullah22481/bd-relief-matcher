'use client';

import PublicShell from '@/components/PublicShell';
import { Sun, Moon, Droplet, Leaf, Battery, Shield, Map, Phone, Clock, ShieldCheck, Zap } from 'lucide-react';

export default function HomePage() {
  return (
    <PublicShell>
      {/* Section 1: Two-Column Illustrated Hero */}
      <header className="py-20 px-6 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            {/* Pill Badge */}
            <span className="inline-flex items-center gap-2 bg-[#F0F7FF] border border-[#0B4F8A] text-[#0B4F8A] rounded-full text-sm px-4 py-1.5 mb-6 font-medium">
              <span className="font-mono">100% Free • Offline 2G SMS Ready • Savar & All Bangladesh</span>
            </span>

            {/* Headline */}
            <h1 className="text-5xl font-extrabold text-[#0B4F8A] leading-tight mb-6">
              Disaster Relief. Anywhere. Anytime.
            </h1>

            {/* Subheadline */}
            <p className="text-xl text-slate-600 mb-8">
              Empowering Bangladeshi communities with real-time flood and cyclone coordination. Connect stranded families with nearby volunteers, clean water, medicine, rescue boats, and 2G offline SMS dispatch in under 30 seconds.
            </p>

            {/* Three Pill Buttons */}
            <div className="flex flex-wrap gap-4">
              <a href="/dashboard" className="bg-[#0B4F8A] text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-[#083B66] transition-colors">
                Live Relief Map →
              </a>
              <a href="/dashboard?action=sos" className="bg-[#DC2626] text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-[#B91C1C] transition-colors">
                Post Emergency SOS →
              </a>
              <a href="/how-it-works" className="border border-[#0B4F8A] text-[#0B4F8A] rounded-full px-8 py-4 font-bold text-lg bg-white hover:bg-[#F0F7FF] transition-colors">
                Read How It Works →
              </a>
            </div>
          </div>

          {/* Right Column: Live Relief Dispatch Preview Card */}
          <div className="bg-white rounded-3xl shadow-xl border border-slate-200 p-5">
            {/* Top Header Bar */}
            <div className="flex justify-between items-center mb-4">
              <div className="text-xs font-bold text-slate-500 uppercase tracking-wider">LIVE DISPATCH FEED • SAVAR & DHAKA</div>
              <div className="flex items-center gap-1.5 bg-emerald-50 text-emerald-700 px-2.5 py-1 rounded-full text-xs font-bold">
                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
                Realtime + 2G SMS
              </div>
            </div>

            {/* Stylized Grid Map Preview */}
            <div className="bg-[#EFF6FF] rounded-2xl p-4 relative mb-4 border border-blue-100">
              {/* Subtle Grid */}
              <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#0B4F8A 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>

              {/* Pins */}
              <div className="flex flex-col gap-2 relative z-10">
                <div className="bg-white px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm border border-red-200 text-red-700">🚨 Savar Bazar • 20L Water Needed</div>
                <div className="bg-white px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm border border-blue-200 text-blue-700">🚤 Bank Colony • Rescue Boat Ready</div>
                <div className="bg-white px-2 py-1 rounded-lg text-[10px] font-bold shadow-sm border border-emerald-200 text-emerald-700">💊 Jahangirnagar Gate • Insulin Offer</div>
              </div>
            </div>

            {/* Active Match Ticket Strip */}
            <div className="flex items-center justify-between bg-slate-50 p-3 rounded-xl mb-4">
              <span className="text-xs font-semibold text-slate-700">Matched: Volunteer 0.8 km away</span>
              <div className="bg-emerald-600 text-white px-3 py-1 rounded-full text-xs font-bold">PIN: 4829 • Delivery Verified</div>
            </div>

            {/* Bottom Mini Telemetry Row */}
            <div className="flex gap-2 text-slate-500 text-[10px] font-bold">
              <div className="bg-slate-100 px-2 py-1 rounded">Response: 14m</div>
              <div className="bg-slate-100 px-2 py-1 rounded">2G SMS: Online</div>
              <div className="bg-slate-100 px-2 py-1 rounded">0 BDT Cost</div>
            </div>
          </div>
        </div>
      </header>

      {/* Section 2: National Crisis & Readiness Metrics Strip */}
      <section className="py-12 bg-[#0B4F8A] text-white">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-5xl font-extrabold">142+</div>
            <div className="text-sm opacity-80 mt-1">Families Reached Across Flood Zones</div>
          </div>
          <div>
            <div className="text-5xl font-extrabold">{'< 20 Min'}</div>
            <div className="text-sm opacity-80 mt-1">Average Volunteer Dispatch Time</div>
          </div>
          <div>
            <div className="text-5xl font-extrabold">64</div>
            <div className="text-sm opacity-80 mt-1">Districts Nationwide Bangladesh GPS Coverage</div>
          </div>
          <div>
            <div className="text-5xl font-extrabold">2G SMS</div>
            <div className="text-sm opacity-80 mt-1">Zero-Internet Offline Fallback Active</div>
          </div>
        </div>
      </section>

      {/* Section 3: Why BD Relief Matcher Exists — Problem vs Solution */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Left: During Traditional Flood Chaos (Soft Red tint) */}
            <div className="bg-[#FEF2F2] p-8 rounded-3xl border border-red-100">
              <h3 className="text-2xl font-bold text-[#DC2626] mb-6">During Traditional Flood Chaos</h3>
              <ul className="space-y-4 text-slate-700">
                <li>Social media feeds bury urgent pleas for help, making critical alerts impossible to find in time</li>
                <li>Multiple volunteers waste fuel traveling to one viral post while neighboring lanes receive zero aid</li>
                <li>4G data blackouts lock out stranded families who cannot connect online</li>
                <li>Zero delivery verification means aid arrives with no confirmation of receipt</li>
              </ul>
            </div>

            {/* Right: With BD Relief Matcher (Soft Emerald tint) */}
            <div className="bg-[#F0F7FF] p-8 rounded-3xl border border-emerald-100">
              <h3 className="text-2xl font-bold text-[#059669] mb-6">With BD Relief Matcher</h3>
              <ul className="space-y-4 text-slate-700">
                <li>GPS-pinned live crisis map sorted by exact distance so help reaches the nearest first</li>
                <li>Atomic claim locking prevents duplicate aid trips and wasted resources</li>
                <li>2G text message fallback ensures connectivity when internet dies</li>
                <li>4-digit PIN and resident handover verification confirms delivery every time</li>
              </ul>
            </div>
          </div>

          {/* Mission & Roadmap Link */}
          <div className="mt-8 text-center">
            <a href="/about" className="bg-[#0B4F8A] text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-[#083B66] transition-colors">
              Read Our Full Mission & Roadmap →
            </a>
          </div>
        </div>
      </section>

      {/* Section 4: 6 Essential Relief Categories Grid */}
      <section className="py-20 px-6 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {/* Clean Drinking Water */}
            <a href="/dashboard" className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#059669] transition-colors">
              <div className="h-12 w-12 rounded-xl bg-red-100/20 flex items-center justify-center mb-4 group-hover:bg-red-100/30 transition-colors">
                <svg className="w-6 h-6 text-red-600 group-hover:text-red-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/><path d="M12 18v6l-4 2"/><path d="M6 12h4l2-4h-4l-2 4"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#059669] mb-2">Clean Drinking Water</h3>
              <p className="text-slate-600 text-sm">Sealed jars, ORS saline, Halotab purification tablets — safe hydration options for flood-affected families and communities.</p>
            </a>

            {/* Dry & Cooked Food */}
            <a href="/dashboard" className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#059669] transition-colors">
              <div className="h-12 w-12 rounded-xl bg-orange-100/20 flex items-center justify-center mb-4 group-hover:bg-orange-100/30 transition-colors">
                <svg className="w-6 h-6 text-orange-600 group-hover:text-orange-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 5v14M5 12h14"/><path d="M12 5v-1a4 4 0 0 0-4 4H5a1 1 0 0 0 0 2h14a1 1 0 0 0 0-2h-2.93m5 0a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h6"/><path d="M19.5 15h2.5"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#059669] mb-2">Dry & Cooked Food</h3>
              <p className="text-slate-600 text-sm">Chira, gur, muri, high-energy biscuits, and baby food — nutrient-dense, no-cook options for displacement centers.</p>
            </a>

            {/* Emergency Medicine */}
            <a href="/dashboard" className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#059669] transition-colors">
              <div className="h-12 w-12 rounded-xl bg-pink-100/20 flex items-center justify-center mb-4 group-hover:bg-pink-100/30 transition-colors">
                <svg className="w-6 h-6 text-pink-600 group-hover:text-pink-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#059669] mb-2">Emergency Medicine</h3>
              <p className="text-slate-600 text-sm">Insulin, fever and diarrhea medications, first-aid kits, and antiseptics for common disaster injuries.</p>
            </a>

            {/* Power Banks & Solar */}
            <a href="/dashboard" className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#059669] transition-colors">
              <div className="h-12 w-12 rounded-xl bg-yellow-100/20 flex items-center justify-center mb-4 group-hover:bg-yellow-100/30 transition-colors">
                <svg className="w-6 h-6 text-yellow-600 group-hover:text-yellow-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#059669] mb-2">Power Banks & Solar</h3>
              <p className="text-slate-600 text-sm">Charged 10,000mAh+ power banks, solar lanterns, and torch batteries to keep communication lines open.</p>
            </a>

            {/* Rescue Boats */}
            <a href="/dashboard" className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#059669] transition-colors">
              <div className="h-12 w-12 rounded-xl bg-orange-100/20 flex items-center justify-center mb-4 group-hover:bg-orange-100/30 transition-colors">
                <svg className="w-6 h-6 text-orange-600 group-hover:text-orange-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M3 3v18h18"/><path d="M9.86 9.86l4.72 4.72M9 12H12m0 0l3 3m-3-3l3-3"/><circle cx="3" cy="3" r="3"/><circle cx="21" cy="21" r="3"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#059669] mb-2">Rescue Boats</h3>
              <p className="text-slate-600 text-sm">Engine boats, dinghies, and life jackets for flood evacuation and stranded individual rescue.</p>
            </a>

            {/* Safe Shelters */}
            <a href="/dashboard" className="group bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:border-[#059669] transition-colors">
              <div className="h-12 w-12 rounded-xl bg-green-100/20 flex items-center justify-center mb-4 group-hover:bg-green-100/30 transition-colors">
                <svg className="w-6 h-6 text-green-600 group-hover:text-green-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="6" width="20" height="14" rx="2" ry="2"/><path d="M6 18h4"/><path d="M18 18h4"/><path d="M6 6h4"/><path d="M18 6h4"/>
                </svg>
              </div>
              <h3 className="text-xl font-bold text-[#059669] mb-2">Safe Shelters</h3>
              <p className="text-slate-600 text-sm">High-ground community centers, schools, and dry upper floors for families seeking safety.</p>
            </a>
          </div>
        </div>
      </section>

      {/* Section 5: Dual-Track Operation Preview */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#0B4F8A] mb-16">Built for Both Residents & Volunteers</h2>

          {/* If You Are in Trouble (SOS) Card */}
          <div className="bg-[#F0F7FF] p-8 rounded-3xl border border-blue-100 mx-auto max-w-md">
            <h3 className="text-2xl font-bold text-[#0B4F8A] mb-4">If You Are in Trouble (SOS)</h3>
            <p className="text-slate-600">
              Share your GPS location or send a 2G SMS to receive your secret 4-digit PIN and get direct help from nearby volunteers.
            </p>
          </div>

          {/* If You Have Supplies (Volunteer) Card */}
          <div className="bg-[#F8FAFC] p-8 rounded-3xl border border-[#0B4F8A] mx-auto max-w-md mt-8">
            <h3 className="text-2xl font-bold text-[#0B4F8A] mb-4">If You Have Supplies (Volunteer)</h3>
            <p className="text-slate-600">
              Pick the closest open pin, lock it with one tap so nobody duplicates your trip, and verify delivery with a 4-digit PIN.
            </p>
          </div>

          {/* CTA Button */}
          <div className="mt-12">
            <a href="/how-it-works" className="bg-[#0B4F8A] text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-[#083B66] transition-colors">
              Open the Kid-Simple Visual Guide →
            </a>
          </div>
        </div>
      </section>

      {/* Section 6: Verified Field Rescue Stories Preview */}
      <section className="py-20 px-6 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0B4F8A] text-center mb-16">Verified Field Rescue Stories</h2>

          {/* Card 1: Savar Clean Water Delivery */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-6">
            <h3 className="text-2xl font-bold text-[#0B4F8A] mb-2">Savar Clean Water Delivery</h3>
            <p className="text-sm text-slate-500 mb-4">18 minutes from match to delivery — clean drinking water reached families in Savar bazar through GPS-pinned coordination.</p>
            <p className="text-slate-600">Volunteer responded to the GPS pin, delivered 20L water containers, and verified handover with PIN 4829.</p>
          </div>

          {/* Card 2: Feni Cyclone Rescue Boat */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100 mb-6">
            <h3 className="text-2xl font-bold text-[#0B4F8A] mb-2">Feni Cyclone Rescue Boat</h3>
            <p className="text-sm text-slate-500 mb-4">2G SMS fallback enabled boat dispatch when 4G went down — rescue boat reached cyclone-stranded residents in Feni.</p>
            <p className="text-slate-600">Volunteer received SOS via 2G text, launched the rescue boat, and evacuated families to high ground.</p>
          </div>

          {/* Card 3: Sylhet Urgent Insulin Delivery */}
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h3 className="text-2xl font-bold text-[#0B4F8A] mb-2">Sylhet Urgent Insulin Delivery</h3>
            <p className="text-sm text-slate-500 mb-4">Rapid coordination delivered insulin to a Type 1 diabetic within hours across Sylhet flood waters.</p>
            <p className="text-slate-600">Emergency medicine category matched with nearby volunteer, locked claim, PIN-verified handover completed.</p>
          </div>

          {/* CTA Link */}
          <div className="text-center mt-8">
            <a href="/success-cases" className="text-[#0B4F8A] font-bold text-lg">View Live Verified Mission Archive →</a>
          </div>
        </div>
      </section>

      {/* Section 7: Bangladesh Emergency Hotlines & Bottom CTA Banner */}
      <section className="py-20 px-6 bg-white text-center">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0B4F8A] mb-12">Bangladesh Emergency Hotlines</h2>

          {/* Hotline Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <a href="tel:999" className="bg-[#F0F7FF] p-8 rounded-2xl block hover:bg-[#E0F0FF] transition-colors">
              <div className="text-xl font-bold text-[#0B4F8A] mb-2">National Emergency</div>
              <div className="text-4xl font-extrabold text-[#DC2626]">999</div>
            </a>

            <a href="tel:16163" className="bg-[#F0F7FF] p-8 rounded-2xl block hover:bg-[#E0F0FF] transition-colors">
              <div className="text-xl font-bold text-[#0B4F8A] mb-2">Fire Service & Civil Defence</div>
              <div className="text-4xl font-extrabold text-[#DC2626]">16163</div>
            </a>

            <a href="tel:1090" className="bg-[#F0F7FF] p-8 rounded-2xl block hover:bg-[#E0F0FF] transition-colors">
              <div className="text-xl font-bold text-[#0B4F8A] mb-2">Disaster Management Helpline</div>
              <div className="text-4xl font-extrabold text-[#DC2626]">1090</div>
            </a>
          </div>

          {/* Bottom CTA Banner */}
          <div className="bg-[#0B4F8A] text-white p-12 rounded-3xl">
            <h2 className="text-3xl font-bold mb-6">Ready to Coordinate Community Relief?</h2>
            <div className="flex gap-4 justify-center flex-wrap">
              <a href="/dashboard" className="bg-white text-[#0B4F8A] rounded-full px-8 py-4 font-bold text-lg hover:bg-slate-100 transition-colors">
                Open Live Relief Map →
              </a>
              <a href="/guides" className="border text-white rounded-full px-8 py-4 font-bold text-lg hover:bg-[#083B66] transition-colors">
                Read Field Safety Guides →
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}