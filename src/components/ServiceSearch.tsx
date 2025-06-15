import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Star, MapPin, User, Locate } from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";

interface ServiceSearchProps {
  onBack: () => void;
  onSwitchToWorker: () => void;
  onSearchResults: (query: string) => void;
}

const ServiceSearch = ({ onBack, onSwitchToWorker, onSearchResults }: ServiceSearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const { latitude, longitude, error, loading, getCurrentLocation, hasLocation } = useGeolocation();

  const mockWorkers = [
    {
      id: 1,
      name: "Carlos Rodríguez",
      specialty: "Soldadura",
      rating: 4.9,
      distance: "0.8 km",
      price: "$25-35/hora",
      reviews: 127,
      avatar: "CR",
      description: "15 años soldando estructuras metálicas"
    },
    {
      id: 2,
      name: "María González", 
      specialty: "Carpintería",
      rating: 4.7,
      distance: "1.2 km",
      price: "$20-30/hora",
      reviews: 89,
      avatar: "MG",
      description: "Especialista en muebles a medida"
    },
    {
      id: 3,
      name: "José Martinez",
      specialty: "Marketing Digital",
      rating: 4.8,
      distance: "1.5 km", 
      price: "$40-60/hora",
      reviews: 156,
      avatar: "JM",
      description: "Consultor en redes sociales y publicidad"
    }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      onSearchResults(searchQuery);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const getLocationText = () => {
    if (loading) return "Obteniendo ubicación...";
    if (error) return `Error: ${error}`;
    if (hasLocation) return `Ubicación: ${latitude?.toFixed(4)}, ${longitude?.toFixed(4)}`;
    return "Obtener ubicación actual";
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

        {!showResults ? (
          <div className="space-y-6">
            {/* Location Card */}
            <Card className="border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Mi ubicación actual</p>
                      <p className="text-sm text-gray-600">
                        {hasLocation 
                          ? "Ubicación detectada - buscando especialistas cercanos" 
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
                {(error || hasLocation) && (
                  <div className="mt-3 text-sm">
                    {error ? (
                      <p className="text-red-600 flex items-center gap-2">
                        <span>⚠️</span> {error}
                      </p>
                    ) : (
                      <p className="text-green-600 flex items-center gap-2">
                        <span>✅</span> Ubicación obtenida correctamente
                      </p>
                    )}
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
                      {hasLocation 
                        ? "Te mostraremos especialistas cerca de tu ubicación actual"
                        : "Activa la ubicación para ver especialistas cercanos"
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
                      onSearchResults(category.toLowerCase());
                    }}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div>
            <p>Redirigiendo a resultados...</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceSearch;
