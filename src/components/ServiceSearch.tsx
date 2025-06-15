
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Star, MapPin, User, Locate } from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import MapComponent from './MapComponent';

interface ServiceSearchProps {
  onBack: () => void;
  onSwitchToWorker: () => void;
  onSearchResults: (query: string) => void;
}

const ServiceSearch = ({ onBack, onSwitchToWorker, onSearchResults }: ServiceSearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLocation, setSelectedLocation] = useState<{ address: string; latitude: number; longitude: number } | null>(null);
  const { latitude, longitude, error, loading, getCurrentLocation, hasLocation } = useGeolocation();

  const handleSearch = () => {
    if (searchQuery.trim()) {
      // Simular búsqueda con ubicación
      const locationInfo = selectedLocation || (hasLocation ? { latitude, longitude } : null);
      console.log('Buscando:', searchQuery, 'en ubicación:', locationInfo);
      
      // Simular que encontramos resultados
      setTimeout(() => {
        onSearchResults(searchQuery);
      }, 500);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleLocationSelect = (location: { address: string; latitude: number; longitude: number }) => {
    setSelectedLocation(location);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header with role switch */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">¿Qué necesitas?</h1>
              <p className="text-gray-600">Busca especialistas cerca de ti</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={onSwitchToWorker}
            className="flex items-center gap-2 border-green-600 text-green-600 hover:bg-green-50"
          >
            <User className="w-4 h-4" />
            Soy Especialista
          </Button>
        </div>

        <div className="space-y-6">
          {/* Ubicación con GPS */}
          <Card className="border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">Mi ubicación actual (GPS)</p>
                    <p className="text-sm text-gray-600">
                      {hasLocation 
                        ? "Ubicación GPS detectada - buscando especialistas cercanos" 
                        : "Permite ubicación para encontrar especialistas cerca"
                      }
                    </p>
                  </div>
                </div>
                <Button
                  variant="outline"
                  onClick={getCurrentLocation}
                  disabled={loading}
                  className="flex items-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
                >
                  <Locate className="w-4 h-4" />
                  {loading ? "Ubicando..." : hasLocation ? "Actualizar" : "Usar mi ubicación"}
                </Button>
              </div>
              {error && (
                <div className="mt-3 text-sm">
                  <p className="text-red-600 flex items-center gap-2">
                    <span>⚠️</span> {error}
                  </p>
                </div>
              )}
              {hasLocation && (
                <div className="mt-3 text-sm">
                  <p className="text-green-600 flex items-center gap-2">
                    <span>✅</span> Ubicación GPS obtenida correctamente
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Coordenadas: {latitude?.toFixed(6)}, {longitude?.toFixed(6)}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Mapa para buscar ubicación */}
          <Card>
            <CardContent className="p-6">
              <h3 className="font-semibold mb-4">O busca tu ubicación en el mapa</h3>
              <MapComponent onLocationSelect={handleLocationSelect} />
              {selectedLocation && (
                <div className="mt-3 text-sm">
                  <p className="text-green-600 flex items-center gap-2">
                    <span>✅</span> Ubicación seleccionada en el mapa
                  </p>
                  <p className="text-xs text-gray-600">
                    {selectedLocation.address}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Search Input */}
          <Card>
            <CardContent className="p-8">
              <div className="space-y-4">
                <div className="relative">
                  <Input
                    placeholder="Ej: soldador, hacer una mesa, plomero, marketing..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyPress={handleKeyPress}
                    className="text-lg py-6 pr-12"
                  />
                  <Button 
                    onClick={handleSearch}
                    disabled={!searchQuery.trim()}
                    className="absolute right-2 top-2 bg-blue-600 hover:bg-blue-700"
                    size="sm"
                  >
                    <Search className="w-4 h-4" />
                  </Button>
                </div>
                
                <div className="flex items-center gap-2 text-sm text-gray-600">
                  <MapPin className="w-4 h-4" />
                  <span>
                    {hasLocation || selectedLocation
                      ? "Te mostraremos especialistas cerca de tu ubicación"
                      : "Activa la ubicación o selecciona en el mapa para ver especialistas cercanos"
                    }
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Popular categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-gray-900">Búsquedas populares</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {[
                "Plomero", "Electricista", "Carpintero", "Soldador",
                "Pintor", "Limpieza", "Marketing", "Diseño"
              ].map((category, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="justify-start h-auto p-3"
                  onClick={() => {
                    setSearchQuery(category.toLowerCase());
                    setTimeout(() => onSearchResults(category.toLowerCase()), 500);
                  }}
                >
                  {category}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ServiceSearch;
