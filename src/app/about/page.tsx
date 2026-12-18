'use client';

import PublicShell from '@/components/PublicShell';

export default function AboutPage() {
  return (
    <PublicShell>
      {/* Section 1 — About Hero */}
      <section className="py-16 bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white">
        <div className="max-w-3xl mx-auto text-center">
          <div className="text-sm font-bold text-[#0B4F8A] mb-4 uppercase tracking-widest">OUR MISSION, VISION & ROADMAP</div>
          <h1 className="text-5xl font-extrabold text-[#0B4F8A] leading-tight mb-6">
            Built for Bangladesh's Toughest Moments.
          </h1>
          <p className="text-xl text-slate-600">
            BD Relief Matcher is a 100% free, open-access humanitarian coordination platform engineered to connect flood, cyclone, and outage-affected Bangladeshi families with nearby volunteers in minutes—even when 4G internet goes down.
          </p>
          <div className="mt-8 space-x-4">
            <a href="/dashboard" className="inline-block bg-[#0B4F8A] text-white rounded-full px-6 py-2 text-sm font-bold">
              Explore Live Relief Map →
            </a>
            <a href="/how-it-works" className="inline-block bg-[#059669] text-white rounded-full px-6 py-2 text-sm font-bold">
              See How It Works →
            </a>
          </div>
        </div>
      </section>

      {/* Section 2 — Why We Built It */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0B4F8A] text-center mb-16">
            Why Traditional Relief Coordination Breaks Down
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">01. Social Media Information Chaos</h3>
              <p className="text-slate-600">
                During seasonal floods in Savar, Feni, Sylhet, and coastal districts, thousands of urgent pleas flood social media feeds without structured GPS coordinates, turning rescue attempts into slow guesswork.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">02. Duplicate Trips & Unreached Lanes</h3>
              <p className="text-slate-600">
                Without real-time ticket locking, three volunteer boats often rush to a single viral post while elderly or low-income families two streets away receive zero help.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">03. The 4G Tower Power Blackout</h3>
              <p className="text-slate-600">
                When floodwaters or cyclone winds knock out power to mobile data towers, stranded residents still have basic 2G cellular signal—yet standard web apps become completely unreachable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 3 — Our Vision & Core Principles */}
      <section className="py-20 px-6 bg-[#0B4F8A] text-white">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">
              Our Vision
            </h2>
            <p className="text-xl opacity-90">
              A Bangladesh where no stranded family goes unheard and no volunteer resource is wasted during a climate emergency.
            </p>
            <p className="text-xl opacity-90 mt-4">
              Hyper-local neighbor-to-neighbor matching bridges the critical first 6 hours before large institutional aid arrives.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20 font-bold">
              Zero Cost & Zero Login Friction
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20 font-bold">
              Offline-First 2G SMS Resilience
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20 font-bold">
              Atomic Anti-Duplication Locking
            </div>
            <div className="bg-white/10 p-6 rounded-2xl border border-white/20 font-bold">
              PIN & Resident-Verified Accountability
            </div>
          </div>
        </div>
      </section>

      {/* Section 4 — What We Have Achieved So Far */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#0B4F8A] mb-16">
            What We Have Achieved So Far
          </h2>
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="bg-[#EFF6FF] p-6 rounded-2xl font-bold text-[#0B4F8A]">
              Real-Time OpenStreetMap & Haversine Proximity Sorting
            </div>
            <div className="bg-[#EFF6FF] p-6 rounded-2xl font-bold text-[#0B4F8A]">
              Two-Way Bangladesh 2G SMS Gateway Webhook
            </div>
            <div className="bg-[#EFF6FF] p-6 rounded-2xl font-bold text-[#0B4F8A]">
              Dual-Mode Delivery Verification
            </div>
            <div className="bg-[#EFF6FF] p-6 rounded-2xl font-bold text-[#0B4F8A]">
              Live Verified Mission Archive (`/success-cases`)
            </div>
            <div className="bg-[#EFF6FF] p-6 rounded-2xl font-bold text-[#0B4F8A]">
              Offline PWA Caching & Survival Knowledge Base
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 — Future Roadmap */}
      <section className="py-20 px-6 bg-[#F8FAFC]">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-[#0B4F8A] text-center mb-16">
            Future Roadmap
          </h2>
          <div className="grid md:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="font-bold text-[#059669] mb-2">Stage 1 (Live Now)</div>
              <div className="text-slate-600">
                Hyper-local GPS matching, 2G SMS webhook fallback, atomic claim locking, and 4-digit PIN verification.
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="font-bold text-[#059669] mb-2">Stage 2 (Next)</div>
              <div className="text-slate-600">
                Bangla voice-note SOS transcription so elderly or non-typing residents can speak their emergency in natural Bangla.
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="font-bold text-[#059669] mb-2">Stage 3 (Community Scale)</div>
              <div className="text-slate-600">
                Verified shelter hub dashboards for local mosques, schools, Fire Service units, and Red Crescent youth teams.
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
              <div className="font-bold text-[#059669] mb-2">Stage 4 (Deep Resilience)</div>
              <div className="text-slate-600">
                Peer-to-peer offline Bluetooth/Wi-Fi mesh relaying for zero-tower blackout zones.
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 6 — How People Can Help Us */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-[#0B4F8A] mb-16">
            How People Can Help Us
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-[#F0F7FF] p-8 rounded-3xl border border-blue-100">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">Local Volunteers</h3>
              <p className="text-slate-600 mb-4">
                Keep `/dashboard` open during heavy rain or floods and claim requests within 2 km.
              </p>
              <a href="/dashboard" className="inline-block bg-[#0B4F8A] text-white rounded-full px-6 py-2 text-sm font-bold">
                Claim nearby requests
              </a>
            </div>
            <div className="bg-[#F0F7FF] p-8 rounded-3xl border border-blue-100">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">Supply Donors & Pharmacies</h3>
              <p className="text-slate-600 mb-4">
                List spare clean water, dry food, insulin, power banks, or boats.
              </p>
              <a href="/dashboard?action=sos" className="inline-block bg-[#0B4F8A] text-white rounded-full px-6 py-2 text-sm font-bold">
                List your supplies
              </a>
            </div>
            <div className="bg-[#F0F7FF] p-8 rounded-3xl border border-blue-100">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">Developers & Civic Builders</h3>
              <p className="text-slate-600 mb-4">
                Test the 2G SMS webhook, contribute code improvements, or help expand district coverage.
              </p>
              <a href="/dashboard" className="inline-block bg-[#0B4F8A] text-white rounded-full px-6 py-2 text-sm font-bold">
                Contribute to BD Relief Matcher
              </a>
            </div>
            <div className="bg-[#F0F7FF] p-8 rounded-3xl border border-blue-100">
              <h3 className="text-xl font-bold text-[#0B4F8A] mb-4">Local Leaders & Youth Clubs</h3>
              <p className="text-slate-600 mb-4">
                Share our 2G SMS cheat-sheet and field safety guides with neighbors before monsoon season.
              </p>
              <a href="/guides" className="inline-block bg-[#0B4F8A] text-white rounded-full px-6 py-2 text-sm font-bold">
                Share our guides
              </a>
            </div>
          </div>
        </div>
      </section>
    </PublicShell>
  );
}