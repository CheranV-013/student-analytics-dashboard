import { useEffect, useRef } from 'react';
import { MarkerClusterer } from '@googlemaps/markerclusterer';

let loaderPromise = null;

function loadGoogleMaps(apiKey) {
  if (loaderPromise) return loaderPromise;
  loaderPromise = new Promise((resolve, reject) => {
    if (window.google && window.google.maps) {
      resolve(window.google.maps);
      return;
    }

    const script = document.createElement('script');
    script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=visualization`;
    script.async = true;
    script.onload = () => resolve(window.google.maps);
    script.onerror = reject;
    document.head.appendChild(script);
  });
  return loaderPromise;
}

export default function VisitorMap({ visits }) {
  const mapRef = useRef(null);
  const mapInstance = useRef(null);
  const markersRef = useRef([]);
  const clusterRef = useRef(null);
  const heatmapRef = useRef(null);
  const infoWindowRef = useRef(null);

  useEffect(() => {
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey) return;

    loadGoogleMaps(apiKey).then((maps) => {
      if (mapInstance.current) return;
      mapInstance.current = new maps.Map(mapRef.current, {
        center: { lat: 20, lng: 0 },
        zoom: 2,
        styles: [
          { elementType: 'geometry', stylers: [{ color: '#f8fafc' }] },
          { elementType: 'labels.text.stroke', stylers: [{ color: '#ffffff' }] },
          { elementType: 'labels.text.fill', stylers: [{ color: '#475569' }] },
          {
            featureType: 'administrative',
            elementType: 'geometry.stroke',
            stylers: [{ color: '#cbd5f5' }]
          },
          {
            featureType: 'poi',
            elementType: 'labels.text.fill',
            stylers: [{ color: '#64748b' }]
          },
          {
            featureType: 'road',
            elementType: 'geometry',
            stylers: [{ color: '#e2e8f0' }]
          }
        ]
      });

      infoWindowRef.current = new maps.InfoWindow();
    });
  }, []);

  useEffect(() => {
    async function updateMarkers() {
      const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
      if (!apiKey) return;

      const maps = await loadGoogleMaps(apiKey);
      if (!mapInstance.current) return;

      markersRef.current.forEach((marker) => marker.setMap(null));
      markersRef.current = [];

      const bounds = new maps.LatLngBounds();
      const points = [];

      visits.forEach((visit) => {
        if (!visit.latitude || !visit.longitude) return;
        const position = { lat: visit.latitude, lng: visit.longitude };
        bounds.extend(position);
        points.push(new maps.LatLng(position.lat, position.lng));

        const marker = new maps.Marker({
          position,
          map: mapInstance.current
        });

        marker.addListener('click', () => {
          const content = `
            <div style="font-family: Manrope, sans-serif; font-size: 12px;">
              <strong>${visit.city || 'Unknown'}, ${visit.country || 'Unknown'}</strong><br />
              ${visit.browser || 'Unknown'} on ${visit.device || 'device'}<br />
              ${new Date(visit.timestamp).toLocaleString()}
            </div>
          `;
          infoWindowRef.current.setContent(content);
          infoWindowRef.current.open(mapInstance.current, marker);
        });

        markersRef.current.push(marker);
      });

      if (clusterRef.current) clusterRef.current.clearMarkers();
      clusterRef.current = new MarkerClusterer({
        map: mapInstance.current,
        markers: markersRef.current
      });

      if (heatmapRef.current) heatmapRef.current.setMap(null);
      heatmapRef.current = new maps.visualization.HeatmapLayer({
        data: points,
        radius: 30
      });
      heatmapRef.current.setMap(mapInstance.current);

      if (!bounds.isEmpty()) {
        mapInstance.current.fitBounds(bounds);
      }
    }

    updateMarkers();
  }, [visits]);

  if (!import.meta.env.VITE_GOOGLE_MAPS_API_KEY) {
    return (
      <div className="h-full flex items-center justify-center text-sm text-slate">
        Set VITE_GOOGLE_MAPS_API_KEY to load the map.
      </div>
    );
  }

  return <div ref={mapRef} className="h-full w-full rounded-2xl" />;
}
