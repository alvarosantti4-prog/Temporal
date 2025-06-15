import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Search, DollarSign, AlertTriangle, Mail, Bell, Info, Locate } from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import MapComponent from './MapComponent';

interface ClientRequestProps {
  onBack: () => void;
  userConfig: any;
}

const ClientRequest = ({ onBack, userConfig }: ClientRequestProps) => {
  const [requestData, setRequestData] = useState({
    serviceType: '',
    description: '',
    urgency: '',
    budget: '',
    location: '',
    contactInfo: userConfig?.phone || '',
    email: userConfig?.email || '',
    paymentMethod: 'cash',
    notifyUrgent: false,
    mapLocation: null as { address: string; latitude: number; longitude: number } | null
  });

  const { latitude, longitude, error, loading, getCurrentLocation, hasLocation } = useGeolocation();

  const serviceTypes = [
    // Trabajos Manuales y Técnicos
    "Plomería", "Electricidad", "Carpintería", "Soldadura", "Mecánica Automotriz",
    "Refrigeración", "Aire Acondicionado", "Pintura", "Drywall", "Albañilería", 
    "Techado", "Jardinería", "Paisajismo", "Poda de Árboles", "Limpieza", 
    "Organización de Espacios", "Mudanzas", "Montaje de Muebles",
    
    // Servicios Profesionales
    "Medicina General", "Especialista Médico", "Enfermería", "Ingeniería Civil",
    "Ingeniería de Sistemas", "Ingeniería Industrial", "Abogacía", "Consultoría Legal",
    "Contabilidad", "Declaración de Impuestos", "Arquitectura",
    
    // Tecnología y Diseño
    "Desarrollo Web", "Desarrollo Móvil", "Diseño Gráfico", "Marketing Digital",
    "Reparación de Computadoras", "Fotografía", "Videografía", "SEO",
    
    // Educación y Cuidado
    "Tutorías", "Clases Particulares", "Enseñanza de Idiomas", "Niñera",
    "Cuidado de Adultos Mayores", "Paseador de Perros", "Entrenador Personal",
    
    // Servicios Personales
    "Chef Privado", "Catering", "Peluquería", "Masajes", "Organización de Eventos",
    "Conductor Privado", "Delivery",
    
    // Servicios Empresariales
    "Recursos Humanos", "Consultoría Empresarial", "Traducción", "Auditoría",
    
    // Servicios de Emergencia
    "Emergencias Médicas", "Cerrajería 24/7", "Electricista de Emergencia",
    "Veterinario de Urgencia",
    
    "Otro"
  ];

  const urgencyLevels = [
    "Urgente (necesito ayuda ahora)", 
    "Hoy mismo", 
    "Esta semana", 
    "Flexible (cuando sea conveniente)"
  ];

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

  const handleInputChange = (field: string, value: string | boolean | any) => {
    setRequestData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleLocationSelect = (location: { address: string; latitude: number; longitude: number }) => {
    setRequestData(prev => ({
      ...prev,
      mapLocation: location,
      location: location.address
    }));
  };

  const triggerNotification = () => {
    if (requestData.urgency === "Urgente (necesito ayuda ahora)") {
      console.log('🔔🔔 NOTIFICACIÓN URGENTE ENVIADA A ESPECIALISTAS');
      if ('Notification' in window) {
        new Notification('¡Trabajo Urgente Disponible!', {
          body: `${requestData.serviceType} - Atención inmediata requerida`,
          icon: '/favicon.ico'
        });
        setTimeout(() => {
          new Notification('¡Trabajo Urgente Disponible!', {
            body: 'Segunda notificación - Respuesta inmediata necesaria',
            icon: '/favicon.ico'
          });
        }, 1000);
      }
    } else {
      console.log('🔔 Notificación enviada a especialistas');
      if ('Notification' in window) {
        new Notification('Nuevo Trabajo Disponible', {
          body: `${requestData.serviceType} - ${requestData.urgency}`,
          icon: '/favicon.ico'
        });
      }
    }
  };

  const handleSubmit = () => {
    // Validar que tenemos ubicación (GPS o mapa)
    const hasValidLocation = hasLocation || requestData.mapLocation || requestData.location;
    
    if (!hasValidLocation) {
      alert('Por favor, proporciona una ubicación: usa el GPS, busca en el mapa o escribe una dirección.');
      return;
    }

    const finalLocation = requestData.mapLocation || {
      address: requestData.location,
      latitude: latitude,
      longitude: longitude
    };

    console.log('Solicitud de cliente creada:', {
      ...requestData,
      finalLocation
    });
    
    triggerNotification();
    
    // Simular que encontramos profesionales
    setTimeout(() => {
      alert(`¡Encontramos ${Math.floor(Math.random() * 5) + 1} profesionales disponibles para ${requestData.serviceType}! Te redirigiremos a los resultados.`);
    }, 1500);
    
    if ('Notification' in window && Notification.permission === 'default') {
      Notification.requestPermission();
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
            <h1 className="text-3xl font-bold text-gray-900">Solicitar Servicio</h1>
            <p className="text-gray-600">Describe qué necesitas y te conectaremos con el mejor profesional</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Tipo de Servicio */}
          <Card>
            <CardHeader>
              <CardTitle>¿Qué necesitas?</CardTitle>
              <CardDescription>
                Desde reparaciones hasta servicios profesionales y emergencias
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
                  <option value="">Selecciona el servicio que necesitas</option>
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
              <CardTitle>Explica tu situación</CardTitle>
              <CardDescription>
                Mientras más detalles proporciones, mejor podremos ayudarte
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="description">Descripción detallada *</Label>
                <Textarea
                  id="description"
                  placeholder="Ej: Se tapó la cañería del baño principal, el agua no drena y hay un olor desagradable. El problema comenzó hace 2 días... O: Necesito un doctor para revisar una herida en el brazo, no es grave pero quiero estar seguro..."
                  value={requestData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>
            </CardContent>
          </Card>

          {/* Ubicación Mejorada con Mapa */}
          <Card>
            <CardHeader>
              <CardTitle>¿Dónde necesitas el servicio?</CardTitle>
              <CardDescription>
                Usa el GPS, busca en el mapa o escribe una dirección
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* GPS */}
              <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">Mi ubicación actual (GPS)</p>
                      <p className="text-sm text-gray-600">
                        {hasLocation 
                          ? "Ubicación GPS detectada" 
                          : "Permite ubicación para usar GPS"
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
                    {loading ? "Ubicando..." : hasLocation ? "Actualizar GPS" : "Usar GPS"}
                  </Button>
                </div>
                {error && (
                  <div className="text-sm">
                    <p className="text-red-600 flex items-center gap-2">
                      <span>⚠️</span> {error}
                    </p>
                  </div>
                )}
                {hasLocation && (
                  <div className="text-sm">
                    <p className="text-green-600 flex items-center gap-2">
                      <span>✅</span> Ubicación GPS obtenida
                    </p>
                  </div>
                )}
              </div>

              {/* Mapa */}
              <div>
                <Label>O busca tu ubicación en el mapa</Label>
                <div className="mt-2">
                  <MapComponent onLocationSelect={handleLocationSelect} />
                  {requestData.mapLocation && (
                    <div className="mt-2 text-sm">
                      <p className="text-green-600 flex items-center gap-2">
                        <span>✅</span> Ubicación seleccionada en el mapa
                      </p>
                      <p className="text-xs text-gray-600">
                        {requestData.mapLocation.address}
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {/* Dirección manual */}
              <div>
                <Label htmlFor="location">O escribe una dirección manualmente</Label>
                <Input
                  id="location"
                  placeholder="Ej: Calle 123, Sector Centro, cerca del parque principal"
                  value={requestData.location}
                  onChange={(e) => handleInputChange('location', e.target.value)}
                  className="mt-2"
                />
              </div>
            </CardContent>
          </Card>

          {/* Urgencia y Presupuesto */}
          <Card>
            <CardHeader>
              <CardTitle>Detalles del Trabajo</CardTitle>
              <CardDescription>
                Estos campos son opcionales, pero ayudan a encontrar el mejor profesional
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="urgency">¿Qué tan urgente es?</Label>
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
                {requestData.urgency === "Urgente (necesito ayuda ahora)" && (
                  <div className="mt-2 p-3 bg-red-50 rounded-md border border-red-200">
                    <div className="flex items-center gap-2 text-red-700">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-sm font-medium">Los especialistas recibirán doble notificación para atención inmediata</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="budget">Presupuesto estimado ({getCurrencySymbol()} {userConfig?.currency})</Label>
                <Input
                  id="budget"
                  placeholder={`Ej: ${getCurrencySymbol()}50-100, o 'Negociable'`}
                  value={requestData.budget}
                  onChange={(e) => handleInputChange('budget', e.target.value)}
                  className="mt-2"
                />
                <p className="text-sm text-gray-600 mt-1">
                  Opcional. Esto ayuda a los profesionales a hacer mejores ofertas.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Información de Contacto */}
          <Card>
            <CardHeader>
              <CardTitle>Información de Contacto</CardTitle>
              <CardDescription>
                Para que los profesionales puedan contactarte directamente
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="email">Correo electrónico</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="tu@email.com"
                  value={requestData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="contactInfo">Tu número de WhatsApp</Label>
                <Input
                  id="contactInfo"
                  placeholder="Para coordinación directa"
                  value={requestData.contactInfo}
                  onChange={(e) => handleInputChange('contactInfo', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>
                  {hasLocation || requestData.mapLocation || requestData.location
                    ? "Buscaremos profesionales cerca de tu ubicación"
                    : "Proporciona una ubicación para encontrar profesionales cercanos"
                  }
                </span>
              </div>
            </CardContent>
          </Card>

          {/* Método de Pago */}
          <Card>
            <CardHeader>
              <CardTitle>Método de Pago</CardTitle>
              <CardDescription>
                ¿Cómo prefieres pagar al trabajador? • Tú nunca pagas comisión extra
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2 text-blue-800">
                  <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium">Como cliente, solo pagas el costo del servicio</p>
                    <p>Los trabajadores manejan internamente su comisión con Temporal después del trabajo completado</p>
                  </div>
                </div>
              </div>
              
              <div>
                <Label htmlFor="paymentMethod">Método de pago al trabajador</Label>
                <select
                  id="paymentMethod"
                  value={requestData.paymentMethod}
                  onChange={(e) => handleInputChange('paymentMethod', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="cash">Efectivo (pago directo al trabajador)</option>
                  <option value="transfer">Transferencia bancaria al trabajador</option>
                  <option value="card">Tarjeta de crédito/débito (a través de la app)</option>
                  <option value="yape">Yape (monedero virtual)</option>
                  <option value="plin">Plin (monedero virtual)</option>
                  <option value="tunki">Tunki (monedero virtual)</option>
                  <option value="lukita">Lukita (monedero virtual)</option>
                  <option value="paypal">PayPal</option>
                  <option value="temporal-escrow">Pago seguro con garantía Temporal</option>
                </select>
                {requestData.paymentMethod === 'temporal-escrow' && (
                  <div className="mt-2 p-3 bg-green-50 rounded-md">
                    <div className="flex items-center gap-2 text-green-700">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Pago seguro: El dinero se retiene hasta completar el trabajo. Garantía de satisfacción 100%.</span>
                    </div>
                  </div>
                )}
                {['yape', 'plin', 'tunki', 'lukita'].includes(requestData.paymentMethod) && (
                  <div className="mt-2 p-3 bg-purple-50 rounded-md">
                    <div className="flex items-center gap-2 text-purple-700">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">Pago por monedero virtual: Rápido y seguro. El trabajador recibirá un código QR para el cobro.</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Submit Button */}
          <Button 
            onClick={handleSubmit}
            className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6"
            disabled={!requestData.serviceType || !requestData.description}
          >
            <Search className="w-4 h-4 mr-2" />
            Buscar Profesionales Disponibles
            {requestData.urgency === "Urgente (necesito ayuda ahora)" && (
              <Bell className="w-4 h-4 ml-2 animate-pulse" />
            )}
          </Button>

          <p className="text-center text-sm text-gray-600">
            * Solo el tipo de servicio y la descripción son obligatorios. Para una mejor búsqueda, proporciona también tu ubicación.
          </p>
        </div>
      </div>
    </div>
  );
};

export default ClientRequest;
