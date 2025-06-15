import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Search, Star, Users } from "lucide-react";

interface WelcomeSectionProps {
  onNavigate: (view: 'home' | 'search' | 'worker' | 'client') => void;
  userConfig: any;
}

const WelcomeSection = ({ onNavigate, userConfig }: WelcomeSectionProps) => {
  const getCurrencySymbol = () => {
    const symbols: any = {
      'PEN': 'S/',
      'USD': '$',
      'EUR': '€',
      'COP': '$',
      'MXN': '$',
      'ARS': '$'
    };
    return symbols[userConfig?.currency] || '$';
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-6xl font-temporal text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text mb-4 drop-shadow-sm">
          TEMPORAL
        </h1>
        <p className="text-xl text-gray-600 mb-8 font-medium">
          Conectamos trabajadores especializados con clientes que necesitan servicios temporales
        </p>
        <div className="flex items-center justify-center gap-2 text-blue-600">
          <MapPin className="w-5 h-5" />
          <span className="text-sm font-medium">
            Encuentra profesionales cerca de ti • Moneda: {getCurrencySymbol()} {userConfig?.currency}
          </span>
        </div>
      </div>

      {/* Main Action Cards */}
      <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto mb-12">
        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-blue-200 hover:border-blue-300" onClick={() => onNavigate('client')}>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-8 h-8 text-blue-600" />
            </div>
            <CardTitle className="text-2xl text-blue-900">Necesito un Servicio</CardTitle>
            <CardDescription className="text-lg">
              ¿Tienes un problema? Encuentra el especialista perfecto cerca de ti
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6">
              Buscar Especialista
            </Button>
          </CardContent>
        </Card>

        <Card className="hover:shadow-lg transition-shadow cursor-pointer border-green-200 hover:border-green-300" onClick={() => onNavigate('worker')}>
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Users className="w-8 h-8 text-green-600" />
            </div>
            <CardTitle className="text-2xl text-green-900">Soy Especialista</CardTitle>
            <CardDescription className="text-lg">
              Ofrece tus servicios profesionales y encuentra trabajos cerca de ti
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-lg py-6">
              Crear Perfil de Trabajador
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Features Section */}
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-8 text-gray-900">
          ¿Cómo funciona Temporal?
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <MapPin className="w-6 h-6 text-blue-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-blue-900">Ubicación Inteligente</h3>
            <p className="text-gray-600">
              Encuentra profesionales cerca de tu ubicación usando tecnología GPS
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-coral rounded-full flex items-center justify-center mx-auto mb-4">
              <Star className="w-6 h-6 text-white" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-gray-900">Sistema de Calificaciones</h3>
            <p className="text-gray-600">
              Los mejores trabajadores aparecen primero gracias a las reseñas de clientes
            </p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-6 h-6 text-green-600" />
            </div>
            <h3 className="text-xl font-semibold mb-2 text-green-900">Búsqueda Especializada</h3>
            <p className="text-gray-600">
              Encuentra exactamente el tipo de profesional que necesitas
            </p>
          </div>
        </div>
      </div>

      {/* Categories Preview */}
      <div className="mt-16 max-w-4xl mx-auto">
        <h3 className="text-2xl font-bold text-center mb-8 text-gray-900">
          Especialidades Disponibles
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            "Plomería", "Electricidad", "Carpintería", "Drywall",
            "Pintura", "Jardinería", "Limpieza", "Soldadura"
          ].map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-lg p-4 text-center shadow-sm hover:shadow-md transition-shadow border border-gray-100 hover:border-blue-200"
            >
              <span className="text-sm font-medium text-gray-700">{category}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WelcomeSection;
