
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Search, Star } from "lucide-react";

interface ServiceSearchProps {
  onBack: () => void;
}

const ServiceSearch = ({ onBack }: ServiceSearchProps) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [description, setDescription] = useState('');
  const [showResults, setShowResults] = useState(false);

  const mockWorkers = [
    {
      id: 1,
      name: "Carlos Rodríguez",
      specialty: "Plomería",
      rating: 4.9,
      distance: "0.8 km",
      price: "$25-35/hora",
      reviews: 127,
      avatar: "CR"
    },
    {
      id: 2,
      name: "María González",
      specialty: "Plomería",
      rating: 4.7,
      distance: "1.2 km",
      price: "$20-30/hora",
      reviews: 89,
      avatar: "MG"
    },
    {
      id: 3,
      name: "José Martínez",
      specialty: "Plomería",
      rating: 4.8,
      distance: "1.5 km",
      price: "$30-40/hora",
      reviews: 156,
      avatar: "JM"
    }
  ];

  const handleSearch = () => {
    if (searchQuery.trim()) {
      setShowResults(true);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">¿Qué necesitas?</h1>
            <p className="text-gray-600">Describe el servicio que buscas</p>
          </div>
        </div>

        {!showResults ? (
          /* Search Form */
          <Card>
            <CardHeader>
              <CardTitle>Buscar Especialista</CardTitle>
              <CardDescription>
                Cuéntanos qué tipo de trabajo necesitas y te conectaremos con los mejores profesionales
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <Label htmlFor="service">Tipo de servicio *</Label>
                <Input
                  id="service"
                  placeholder="Ej: plomero, electricista, carpintero..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="mt-2"
                />
              </div>
              
              <div>
                <Label htmlFor="description">Describe tu problema</Label>
                <Textarea
                  id="description"
                  placeholder="Ej: Se tapó la cañería del baño y no drena el agua..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="mt-2 min-h-[100px]"
                />
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>Usaremos tu ubicación para encontrar especialistas cerca</span>
              </div>

              <Button 
                onClick={handleSearch} 
                className="w-full bg-blue-600 hover:bg-blue-700"
                disabled={!searchQuery.trim()}
              >
                <Search className="w-4 h-4 mr-2" />
                Buscar Especialistas
              </Button>
            </CardContent>
          </Card>
        ) : (
          /* Search Results */
          <div>
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-2xl font-bold text-gray-900">Especialistas Disponibles</h2>
                <p className="text-gray-600">
                  {mockWorkers.length} plomeros encontrados cerca de ti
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
                            <p className="text-gray-600">{worker.specialty}</p>
                            
                            <div className="flex items-center gap-4 mt-2 text-sm text-gray-600">
                              <div className="flex items-center gap-1">
                                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                <span className="font-medium">{worker.rating}</span>
                                <span>({worker.reviews} reseñas)</span>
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
