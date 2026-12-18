'use client';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';

const MapEvents = ({ setLat, setLng }: { setLat: (lat: number) => void, setLng: (lng: number) => void }) => {
    useMapEvents({
        click(e: any) {
            setLat(e.latlng.lat);
            setLng(e.latlng.lng);
        },
    });
    return null;
};

export default function MapComponent({ lat, lng, setLat, setLng }: { lat: number, lng: number, setLat: (lat: number) => void, setLng: (lng: number) => void }) {
    return (
        <MapContainer center={[lat, lng]} zoom={13} className="h-full w-full">
            <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
            <Marker position={[lat, lng]} />
            <MapEvents setLat={setLat} setLng={setLng} />
        </MapContainer>
    );
}
