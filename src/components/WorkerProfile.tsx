
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Star, MapPin, Search } from "lucide-react";

interface WorkerProfileProps {
  onBack: () => void;
  onSwitchToClient: () => void;
}

const WorkerProfile = ({ onBack, onSwitchToClient }: WorkerProfileProps) => {
  const [profileData, setProfileData] = useState({
    name: '',
    specialty: '',
    experience: '',
    description: '',
    hourlyRate: '',
    phone: ''
  });

  const specialties = [
    "Plomería", "Electricidad", "Carpintería", "Drywall", 
    "Pintura", "Soldadura", "Jardinería", "Limpieza",
    "Albañilería", "Mecánica", "Refrigeración", "Marketing",
    "Diseño Gráfico", "Recursos Humanos", "Contabilidad", 
    "Paseador de perros", "Niñera", "Cuidado de adultos mayores",
    "Tutorías", "Clases particulares", "Mudanzas", "Otro"
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = () => {
    console.log('Perfil de trabajador creado:', profileData);
    // Aquí se implementaría el guardado del perfil
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Crear Perfil de Especialista</h1>
              <p className="text-gray-600">Comparte tu experiencia y encuentra trabajos</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={onSwitchToClient}
            className="flex items-center gap-2"
          >
            <Search className="w-4 h-4" />
            Buscar Trabajo
          </Button>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Información Personal</CardTitle>
              <CardDescription>
                Esta información será visible para los clientes
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">Nombre completo *</Label>
                <Input
                  id="name"
                  placeholder="Tu nombre completo"
                  value={profileData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone">Teléfono *</Label>
                <Input
                  id="phone"
                  placeholder="Tu número de teléfono"
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="mt-2"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tu Especialidad</CardTitle>
              <CardDescription>
                Describe tu experiencia - no necesitas certificados, tu trabajo habla por ti
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="specialty">Especialidad principal *</Label>
                <select
                  id="specialty"
                  value={profileData.specialty}
                  onChange={(e) => handleInputChange('specialty', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="">Selecciona una especialidad</option>
                  {specialties.map((spec, index) => (
                    <option key={index} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="experience">Años de experiencia *</Label>
                <Input
                  id="experience"
                  placeholder="Ej: 5 años"
                  value={profileData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="description">Describe tu experiencia</Label>
                <Textarea
                  id="description"
                  placeholder="Cuéntanos sobre tu experiencia, trabajos realizados, proyectos destacados... No necesitas certificados, tu experiencia práctica es lo que cuenta."
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Tarifas</CardTitle>
              <CardDescription>
                Establece tu tarifa por hora (precio recomendado)
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="hourlyRate">Tarifa por hora (USD) *</Label>
                <Input
                  id="hourlyRate"
                  placeholder="Ej: 25"
                  value={profileData.hourlyRate}
                  onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
                  className="mt-2"
                />
                <p className="text-sm text-gray-600 mt-1">
                  Esta es una tarifa base. Podrás negociar el precio final con cada cliente.
                </p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Ubicación</CardTitle>
              <CardDescription>
                Permítenos acceder a tu ubicación para conectarte con clientes cercanos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span>Tu ubicación se usará para mostrar la distancia a los clientes</span>
              </div>
              <Button variant="outline" className="w-full">
                <MapPin className="w-4 h-4 mr-2" />
                Permitir Acceso a Ubicación
              </Button>
            </CardContent>
          </Card>

          <Button 
            onClick={handleSubmit}
            className="w-full bg-orange-600 hover:bg-orange-700 text-lg py-6"
            disabled={!profileData.name || !profileData.specialty || !profileData.experience || !profileData.hourlyRate}
          >
            Crear Perfil de Especialista
          </Button>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
