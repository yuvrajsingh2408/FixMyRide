import React, { useState, useEffect, useRef } from 'react';
import { FaMapMarkerAlt, FaCircle } from 'react-icons/fa';

/**
 * Reusable Map Container Component
 * Automatically switches between Google Maps JS API and interactive SVG Canvas fallback.
 */
export const MapContainer = ({
  center = { lat: 25.7617, lng: -80.1918 }, // default Miami
  zoom = 13,
  markers = [],
  routes = [],
  onMarkerDrag = null,
  onMapClick = null,
  interactive = true,
  theme = 'light',
  className = ''
}) => {
  const [googleMapsLoaded, setGoogleMapsLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    if (window.google && window.google.maps) {
      setGoogleMapsLoaded(true);
      return;
    }

    const apiKey = localStorage.getItem('GOOGLE_MAPS_API_KEY') || import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    if (!apiKey || apiKey === 'AIzaSyAx88029192bbbb') {
      setLoadError(true);
      return;
    }

    const scriptId = 'google-maps-script';
    let script = document.getElementById(scriptId);

    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      script.onload = () => setGoogleMapsLoaded(true);
      script.onerror = () => setLoadError(true);
      document.head.appendChild(script);
    } else {
      script.addEventListener('load', () => setGoogleMapsLoaded(true));
      script.addEventListener('error', () => setLoadError(true));
    }
  }, []);

  if (googleMapsLoaded && !loadError) {
    return (
      <RealGoogleMap
        center={center}
        zoom={zoom}
        markers={markers}
        routes={routes}
        onMarkerDrag={onMarkerDrag}
        onMapClick={onMapClick}
        interactive={interactive}
        theme={theme}
        className={className}
      />
    );
  }

  return (
    <MockMapCanvas
      center={center}
      zoom={zoom}
      markers={markers}
      routes={routes}
      onMapClick={onMapClick}
      theme={theme}
      className={className}
    />
  );
};

