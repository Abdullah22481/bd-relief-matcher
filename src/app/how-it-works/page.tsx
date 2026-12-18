'use client';

import PublicShell from '@/components/PublicShell';
import { MapPin, Phone, MessageSquare, AlertTriangle, CheckCircle, ShieldCheck } from 'lucide-react';

export default function HowItWorksPage() {
  return (
    <PublicShell>
      {/* 1. Hero Banner */}
      <section className="bg-gradient-to-b from-[#EFF6FF] via-[#F8FAFC] to-white py-16 text-center">
        <span className="inline-block px-3 py-1 bg-[#0B4F8A]/10 text-[#0B4F8A] text-xs font-bold rounded-full mb-4 uppercase tracking-widest">
          STEP-BY-STEP VISUAL USER MANUAL
        </span>
        <h1 className="text-4xl md:text-6xl font-bold text-[#0B4F8A] mb-6">
          How BD Relief Matcher Works — Simple Enough for Anyone.
        </h1>
        <p className="text-lg text-slate-600 max-w-2xl mx-auto mb-10">
          People in trouble share their exact GPS location and what supplies they need. Nearby volunteers with supplies claim the request, call directly, and confirm safe handover with a 4-digit PIN.
        </p>
        <div className="flex justify-center gap-4">
          <a href="#track-need" className="bg-[#DC2626] text-white px-8 py-3 rounded-full font-bold hover:bg-red-700 transition">
            Track A: I Need Help (SOS) ��
          </a>
          <a href="#track-volunteer" className="bg-[#059669] text-white px-8 py-3 rounded-full font-bold hover:bg-emerald-700 transition">
            Track B: I Have Supplies (Volunteer) ��
          </a>
        </div>
      </section>

      {/* 2. Track A — Step-by-Step Guide for People Who Need Help */}
      <section id="track-need" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#DC2626] mb-8 flex items-center">
          <AlertTriangle className="mr-2" /> Track A: I Need Help (SOS)
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 1: Open the App & Tap "Post Emergency SOS"</h3>
            <p className="text-slate-600 text-sm">
              There are zero accounts, passwords, or registration forms to slow you down during an emergency.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Keep the app on your home screen for quick access.
              </p>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 2: Pick What You Need & Drop Your Exact GPS Pin</h3>
            <p className="text-slate-600 text-sm">
              Choose from the 6 categories: Clean Water, Dry Food, Medicine, Power Bank, Rescue Boat, Safe Shelter. Press "Use My Current GPS" or tap directly on the map to mark your exact location.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Be precise with your location to ensure quick help.
              </p>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 3: Save Your Secret 4-Digit Delivery PIN</h3>
            <p className="text-slate-600 text-sm">
              Write down or screenshot this 4-digit code. Never shout it over floodwater or share it on the phone—only show it when your supplies arrive safely.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Keep your PIN secure and handy.
              </p>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 4: Answer Your Phone & Confirm Safe Handover</h3>
            <p className="text-slate-600 text-sm">
              A nearby volunteer will call your number before arriving. Once supplies are in your hands, either let the volunteer enter your 4-digit PIN or tap "Resident: Confirm I Received Aid" directly on your own phone to log the completed rescue.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Ensure the volunteer sees your PIN for verification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Track B — Step-by-Step Guide for Volunteers & Supply Donors */}
      <section id="track-volunteer" className="py-20 px-6 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-[#059669] mb-8 flex items-center">
          <ShieldCheck className="mr-2" /> Track B: I Have Supplies (Volunteer)
        </h2>
        <div className="grid md:grid-cols-2 gap-8">
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 1: Open the Live Relief Map (/dashboard)</h3>
            <p className="text-slate-600 text-sm">
              The map shows 3 pin colors: Red Pin = Urgent SOS Need, Green Pin = Supply Offer, Amber Pin = Volunteer Already Dispatched.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Focus on Red pins for immediate help.
              </p>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 2: Pick the Closest Request Near You</h3>
            <p className="text-slate-600 text-sm">
              The app calculates Haversine distance (e.g., 0.8 km away) and lets you filter by category (Water, Boat, Medicine, etc.) to help neighbors within reach first.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Use filters to find the most urgent needs.
              </p>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 3: Tap "Claim Request" to Lock the Ticket</h3>
            <p className="text-slate-600 text-sm">
              Claiming first turns the pin Amber, preventing duplicate efforts, and unlocks one-tap Call and Google Maps Directions.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Ensure the pin turns Amber to confirm your claim.
              </p>
            </div>
          </div>
          <div className="p-6 bg-white border border-slate-100 rounded-2xl shadow-sm">
            <h3 className="font-bold text-[#0B4F8A] mb-2">Step 4: Deliver Supplies & Complete Verification</h3>
            <p className="text-slate-600 text-sm">
              Call the resident when approaching, hand over the supplies, and enter their 4-digit PIN (or ask them to tap Resident Confirm) to clear the ticket from the active map and save it to /success-cases.
            </p>
            <div className="mt-4 p-4 bg-slate-100 rounded-lg">
              <p className="text-slate-700 text-sm">
                <strong>Tip:</strong> Verify the PIN to complete the delivery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. No-Internet Backup Section */}
      <section className="bg-[#F0F7FF] py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl font-bold text-[#0B4F8A] mb-8">
            What If 4G/5G Internet Dies? — 2G Offline SMS Guide
          </h2>
          <div className="bg-white p-8 rounded-2xl shadow-sm flex flex-col md:flex-row items-center gap-8">
            <div className="flex-1">
              <p className="text-slate-700 mb-4">
                Any resident with zero mobile data or a basic button phone can send a standard text message.
              </p>
              <div className="bg-slate-900 text-emerald-400 font-mono p-4 rounded-lg mb-4">
                SOS WATER 23.8583 90.2667 Need 20L drinking water in Savar
              </div>
              <p className="text-slate-600 text-sm">
                Our system auto-creates SOS messages when offline.
              </p>
            </div>
            <div className="flex-1">
              <p className="text-slate-700 mb-4">
                Breakdown of the 4 parts of an emergency SMS:
              </p>
              <ul className="list-disc pl-6 text-slate-600 text-sm">
                <li>SOS or OFFER</li>
                <li>CATEGORY</li>
                <li>GPS or AREA</li>
                <li>SHORT MESSAGE</li>
              </ul>
              <a href="/dashboard" className="mt-4 inline-block bg-[#0B4F8A] text-white px-4 py-2 rounded-full font-bold hover:bg-slate-700 transition">
                Test it in /dashboard
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Visual Map Pin & Button Cheat-Sheet */}
      <section className="py-20 px-6 max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-[#0B4F8A] mb-8">
          What Every Color & Badge Means
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <div className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-lg">
            <div className="w-4 h-4 rounded-full bg-[#DC2626]"></div>
            <span className="font-bold text-sm text-slate-700">Red — Urgent SOS Need: Someone nearby needs immediate help.</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-lg">
            <div className="w-4 h-4 rounded-full bg-[#059669]"></div>
            <span className="font-bold text-sm text-slate-700">Emerald — Supply Offer: A neighbor or clinic has extra supplies ready to share.</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-lg">
            <div className="w-4 h-4 rounded-full bg-amber-500"></div>
            <span className="font-bold text-sm text-slate-700">Amber — Volunteer Claimed: Someone is already handling this request—focus on open Red pins instead.</span>
          </div>
          <div className="flex items-center gap-3 p-4 bg-white border border-slate-100 rounded-lg">
            <div className="w-4 h-4 rounded-full bg-slate-500"></div>
            <span className="font-bold text-sm text-slate-700">SMS Badge — Sent via 2G Text: Posted offline via cellular text message without mobile internet.</span>
          </div>
        </div>
      </section>

      {/* 6. Bottom Call-to-Action Banner */}
      <section className="bg-[#0B4F8A] text-white py-16 px-6 text-center rounded-3xl">
        <h2 className="text-3xl font-bold mb-8">
          Ready to Try the Live Relief Map?
        </h2>
        <div className="flex justify-center gap-4">
          <a href="/dashboard" className="bg-white text-[#0B4F8A] px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition">
            Open Live Relief Map →
          </a>
          <a href="/dashboard?action=sos" className="bg-white text-[#0B4F8A] px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition">
            Post an Emergency SOS →
          </a>
          <a href="/guides" className="bg-white text-[#0B4F8A] px-8 py-3 rounded-full font-bold hover:bg-slate-100 transition">
            Read Field Safety Guides →
          </a>
        </div>
      </section>
    </PublicShell>
  );
}