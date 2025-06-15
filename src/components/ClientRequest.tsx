
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Search } from "lucide-react";

interface ClientRequestProps {
  onBack: () => void;
}

const ClientRequest = ({ onBack }: ClientRequestProps) => {
  const [requestData, setRequestData] = useState({
    serviceType: '',
    description: '',
    urgency: '',
    budget: '',
    location: '',
    contactInfo: ''
  });

  const serviceTypes = [
    "Plomería", "Electricidad", "Carpintería", "Drywall", 
    "Pintura", "Soldadura", "Jardinería", "Limpieza",
    "Albañilería", "Mecánica", "Refrigeración", "Otro"
  ];

  const urgencyLevels = [
    "Urgente (hoy)", 
    "Pronto (esta semana)", 
    "No hay prisa (cuando sea conveniente)"
  ];

  const handleInputChange = (field: string, value: string) => {
    setRequestData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Solicitud de cliente creada:', requestData);
    // Aquí se implementaría la búsqueda de especialistas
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
            <h1 className="text-3xl font-bold text-gray-900">Solicitar Servicio</h1>
            <p className="text-gray-600">Describe qué necesitas y encontraremos al especialista perfecto</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Tipo de Servicio */}
          <Card>
            <CardHeader>
              <CardTitle>¿Qué tipo de servicio necesitas?</CardTitle>
              <CardDescription>
                Selecciona la especialidad que mejor describe tu problema
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="serviceType">Tipo de servicio *</Label>
                <select
                  id="serviceType"
                  value={requestData.serviceType}
                  onChange={(e) => handleInputChange('serviceType', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecciona un servicio</option>
                  {serviceTypes.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Descripción del Problema */}
          <Card>
            <CardHeader>
              <CardTitle>Describe tu problema</CardTitle>
              <CardDescription>
                Proporciona todos los detalles posibles para ayudar al especialista
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="description">Descripción detallada *</Label>
                <Textarea
                  id="description"
                  placeholder="Ej: Se tapó la cañería del baño principal, el agua no drena y hay un olor desagradable. El problema comenzó hace 2 días..."
                  value={requestData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Urgencia y Presupuesto */}
          <Card>
            <CardHeader>
              <CardTitle>Detalles del Trabajo</CardTitle>
              <CardDescription>
                Ayúdanos a encontrar al especialista adecuado
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="urgency">¿Qué tan urgente es? *</Label>
                <select
                  id="urgency"
                  value={requestData.urgency}
                  onChange={(e) => handleInputChange('urgency', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecciona la urgencia</option>
                  {urgencyLevels.map((level, index) => (
                    <option key={index} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="budget">Presupuesto estimado (USD)</Label>
                <Input
                  id="budget"
                  placeholder="Ej: 50-100"
                  value={requestData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="mt-2"
                />
                <p className="text-sm text-gray-600 mt-1">
                  Opcional. Esto ayuda a los especialistas a hacer mejores ofertas.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Ubicación y Contacto */}
          <Card>
            <CardHeader>
              <CardTitle>Ubicación y Contacto</CardTitle>
              <CardDescription>
                Información necesaria para coordinar el servicio
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="location">Dirección aproximada</Label>
                <Input
                  id="location"
                  placeholder="Ej: Sector Centro, cerca del parque principal"
                  value={requestData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="contactInfo">Información de contacto *</Label>
                <Input
                  id="contactInfo"
                  placeholder="Tu número de teléfono"
                  value={requestData.contactInfo}
                  onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>Usaremos tu ubicación para encontrar especialistas cercanos</span>
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
            disabled={!requestData.serviceType || !requestData.description || !requestData.urgency || !requestData.contactInfo}
          >
            <Search className="w-4 h-4 mr-2" />
            Buscar Especialistas Disponibles
          </Button>
        </div>
      </div>
    </div>
  );
};

export default ClientRequest;
