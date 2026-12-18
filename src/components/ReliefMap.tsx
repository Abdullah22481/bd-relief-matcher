'use client';

import { useEffect, useState, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { ReliefRequest } from '@/lib/supabase';
import { calculateDistanceKm, SAVAR_COORDS } from '@/lib/geo';
import { MapPin, AlertCircle, CheckCircle, Package } from 'lucide-react';

// Fix for default Leaflet marker icons not loading

const customIcon = (color: string) => L.divIcon({
  html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 9999px; border: 3px solid white; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);"></div>`,
  className: 'custom-marker',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 12);
  }, [center, map]);
  return null;
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lng: number) => void }) {
  useMapEvents({
    click(e) {
      onMapClick(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function ReliefMap({ requests, onMapClick, onActionClick }: { requests: ReliefRequest[], onMapClick?: (lat: number, lng: number) => void, onActionClick?: (request: ReliefRequest) => void }) {
  const [userPos, setUserPos] = useState<[number, number]>([SAVAR_COORDS.lat, SAVAR_COORDS.lng]);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => setUserPos([pos.coords.latitude, pos.coords.longitude]),
        () => console.warn("Geolocation denied, using fallback"),
        { enableHighAccuracy: true }
      );
    }
  }, []);

  const getMarkerColor = (request: ReliefRequest) => {
    if (request.status === 'claimed') return '#D97706'; // Triage Moderate
    if (request.type === 'need') return '#DC2626'; // Triage Critical
    return '#059669'; // Triage Resolved / Offer
  };

  return (
    <div className="h-full w-full rounded-lg overflow-hidden relative">
      <div className="absolute bottom-4 left-4 z-[1000] bg-white/90 p-3 rounded-lg shadow-lg text-xs space-y-1 backdrop-blur-sm border border-slate-200">
        <p className="font-bold mb-1">Pin Legend</p>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#DC2626]"></div> Urgent SOS</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#059669]"></div> Aid Offer</div>
        <div className="flex items-center gap-2"><div className="w-3 h-3 rounded-full bg-[#D97706]"></div> Claimed</div>
      </div>
      <MapContainer center={userPos} zoom={12} className="h-full w-full">
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
        <MapController center={userPos} />
        {onMapClick && <MapClickHandler onMapClick={onMapClick} />}
        {requests.map((req) => (
          <Marker
            key={req.id}
            position={[req.lat, req.lng]}
            icon={customIcon(getMarkerColor(req))}
          >
            <Popup>
              <div className="p-2 space-y-2">
                <h3 className="font-bold">{req.title}</h3>
                <p className="text-sm">Category: {req.category}</p>
                <p className="text-sm">Area: {req.area_name}</p>
                <p className="text-sm">Distance: {calculateDistanceKm(userPos[0], userPos[1], req.lat, req.lng)} km</p>
                <p className="text-sm font-semibold mt-1">Status: {req.status}</p>
                {onActionClick && (
                    <button onClick={() => onActionClick(req)} className="w-full bg-blue-600 text-white py-1 rounded text-sm">
                        {req.status === 'open' ? 'Claim Request' : 'Verify Delivery'}
                    </button>
                )}
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
      <button
        onClick={() => setUserPos([userPos[0], userPos[1]])}
        className="absolute bottom-4 right-4 z-[1000] bg-white p-2 rounded shadow-lg"
      >
        Locate Me
      </button>
    </div>
  );
}
