
import React, { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Search, MapPin } from 'lucide-react';

interface MapComponentProps {
  onLocationSelect?: (location: { address: string; latitude: number; longitude: number }) => void;
  showAddressSearch?: boolean;
  markers?: Array<{ latitude: number; longitude: number; title: string; description?: string }>;
}

const MapComponent = ({ onLocationSelect, showAddressSearch = true, markers = [] }: MapComponentProps) => {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<mapboxgl.Map | null>(null);
  const [searchAddress, setSearchAddress] = useState('');
  const [mapboxToken, setMapboxToken] = useState('');

  useEffect(() => {
    if (!mapContainer.current || !mapboxToken) return;

    mapboxgl.accessToken = mapboxToken;
    
    map.current = new mapboxgl.Map({
      container: mapContainer.current,
      style: 'mapbox://styles/mapbox/streets-v12',
      center: [-77.0428, -12.0464], // Lima, Peru
      zoom: 12
    });

    map.current.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add markers
    markers.forEach(marker => {
      new mapboxgl.Marker()
        .setLngLat([marker.longitude, marker.latitude])
        .setPopup(new mapboxgl.Popup().setHTML(`
          <h3>${marker.title}</h3>
          ${marker.description ? `<p>${marker.description}</p>` : ''}
        `))
        .addTo(map.current!);
    });

    return () => {
      map.current?.remove();
    };
  }, [mapboxToken, markers]);

  const searchLocation = async () => {
    if (!searchAddress || !mapboxToken) return;

    try {
      const response = await fetch(
        `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(searchAddress)}.json?access_token=${mapboxToken}&country=PE&limit=1`
      );
      const data = await response.json();

      if (data.features && data.features.length > 0) {
        const feature = data.features[0];
        const [longitude, latitude] = feature.center;
        
        if (map.current) {
          map.current.flyTo({
            center: [longitude, latitude],
            zoom: 15
          });

          new mapboxgl.Marker()
            .setLngLat([longitude, latitude])
            .addTo(map.current);
        }

        if (onLocationSelect) {
          onLocationSelect({
            address: feature.place_name,
            latitude,
            longitude
          });
        }
      }
    } catch (error) {
      console.error('Error searching location:', error);
    }
  };

  return (
    <div className="space-y-4">
      {/* Token input - temporal hasta conectar con Supabase */}
      {!mapboxToken && (
        <div className="p-4 border rounded-lg bg-yellow-50 border-yellow-200">
          <p className="text-sm text-yellow-800 mb-2">
            Para usar mapas, ingresa tu token público de Mapbox:
          </p>
          <Input
            placeholder="pk.eyJ1IjoiZXhhbXBsZSIsImEiOiJjazA..."
            value={mapboxToken}
            onChange={(e) => setMapboxToken(e.target.value)}
          />
          <p className="text-xs text-yellow-700 mt-1">
            Obtén tu token en <a href="https://mapbox.com/" target="_blank" rel="noopener noreferrer" className="underline">mapbox.com</a>
          </p>
        </div>
      )}

      {showAddressSearch && mapboxToken && (
        <div className="flex gap-2">
          <Input
            placeholder="Buscar dirección..."
            value={searchAddress}
            onChange={(e) => setSearchAddress(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && searchLocation()}
          />
          <Button onClick={searchLocation} size="sm">
            <Search className="w-4 h-4" />
          </Button>
        </div>
      )}

      <div 
        ref={mapContainer} 
        className="w-full h-64 rounded-lg border"
        style={{ minHeight: '256px' }}
      />
    </div>
  );
};

export default MapComponent;