// --- Google Maps Implementation ---
const RealGoogleMap = ({
  center,
  zoom,
  markers,
  routes,
  onMarkerDrag,
  onMapClick,
  interactive,
  theme,
  className
}) => {
  const mapRef = useRef(null);
  const [map, setMap] = useState(null);
  const [gMarkers, setGMarkers] = useState([]);
  const [gPolylines, setGPolylines] = useState([]);

  const darkStyle = [
    { elementType: 'geometry', stylers: [{ color: '#1e293b' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#1e293b' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#94a3b8' }] },
    { featureType: 'water', elementType: 'geometry', stylers: [{ color: '#0f172a' }] }
  ];

  useEffect(() => {
    if (!mapRef.current) return;

    const mapInstance = new window.google.maps.Map(mapRef.current, {
      center: center,
      zoom: zoom,
      styles: theme === 'dark' ? darkStyle : [],
      disableDefaultUI: !interactive,
      zoomControl: interactive,
      gestureHandling: interactive ? 'auto' : 'none'
    });

    if (onMapClick) {
      mapInstance.addListener('click', (e) => {
        onMapClick({
          lat: e.latLng.lat(),
          lng: e.latLng.lng()
        });
      });
    }

    setMap(mapInstance);
  }, [theme]);

  useEffect(() => {
    if (map) {
      map.setCenter(center);
      map.setZoom(zoom);
    }
  }, [map, center.lat, center.lng, zoom]);

  useEffect(() => {
    if (!map) return;

    gMarkers.forEach(m => m.setMap(null));

    const newGMarkers = markers.map(marker => {
      const gMarker = new window.google.maps.Marker({
        position: { lat: marker.lat, lng: marker.lng },
        map: map,
        title: marker.title,
        draggable: !!onMarkerDrag && marker.draggable
      });

      if (onMarkerDrag) {
        gMarker.addListener('dragend', (e) => {
          onMarkerDrag(marker.id, {
            lat: e.latLng.lat(),
            lng: e.latLng.lng()
          });
        });
      }

      if (marker.details) {
        const infoWindow = new window.google.maps.InfoWindow({
          content: `<div style="padding: 8px; color: #1e293b; font-size: 11px; font-weight: bold;">
            <h4>${marker.title}</h4>
            <p style="font-weight: 500; margin-top: 4px;">${marker.details}</p>
          </div>`
        });
        gMarker.addListener('click', () => {
          infoWindow.open(map, gMarker);
        });
      }

      return gMarker;
    });

    setGMarkers(newGMarkers);
  }, [map, markers]);

  useEffect(() => {
    if (!map) return;

    gPolylines.forEach(p => p.setMap(null));

    const newGPolylines = routes.map(path => {
      const polyline = new window.google.maps.Polyline({
        path: path,
        geodesic: true,
        strokeColor: '#f97316',
        strokeOpacity: 1.0,
        strokeWeight: 4,
        map: map
      });
      return polyline;
    });

    setGPolylines(newGPolylines);
  }, [map, routes]);

  return <div ref={mapRef} className={`w-full h-full ${className}`} />;
};

// --- Custom Interactive Mock Canvas Fallback ---
const MockMapCanvas = ({
  center,
  zoom,
  markers = [],
  routes = [],
  onMapClick,
  theme,
  className
}) => {
  const isDark = theme === 'dark';

  const handleCanvasClick = (e) => {
    if (!onMapClick) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const lat = center.lat + (0.5 - y / rect.height) * 0.05;
    const lng = center.lng + (x / rect.width - 0.5) * 0.05;

    onMapClick({ lat, lng });
  };

  return (
    <div
      onClick={handleCanvasClick}
      className={`relative w-full h-full select-none cursor-crosshair overflow-hidden rounded-3xl border ${
        isDark ? 'bg-secondary-900 border-secondary-800' : 'bg-slate-50 border-secondary-200'
      } ${className}`}
    >
      <div className={`absolute inset-0 bg-[radial-gradient(#ffffff15_1px,transparent_1px)] [background-size:20px_20px] pointer-events-none ${isDark ? '' : 'invert'}`} />

      {/* Mock Map Vector Lines */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none opacity-40" viewBox="0 0 100 100" preserveAspectRatio="none">
        <path d="M 0,25 Q 50,20 100,35" fill="none" stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth="1" />
        <path d="M 10,0 Q 30,50 15,100" fill="none" stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth="1" />
        <path d="M 80,0 Q 70,50 90,100" fill="none" stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth="1" />
        <path d="M 0,75 Q 50,80 100,65" fill="none" stroke={isDark ? '#475569' : '#cbd5e1'} strokeWidth="1" />
      </svg>

      {/* Custom Vector Routes */}
      {routes.length > 0 && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          <path
            d="M 25,65 Q 45,55 55,40 T 75,30"
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
            strokeDasharray="4,4"
          />
        </svg>
      )}

      {/* Render Markers */}
      {markers.map(m => {
        const xOffset = 50 + (m.lng - center.lng) * 1000;
        const yOffset = 50 - (m.lat - center.lat) * 1000;

        const left = Math.max(5, Math.min(95, xOffset));
        const top = Math.max(5, Math.min(95, yOffset));

        return (
          <div
            key={m.id}
            style={{ left: `${left}%`, top: `${top}%` }}
            className="absolute transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer pointer-events-auto"
            title={m.title}
          >
            <div className="flex flex-col items-center">
              {/* Ping Ring */}
              <span className="absolute h-6 w-6 rounded-full bg-primary-500/30 animate-ping opacity-70 pointer-events-none" />

              {/* Pin */}
              <div className={`p-2 rounded-xl border shadow-lg flex items-center justify-center ${
                m.type === 'Customer' ? 'bg-red-500 text-white border-red-400' :
                m.type === 'Mechanic' ? 'bg-primary-500 text-neutral-dark border-primary-400' :
                'bg-blue-500 text-white border-blue-400'
              }`}>
                <FaMapMarkerAlt size={12} />
              </div>

              {/* Overlay Label Card */}
              <div className="absolute top-8 bg-secondary-900 border border-secondary-800 text-white rounded-lg px-2 py-1 text-[9px] font-bold whitespace-nowrap shadow-xl opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none">
                {m.title}
              </div>
            </div>
          </div>
        );
      })}

      {/* Map Badge Notification */}
      <div className="absolute bottom-4 left-4 bg-secondary-900/80 backdrop-blur-md border border-secondary-850 px-3 py-1.5 rounded-full text-[9px] font-extrabold text-secondary-300 uppercase tracking-widest flex items-center gap-1.5 shadow-lg">
        <FaCircle className="text-amber-500 animate-pulse" size={6} />
        <span>Simulated GPS Active</span>
      </div>
    </div>
  );
};
