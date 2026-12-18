'use client';

import 'leaflet/dist/leaflet.css';
import { useEffect, useRef } from 'react';
import type { Map } from 'leaflet';
import { SERVICE_AREAS, SERVICE_AREA_COUNT } from '@/lib/business';
import { MUNICIPALITY_COORDINATES } from '@/lib/town-coordinates';

export default function ServiceAreaMapInner() {
  const mapRef = useRef<Map | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return;

    let L: typeof import('leaflet');
    let destroyed = false;

    const init = async () => {
      L = (await import('leaflet')).default;

      if (destroyed) return;

      const map = L.map(containerRef.current!, {
        zoomControl: true,
        scrollWheelZoom: false,
      });

      mapRef.current = map;
      map.fitBounds(
        SERVICE_AREAS.map((name) => MUNICIPALITY_COORDINATES[name]),
        {
          padding: [24, 24],
          maxZoom: 11,
        },
      );

      // CARTO now watermarks unauthenticated tiles. Standard OSM tiles require
      // no API key and load directly in the browser with normal caching/referrers.
      L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution:
          '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        className: 'service-area-tiles',
        maxZoom: 19,
      }).addTo(map);

      SERVICE_AREAS.forEach((name) => {
        const [lat, lng] = MUNICIPALITY_COORDINATES[name];
        const dotIcon = L.divIcon({
          className: '',
          html: `<div style="
 width:12px;height:12px;
 background:#22c55e;
 border-radius:50%;
 border:2px solid #fff;
 box-shadow:0 0 6px 2px rgba(34,197,94,0.6);
 animation:pulse-dot 2s ease-in-out infinite;
"></div>`,
          iconSize: [12, 12],
          iconAnchor: [6, 6],
        });

        L.marker([lat, lng], { icon: dotIcon, zIndexOffset: 1000, title: name })
          .addTo(map)
          .bindTooltip(name, {
            permanent: false,
            direction: 'top',
            offset: [0, -8],
            className: 'municipality-tooltip',
          });
      });
    };

    init();

    return () => {
      destroyed = true;
      mapRef.current?.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <>
      <style>{`
 .service-area-tiles {
 filter: grayscale(1) invert(1) brightness(0.9);
 }
 @keyframes pulse-dot {
 0%, 100% { transform: scale(1); opacity: 1; }
 50% { transform: scale(1.3); opacity: 0.7; }
 }
 .municipality-tooltip {
 background: rgba(15,23,42,0.9) !important;
 border: 1px solid #3b82f6 !important;
 color: #e2e8f0 !important;
 font-size: 11px !important;
 font-weight: 600 !important;
 padding: 3px 7px !important;
 border-radius: 4px !important;
 box-shadow: none !important;
 }
 .municipality-tooltip::before { display: none !important; }
`}</style>
      <div
        ref={containerRef}
        style={{ width: '100%', height: '100%', minHeight: '400px' }}
        aria-label={`Interactive map of our ${SERVICE_AREA_COUNT} Connecticut service communities`}
      />
    </>
  );
}
