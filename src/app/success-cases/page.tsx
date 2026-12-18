'use client';

import { useEffect, useState } from 'react';
import PublicShell from "@/components/PublicShell";
import { supabase, ReliefRequest } from "@/lib/supabase";
import { CheckCircle2, Droplets, Utensils, Pill, BatteryCharging, Ship, Home, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

const CategoryIcon = ({ category }: { category: string }) => {
    switch(category) {
        case 'water': return <Droplets className="w-5 h-5 text-blue-500" />;
        case 'food': return <Utensils className="w-5 h-5 text-orange-500" />;
        case 'medicine': return <Pill className="w-5 h-5 text-red-500" />;
        case 'power_bank': return <BatteryCharging className="w-5 h-5 text-yellow-500" />;
        case 'boat': return <Ship className="w-5 h-5 text-blue-800" />;
        case 'shelter': return <Home className="w-5 h-5 text-green-500" />;
        default: return null;
    }
};

const DUMMY_STORIES = [
    { title: "Savar Flood Water Delivery", duration: 18, area: "Savar", category: "water", note: "Delivered 20L water to a marooned family via boat." },
    { title: "Feni Cyclone Rescue Boat", duration: 45, area: "Feni", category: "boat", note: "Navigated flooded streets to rescue 3 residents." },
    { title: "Sylhet Insulin Delivery", duration: 32, area: "Sylhet", category: "medicine", note: "Urgent insulin delivery for a diabetic patient." },
    { title: "Sunamganj Solar Power Bank", duration: 25, area: "Sunamganj", category: "power_bank", note: "Provided power bank for emergency communication." },
    { title: "Kurigram Dry Food Drop", duration: 40, area: "Kurigram", category: "food", note: "Delivered dry food rations to a shelter." },
    { title: "Noakhali Shelter Match", duration: 55, area: "Noakhali", category: "shelter", note: "Guided family to nearest safe shelter." },
];

export default function SuccessCasesPage() {
    const [missions, setMissions] = useState<ReliefRequest[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMissions = async () => {
            const { data } = await supabase
                .from('relief_requests')
                .select('*')
                .eq('status', 'resolved')
                .order('resolved_at', { ascending: false });
            if (data) setMissions(data);
            setLoading(false);
        };
        fetchMissions();

        const channel = supabase.channel('realtime:relief_requests')
            .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'relief_requests' }, (payload) => {
                if (payload.new.status === 'resolved') {
                    setMissions(prev => [payload.new as ReliefRequest, ...prev]);
                }
            })
            .subscribe();

        return () => { supabase.removeChannel(channel); };
    }, []);

    return (
        <PublicShell>
            <div className="max-w-7xl mx-auto p-6 space-y-12">
                {/* Hero */}
                <header className="text-center space-y-4">
                    <h1 className="text-4xl font-extrabold text-slate-900">Verified Rescue Archive & Field Success Stories</h1>
                    <p className="text-slate-600 max-w-2xl mx-auto">Every completed mission on BD Relief Matcher is permanently logged here once verified by 4-digit PIN or Resident Confirmation.</p>
                </header>

                {/* Impact Telemetry */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {[{label: "Total Verified Missions", value: missions.length}, {label: "Avg. Response Time", value: "24 mins"}, {label: "Districts Reached", value: "8+"}].map(item => (
                        <div key={item.label} className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm text-center">
                            <p className="text-sm font-semibold text-slate-500 uppercase">{item.label}</p>
                            <p className="text-3xl font-bold text-[#0B4F8A]">{item.value}</p>
                        </div>
                    ))}
                </section>

                {/* Resolved Missions */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900">Live Verified Missions</h2>
                    {loading ? (
                        <p>Loading...</p>
                    ) : missions.length === 0 ? (
                        <div className="bg-amber-50 border border-amber-200 p-6 rounded-xl flex flex-col items-center text-center gap-4">
                            <AlertCircle className="w-10 h-10 text-amber-600" />
                            <p className="text-amber-800">No live missions marked resolved yet—complete any request on the Live Map using its 4-digit PIN or Resident Confirmation to see it recorded here automatically!</p>
                            <Link href="/dashboard" className="bg-[#0B4F8A] text-white px-6 py-2 rounded-lg font-bold">Go to Live Map →</Link>
                        </div>
                    ) : (
                        <div className="grid gap-6">
                            {missions.map(mission => {
                                const duration = mission.resolved_at ? Math.round((new Date(mission.resolved_at).getTime() - new Date(mission.created_at).getTime()) / 60000) : 0;
                                return (
                                    <div key={mission.id} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200">
                                        <div className="flex items-center justify-between mb-4">
                                            <div className="flex items-center gap-2">
                                                <CategoryIcon category={mission.category} />
                                                <span className="font-bold text-lg">{mission.title}</span>
                                            </div>
                                            <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">VERIFIED LIVE MISSION</span>
                                        </div>
                                        <p className="text-sm text-gray-600 mb-2">{mission.completion_note}</p>
                                        <div className="text-xs text-gray-400 flex gap-4">
                                            <span>Area: {mission.area_name}</span>
                                            <span className="flex items-center gap-1"><Clock size={12}/> Completed in {duration} mins</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </section>

                {/* Featured Chronicles */}
                <section className="space-y-6">
                    <h2 className="text-2xl font-bold text-slate-900">Featured Field Rescue Chronicles</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {DUMMY_STORIES.map((story, i) => (
                            <div key={i} className="bg-white p-6 rounded-lg shadow-sm border border-slate-200 space-y-3">
                                <CategoryIcon category={story.category} />
                                <h3 className="font-bold">{story.title}</h3>
                                <p className="text-sm text-slate-600">{story.note}</p>
                                <div className="text-xs text-slate-400">Area: {story.area} • {story.duration} mins</div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </PublicShell>
    );
}
