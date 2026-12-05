'use client';

import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { EmptyState } from '@/components/shared/EmptyState';

export interface BloodBankLocation {
  id: string;
  name: string;
  district: string;
  distanceBand: string;
  hours: string;
  lat: number;
  lng: number;
}

interface BloodBankMapProps {
  locations: BloodBankLocation[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  isBn?: boolean;
}

const DHAKA_CENTER: [number, number] = [23.8103, 90.4125];

function createMarkerIcon(isSelected: boolean) {
  return L.divIcon({
    className: 'custom-blood-bank-marker',
    html: `<div style="
      width: ${isSelected ? '22px' : '16px'};
      height: ${isSelected ? '22px' : '16px'};
      border-radius: 9999px;
      background: ${isSelected ? '#C8102E' : '#1D6FD8'};
      border: 3px solid #ffffff;
      box-shadow: 0 2px 8px rgba(14,42,92,0.45);
      transition: all 0.2s ease;
    "></div>`,
    iconSize: isSelected ? [22, 22] : [16, 16],
    iconAnchor: isSelected ? [11, 11] : [8, 8],
  });
}

function MapController({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, 13, { animate: true });
  }, [center, map]);
  return null;
}

export default function BloodBankMap({
  locations,
  selectedId,
  onSelect,
  isBn = false,
}: BloodBankMapProps) {
  const [hasError, setHasError] = useState(false);

  const selectedLoc = locations.find((l) => l.id === selectedId);
  const activeCenter: [number, number] = selectedLoc
    ? [selectedLoc.lat, selectedLoc.lng]
    : DHAKA_CENTER;

  if (hasError) {
    return (
      <div className="flex h-[360px] items-center justify-center p-6">
        <EmptyState
          title={isBn ? 'মানচিত্র লোড করা যায়নি' : 'Map could not load'}
          description={
            isBn
              ? 'মানচিত্র লোড করা যায়নি। তালিকাটি এখনও দেখা যাবে।'
              : 'Map could not load. The list is still available.'
          }
        />
      </div>
    );
  }

  return (
    <div className="relative h-[360px] w-full overflow-hidden rounded-2xl lg:h-[520px]">
      <MapContainer
        center={DHAKA_CENTER}
        zoom={12}
        scrollWheelZoom={false}
        className="h-full w-full z-0"
        whenReady={() => setHasError(false)}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          eventHandlers={{
            tileerror: () => {
              // Keep map interactive if individual tiles fail, only fallback if needed
            },
          }}
        />
        {selectedLoc && <MapController center={activeCenter} />}
        {locations.map((loc) => (
          <Marker
            key={loc.id}
            position={[loc.lat, loc.lng]}
            icon={createMarkerIcon(loc.id === selectedId)}
            eventHandlers={{
              click: () => onSelect(loc.id),
            }}
          >
            <Popup>
              <div className="text-xs">
                <p className="font-semibold text-[#0E2A5C]">{loc.name}</p>
                <p className="text-slate-600">{loc.district} • {loc.distanceBand}</p>
                <p className="text-slate-500">{loc.hours}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
