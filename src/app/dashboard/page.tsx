'use client';

import { useEffect, useState, use, useMemo, useCallback } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { supabase, ReliefRequest } from '@/lib/supabase';
import { calculateDistanceKm, SAVAR_COORDS } from '@/lib/geo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useLanguage } from '@/lib/languageContext';
import { translations } from '@/lib/i18n';
import { Map, List, Plus, MessageSquare, BookOpen, Menu, X, Phone, Navigation, AlertCircle } from 'lucide-react';
import CreateRequestModal from '@/components/CreateRequestModal';
import ActionModal from '@/components/ActionModal';
import SmsSimulatorModal from '@/components/SmsSimulatorModal';
import PostRequestPanel from '@/components/dashboard/PostRequestPanel';
import SmsCenterPanel from '@/components/dashboard/SmsCenterPanel';
import GuidePanel from '@/components/dashboard/GuidePanel';

const ReliefMap = dynamic(() => import('@/components/ReliefMap'), { ssr: false });

type Tab = 'map' | 'feed' | 'post' | 'sms' | 'guide';

export default function Dashboard({ searchParams }: { searchParams: Promise<{ action?: string }> }) {
  const params = use(searchParams);
  const { language } = useLanguage();
  const t = translations[language];
  const [activeTab, setActiveTab] = useState<Tab>('map');
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [filterType, setFilterType] = useState('All');
  const [filterStatus, setFilterStatus] = useState('All Active');
  const [filterCategory, setFilterCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('Newest First');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [requests, setRequests] = useState<ReliefRequest[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isActionModalOpen, setIsActionModalOpen] = useState(false);
  const [isSmsSimulatorOpen, setIsSmsSimulatorOpen] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState<ReliefRequest | null>(null);

  const filteredRequests = useMemo(() => {
    let filtered = requests;
    if (searchQuery) {
        filtered = filtered.filter(r => r.title.toLowerCase().includes(searchQuery.toLowerCase()) || r.area_name.toLowerCase().includes(searchQuery.toLowerCase()));
    }
    if (filterType !== 'All') {
        filtered = filtered.filter(r => (filterType === 'Urgent SOS Needs' ? r.type === 'need' : r.type === 'offer'));
    }
    if (filterStatus !== 'All Active') {
        filtered = filtered.filter(r => (filterStatus === 'Open Only' ? r.status === 'open' : r.status === 'claimed'));
    }
    if (filterCategory !== 'All') {
        filtered = filtered.filter(r => r.category === filterCategory.toLowerCase().replace(' ', '_'));
    }
    return filtered;
  }, [requests, searchQuery, filterType, filterStatus, filterCategory]);

  useEffect(() => {
    if (params.action === 'sos') {
      setActiveTab('post');
    }
  }, [params.action]);

  const fetchRequests = useCallback(async () => {
        const { data, error } = await supabase
          .from('relief_requests')
          .select('*')
          .neq('status', 'resolved');
        if (data) setRequests(data as ReliefRequest[]);
  }, []);

  useEffect(() => {
    fetchRequests();

    // Subscribe to realtime changes - remove resolved items immediately
    const channel = supabase.channel('dashboard:relief_requests')
      .on('postgres_changes', { event: 'UPDATE', schema: 'public', table: 'relief_requests' }, (payload) => {
        if (payload.new.status === 'resolved') {
          setRequests(prev => prev.filter(r => r.id !== payload.new.id));
        }
      })
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'relief_requests' }, (payload) => {
        // Only add if not resolved (shouldn't happen on insert, but safety check)
        if (payload.new.status !== 'resolved') {
          setRequests(prev => [payload.new as ReliefRequest, ...prev]);
        }
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, [fetchRequests]);

  const sortedRequests = useMemo(() => {
      return [...filteredRequests].sort((a, b) => {
          if (sortBy === 'Newest First') return new Date(b.created_at).getTime() - new Date(a.created_at).getTime();
          const distA = calculateDistanceKm(SAVAR_COORDS.lat, SAVAR_COORDS.lng, a.lat, a.lng);
          const distB = calculateDistanceKm(SAVAR_COORDS.lat, SAVAR_COORDS.lng, b.lat, b.lng);
          return distA - distB;
      });
  }, [filteredRequests, sortBy]);

  const NavItem = ({ tab, icon: Icon, label }: { tab: Tab, icon: any, label: string }) => (
    <button onClick={() => { setActiveTab(tab); setIsMobileMenuOpen(false); }} className={`p-3 rounded flex items-center gap-2 ${activeTab === tab ? 'bg-[#FFFFFF] text-[#0B4F8A] font-bold' : 'hover:bg-blue-800'}`}>
        <Icon size={20}/> {label}
    </button>
  );

  return (
    <div className="flex min-h-screen bg-[#F0F7FF]">
      {/* Persistent Left Sidebar (Desktop) */}
      <aside className="hidden md:flex w-64 bg-[#0B4F8A] text-white flex-col p-4 fixed h-screen">
        <Link href="/" className="text-xl font-bold mb-8 block hover:text-blue-200">← Back to Home</Link>
        <div className="mb-4">
            <LanguageSwitcher />
        </div>
        <nav className="flex flex-col gap-2">
            <NavItem tab="map" icon={Map} label={t.liveReliefMap} />
            <NavItem tab="feed" icon={List} label={t.nearbyRequests} />
            <NavItem tab="post" icon={Plus} label={t.postSosOffer} />
            <NavItem tab="sms" icon={MessageSquare} label={t.offlineSms} />
            <NavItem tab="guide" icon={BookOpen} label={t.howToUse} />
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-6">
        {/* Mobile Header/Menu */}
        <header className="md:hidden flex justify-between items-center bg-[#0B4F8A] text-white p-4 rounded-lg mb-4">
            <h1 className="font-bold">BD Relief Matcher</h1>
            <div className="flex gap-2 items-center">
                <LanguageSwitcher />
                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>{isMobileMenuOpen ? <X/> : <Menu/>}</button>
            </div>
        </header>
        {isMobileMenuOpen && (
            <div className="md:hidden bg-[#0B4F8A] text-white p-4 rounded-lg mb-4 flex flex-col gap-2">
                <NavItem tab="map" icon={Map} label={t.liveReliefMap} />
                <NavItem tab="feed" icon={List} label={t.nearbyRequests} />
                <NavItem tab="post" icon={Plus} label={t.postSosOffer} />
                <NavItem tab="sms" icon={MessageSquare} label={t.offlineSms} />
                <NavItem tab="guide" icon={BookOpen} label={t.howToUse} />
            </div>
        )}

        {/* Content Area */}
        {activeTab === 'map' && (
            <div className="flex flex-col gap-4 h-[calc(100vh-100px)]">
                {/* Tier 1 - KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm border-t-4 border-t-[#DC2626]">
                        <p className="text-xs font-bold text-zinc-500 uppercase">{t.urgentSos}</p>
                        <p className="text-2xl font-bold text-[#DC2626]">{requests.filter(r => r.type === 'need' && r.status === 'open').length}</p>
                        <p className="text-[10px] text-zinc-400">{t.awaitingVolunteer}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm border-t-4 border-t-[#059669]">
                        <p className="text-xs font-bold text-zinc-500 uppercase">{t.supplyOffers}</p>
                        <p className="text-2xl font-bold text-[#059669]">{requests.filter(r => r.type === 'offer' && r.status === 'open').length}</p>
                        <p className="text-[10px] text-zinc-400">{t.availableFor}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm border-t-4 border-t-[#D97706]">
                        <p className="text-xs font-bold text-zinc-500 uppercase">{t.activeDispatches}</p>
                        <p className="text-2xl font-bold text-[#D97706]">{requests.filter(r => r.status === 'claimed').length}</p>
                        <p className="text-[10px] text-zinc-400">{t.volunteersEnRoute}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-zinc-200 shadow-sm border-t-4 border-t-[#0B4F8A]">
                        <p className="text-xs font-bold text-zinc-500 uppercase">{t.closestSignal}</p>
                        <p className="text-2xl font-bold text-[#0B4F8A]">2.4 km</p>
                        <p className="text-[10px] text-zinc-400">{t.realtimeSms}</p>
                    </div>
                </div>

                {/* Tier 2 - Map + Queue */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    <div className="lg:col-span-8 bg-white border border-zinc-200 rounded-xl shadow-md overflow-hidden relative min-h-[460px]">
                        <ReliefMap requests={filteredRequests} onMapClick={() => setIsModalOpen(true)} onActionClick={(r) => { setSelectedRequest(r); setIsActionModalOpen(true); }} />
                        <div className="absolute top-4 right-4 z-[999]">
                            <button onClick={() => setIsModalOpen(true)} className="bg-[#0B4F8A] text-white px-4 py-2 rounded-lg shadow-lg font-bold flex items-center gap-2">
                                <Plus size={18}/> Post SOS / Offer
                            </button>
                        </div>
                    </div>
                    <div className="lg:col-span-4 bg-white border border-zinc-200 rounded-xl shadow-md p-4 overflow-y-auto min-h-[460px] min-w-0">
                        <h3 className="font-bold mb-4">{t.liveDispatchQueue}</h3>
                        <div className="space-y-3">
                            {filteredRequests.map((r: ReliefRequest) => {
                                const dist = calculateDistanceKm(SAVAR_COORDS.lat, SAVAR_COORDS.lng, r.lat, r.lng);
                                return (
                                <div key={r.id} className="p-3 border border-zinc-100 rounded-lg bg-zinc-50 text-sm">
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="font-bold">{r.title}</span>
                                        <span className={`text-[10px] px-1.5 py-0.5 rounded text-white ${r.status === 'open' ? 'bg-[#DC2626]' : 'bg-[#D97706]'}`}>{r.status.toUpperCase()}</span>
                                    </div>
                                    <div className="flex justify-between text-xs text-zinc-500 mb-2">
                                        <span>{r.area_name}</span>
                                        <span>{dist} km away</span>
                                    </div>
                                    <div className="flex gap-2">
                                        <a href={`tel:${r.contact_phone}`} className="flex-1 text-center bg-zinc-100 text-zinc-900 py-1 rounded text-[10px] font-bold hover:bg-zinc-200">Call</a>
                                        <a href={`https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-zinc-100 text-zinc-900 py-1 rounded text-[10px] font-bold hover:bg-zinc-200">Map</a>
                                        <button onClick={() => { setSelectedRequest(r); setIsActionModalOpen(true); }} className="flex-1 bg-[#0B4F8A] text-white rounded text-xs py-1 font-bold">
                                            {r.status === 'open' ? 'Claim Request' : 'Verify Delivery'}
                                        </button>
                                    </div>
                                </div>
                            )})}
                        </div>
                    </div>
                </div>

                {/* Tier 3 - Filters */}
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                    {['Water', 'Food', 'Medicine', 'Power Bank', 'Boat', 'Shelter'].map(c => {
                        const count = requests.filter(r => r.category === c.toLowerCase().replace(' ', '_')).length;
                        const isActive = activeCategory === c;
                        return (
                            <button
                                key={c}
                                onClick={() => setActiveCategory(isActive ? null : c)}
                                className={`rounded-lg shadow-sm flex flex-col items-center justify-center font-bold text-xs ${isActive ? 'bg-[#0B4F8A] text-white' : 'bg-white border border-zinc-200 text-zinc-700 hover:border-[#0B4F8A]'}`}
                            >
                                {c}
                                <span className={`text-[10px] font-normal ${isActive ? 'text-blue-100' : 'text-zinc-500'}`}>{count}</span>
                            </button>
                        );
                    })}
                </div>
            </div>
        )}
        {activeTab === 'feed' && (
            <div className="space-y-4">
                {/* Enhanced Top Filter & Search Bar */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-6 gap-3 bg-white p-4 rounded-xl border border-zinc-200 shadow-sm items-end">
                    <div className="md:col-span-2 xl:col-span-2">
                        <label className="text-xs font-bold text-zinc-500 block mb-1">Search Area / Title</label>
                        <input type="text" placeholder="e.g. Savar, Water..." value={searchQuery} onChange={e => setSearchQuery(e.target.value)} className="w-full p-2 border border-zinc-300 rounded-lg" />
                    </div>
                    <div>
                        <label className="text-xs font-bold text-zinc-500 block mb-1">Type</label>
                        <select value={filterType} onChange={e => setFilterType(e.target.value)} className="w-full p-2 border border-zinc-300 rounded-lg"><option>All</option><option>Urgent SOS Needs</option><option>Supply Offers</option></select>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-zinc-500 block mb-1">Status</label>
                        <select value={filterStatus} onChange={e => setFilterStatus(e.target.value)} className="w-full p-2 border border-zinc-300 rounded-lg"><option>All Active</option><option>Open Only</option><option>Volunteer Claimed</option></select>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-zinc-500 block mb-1">Category</label>
                        <select value={filterCategory} onChange={e => setFilterCategory(e.target.value)} className="w-full p-2 border border-zinc-300 rounded-lg"><option>All</option><option>Water</option><option>Food</option><option>Medicine</option><option>Power Bank</option><option>Boat</option><option>Shelter</option></select>
                    </div>
                    <div>
                        <label className="text-xs font-bold text-zinc-500 block mb-1">Sort</label>
                        <select value={sortBy} onChange={e => setSortBy(e.target.value)} className="w-full p-2 border border-zinc-300 rounded-lg"><option>Newest First</option><option>Closest First</option></select>
                    </div>
                </div>

                {/* Responsive Card Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
                    {sortedRequests.map(r => {
                        const dist = calculateDistanceKm(SAVAR_COORDS.lat, SAVAR_COORDS.lng, r.lat, r.lng);
                        return (
                        <div key={r.id} className="bg-white p-4 border border-zinc-200 rounded-xl shadow-sm space-y-3 flex flex-col">
                            <div className="flex justify-between items-start">
                                <span className={`px-2 py-0.5 rounded text-[10px] font-bold text-white ${r.status === 'claimed' ? 'bg-[#D97706]' : r.type === 'need' ? 'bg-[#DC2626]' : 'bg-[#059669]'}`}>
                                    {r.status === 'claimed' ? 'CLAIMED' : r.type === 'need' ? 'SOS NEED' : 'SUPPLY OFFER'}
                                </span>
                                {r.source === 'sms' && <span className="bg-zinc-800 text-white text-[10px] px-1.5 py-0.5 rounded font-bold">SMS</span>}
                            </div>
                            <div className="flex-1 space-y-1">
                                <h3 className="font-bold text-lg text-zinc-900">{r.title}</h3>
                                <p className="text-sm text-zinc-600">{r.description}</p>
                                <div className="text-xs text-zinc-500 font-bold">{r.area_name} • {dist.toFixed(1)} km away</div>
                            </div>
                            <div className="flex gap-2 pt-2 border-t border-zinc-100">
                                <a href={`tel:${r.contact_phone}`} className="flex-1 text-center bg-zinc-100 text-zinc-900 py-2 rounded text-sm font-bold flex items-center justify-center gap-1 hover:bg-zinc-200"><Phone size={14}/> Call</a>
                                <a href={`https://www.google.com/maps/dir/?api=1&destination=${r.lat},${r.lng}`} target="_blank" rel="noopener noreferrer" className="flex-1 text-center bg-zinc-100 text-zinc-900 py-2 rounded text-sm font-bold flex items-center justify-center gap-1 hover:bg-zinc-200"><Navigation size={14}/> Map</a>
                                <button onClick={() => { setSelectedRequest(r); setIsActionModalOpen(true); }} className="flex-1 bg-[#0B4F8A] text-white py-2 rounded text-sm font-bold hover:bg-blue-900">{r.status === 'open' ? 'Claim Request' : 'Verify Delivery'}</button>
                            </div>
                        </div>
                    )})}
                </div>
            </div>
        )}
        {activeTab === 'post' && (
            <PostRequestPanel onSuccess={fetchRequests} onViewMap={() => setActiveTab('map')} />
        )}
        {activeTab === 'sms' && (
            <SmsCenterPanel onSuccess={fetchRequests} onViewMap={() => setActiveTab('map')} />
        )}
        {activeTab === 'guide' && (
            <GuidePanel onOpenPost={() => setActiveTab('post')} onOpenMap={() => setActiveTab('map')} />
        )}
      </main>

       {/* Modals */}
       <CreateRequestModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
       <ActionModal isOpen={isActionModalOpen} onClose={() => setIsActionModalOpen(false)} request={selectedRequest} userLat={0} userLng={0} onSuccess={fetchRequests} />
       <SmsSimulatorModal isOpen={isSmsSimulatorOpen} onClose={() => setIsSmsSimulatorOpen(false)} />
    </div>
  );
}
