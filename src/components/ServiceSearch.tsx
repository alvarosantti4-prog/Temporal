
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Search, Star, MapPin, User } from "lucide-react";

interface ServiceSearchProps {
  onBack: () => void;
  onSwitchToWorker: () => void;
}

const ServiceSearch = ({ onBack, onSwitchToWorker }: ServiceSearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showResults, setShowResults] = useState(false);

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
      name: "José Martínez",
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
      setShowResults(true);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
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
            className="flex items-center gap-2"
          >
            <User className="w-4 h-4" />
            Soy Trabajador
          </Button>
        </div>

        {!showResults ? (
          /* Simple Search Input */
          <div className="space-y-6">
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
                    <span>Te mostraremos especialistas cerca de tu ubicación</span>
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
                      setShowResults(true);
                    }}
                  >
                    {category}
                  </Button>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* Search Results */
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Especialistas Disponibles</h2>
                <p className="text-gray-600">
                  {mockWorkers.length} especialistas encontrados cerca de ti
                </p>
              </div>
              <Button variant="outline" onClick={() => setShowResults(false)}>
                Nueva búsqueda
              </Button>
            </div>

            <div className="space-y-4">
              {mockWorkers.map((worker) => (
                <Card key={worker.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 font-semibold text-lg">
                        {worker.avatar}
                      </div>
                      
                      <div className="flex-1">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="text-xl font-semibold text-gray-900">{worker.name}</h3>
                            <p className="text-blue-600 font-medium">{worker.specialty}</p>
                            <p className="text-gray-600 text-sm mt-1">{worker.description}</p>
                            
                            <div className="flex items-center gap-4 mt-3 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium">{worker.rating}</span>
                                <span>({worker.reviews})</span>
                              </div>
                              <div className="flex items-center gap-1">
                                <MapPin className="w-4 h-4" />
                                <span>{worker.distance}</span>
                              </div>
                            </div>
                          </div>
                          
                          <div className="text-right">
                            <div className="text-lg font-semibold text-gray-900">{worker.price}</div>
                            <Button className="mt-2 bg-green-600 hover:bg-green-700">
                              Contactar
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ServiceSearch;
