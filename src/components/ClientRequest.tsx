import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, MapPin, Search, DollarSign, AlertTriangle, Mail, Bell, Info, Locate } from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import MapComponent from './MapComponent';

interface UserConfig {
  phone?: string;
  email?: string;
  currency?: string;
}

interface ClientRequestProps {
  onBack: () => void;
  userConfig: UserConfig;
}

const ClientRequest = ({ onBack, userConfig }: ClientRequestProps) => {
  const { t } = useTranslation();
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
    // These should ideally be translated as well, but are hardcoded for now.
    "Plomería", "Electricidad", "Carpintería", "Soldadura", "Mecánica Automotriz",
    "Refrigeración", "Aire Acondicionado", "Pintura", "Drywall", "Albañilería", 
    "Techado", "Jardinería", "Paisajismo", "Poda de Árboles", "Limpieza", 
    "Organización de Espacios", "Mudanzas", "Montaje de Muebles",
    "Medicina General", "Especialista Médico", "Enfermería", "Ingeniería Civil",
    "Ingeniería de Sistemas", "Ingeniería Industrial", "Abogacía", "Consultoría Legal",
    "Contabilidad", "Declaración de Impuestos", "Arquitectura",
    "Desarrollo Web", "Desarrollo Móvil", "Diseño Gráfico", "Marketing Digital",
    "Reparación de Computadoras", "Fotografía", "Videografía", "SEO",
    "Tutorías", "Clases Particulares", "Enseñanza de Idiomas", "Niñera",
    "Cuidado de Adultos Mayores", "Paseador de Perros", "Entrenador Personal",
    "Chef Privado", "Catering", "Peluquería", "Masajes", "Organización de Eventos",
    "Conductor Privado", "Delivery",
    "Recursos Humanos", "Consultoría Empresarial", "Traducción", "Auditoría",
    "Emergencias Médicas", "Cerrajería 24/7", "Electricista de Emergencia",
    "Veterinario de Urgencia",
    "Otro"
  ];

  const urgencyLevels = [
    { value: "Urgente (necesito ayuda ahora)", key: "clientRequest.urgency_level_now" },
    { value: "Hoy mismo", key: "clientRequest.urgency_level_today" },
    { value: "Esta semana", key: "clientRequest.urgency_level_week" },
    { value: "Flexible (cuando sea conveniente)", key: "clientRequest.urgency_level_flexible" }
  ];

  const getCurrencySymbol = () => {
    const symbols: {[key: string]: string} = {
      'PEN': 'S/', 'USD': '$', 'EUR': '€', 'COP': '$', 'MXN': '$', 'ARS': '$'
    };
    return symbols[userConfig?.currency] || '$';
  };

  const handleInputChange = (field: string, value: string | boolean) => {
    setRequestData(prev => ({ ...prev, [field]: value }));
  };

  const handleLocationSelect = (location: { address: string; latitude: number; longitude: number }) => {
    setRequestData(prev => ({ ...prev, mapLocation: location, location: location.address }));
  };

  const triggerNotification = () => {
    if (requestData.urgency === "Urgente (necesito ayuda ahora)") {
      console.log('🔔🔔 NOTIFICACIÓN URGENTE ENVIADA A ESPECIALISTAS');
    } else {
      console.log('🔔 Notificación enviada a especialistas');
    }
  };

  const handleSubmit = () => {
    const hasValidLocation = hasLocation || requestData.mapLocation || requestData.location;
    if (!hasValidLocation) {
      alert(t('clientRequest.required_fields_note'));
      return;
    }
    console.log('Solicitud de cliente creada:', requestData);
    triggerNotification();
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{t('clientRequest.title')}</h1>
            <p className="text-gray-600">{t('clientRequest.subtitle')}</p>
          </div>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>{t('clientRequest.service_needed_title')}</CardTitle>
              <CardDescription>{t('clientRequest.service_needed_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="serviceType">{t('clientRequest.service_type_label')}</Label>
                <select id="serviceType" value={requestData.serviceType} onChange={(e) => handleInputChange('serviceType', e.target.value)} className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">{t('clientRequest.service_type_placeholder')}</option>
                  {serviceTypes.map((service, index) => (
                    <option key={index} value={service}>{service}</option>
                  ))}
                </select>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('clientRequest.explain_situation_title')}</CardTitle>
              <CardDescription>{t('clientRequest.explain_situation_desc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="description">{t('clientRequest.detailed_description_label')}</Label>
                <Textarea id="description" placeholder={t('clientRequest.detailed_description_placeholder')} value={requestData.description} onChange={(e) => handleInputChange('description', e.target.value)} className="mt-2 min-h-[120px]" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('clientRequest.location_title')}</CardTitle>
              <CardDescription>{t('clientRequest.location_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="p-4 border rounded-lg bg-blue-50 border-blue-200">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <MapPin className="w-5 h-5 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{t('clientRequest.gps_location_title')}</p>
                      <p className="text-sm text-gray-600">{hasLocation ? t('clientRequest.gps_detected') : t('clientRequest.allow_gps')}</p>
                    </div>
                  </div>
                  <Button variant="outline" onClick={getCurrentLocation} disabled={loading} className="flex items-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50">
                    <Locate className="w-4 h-4" />
                    {loading ? t('clientRequest.locating') : hasLocation ? t('clientRequest.update_gps') : t('clientRequest.use_gps')}
                  </Button>
                </div>
                {error && <p className="text-red-600 flex items-center gap-2"><span>⚠️</span> {error}</p>}
                {hasLocation && <p className="text-green-600 flex items-center gap-2"><span>✅</span> {t('clientRequest.gps_success')}</p>}
              </div>

              <div>
                <Label>{t('clientRequest.search_on_map_label')}</Label>
                <div className="mt-2">
                  <MapComponent onLocationSelect={handleLocationSelect} />
                  {requestData.mapLocation && (
                    <div className="mt-2 text-sm">
                      <p className="text-green-600 flex items-center gap-2"><span>✅</span> {t('clientRequest.map_location_selected')}</p>
                      <p className="text-xs text-gray-600">{requestData.mapLocation.address}</p>
                    </div>
                  )}
                </div>
              </div>

              <div>
                <Label htmlFor="location">{t('clientRequest.manual_address_label')}</Label>
                <Input id="location" placeholder={t('clientRequest.manual_address_placeholder')} value={requestData.location} onChange={(e) => handleInputChange('location', e.target.value)} className="mt-2" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('clientRequest.job_details_title')}</CardTitle>
              <CardDescription>{t('clientRequest.job_details_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="urgency">{t('clientRequest.urgency_label')}</Label>
                <select id="urgency" value={requestData.urgency} onChange={(e) => handleInputChange('urgency', e.target.value)} className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="">{t('clientRequest.urgency_placeholder')}</option>
                  {urgencyLevels.map((level, index) => (
                    <option key={index} value={level.value}>{t(level.key)}</option>
                  ))}
                </select>
                {requestData.urgency === "Urgente (necesito ayuda ahora)" && (
                  <div className="mt-2 p-3 bg-red-50 rounded-md border border-red-200">
                    <div className="flex items-center gap-2 text-red-700">
                      <AlertTriangle className="w-4 h-4" />
                      <span className="text-sm font-medium">{t('clientRequest.urgent_notification')}</span>
                    </div>
                  </div>
                )}
              </div>

              <div>
                <Label htmlFor="budget">{t('clientRequest.budget_label')} ({getCurrencySymbol()} {userConfig?.currency})</Label>
                <Input id="budget" placeholder={t('clientRequest.budget_placeholder', { symbol: getCurrencySymbol() })} value={requestData.budget} onChange={(e) => handleInputChange('budget', e.target.value)} className="mt-2" />
                <p className="text-sm text-gray-600 mt-1">{t('clientRequest.budget_note')}</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('clientRequest.contact_info_title')}</CardTitle>
              <CardDescription>{t('clientRequest.contact_info_desc')}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="email">{t('clientRequest.email_label')}</Label>
                <Input id="email" type="email" placeholder="tu@email.com" value={requestData.email} onChange={(e) => handleInputChange('email', e.target.value)} className="mt-2" />
              </div>

              <div>
                <Label htmlFor="contactInfo">{t('clientRequest.whatsapp_label')}</Label>
                <Input id="contactInfo" placeholder={t('clientRequest.whatsapp_placeholder')} value={requestData.contactInfo} onChange={(e) => handleInputChange('contactInfo', e.target.value)} className="mt-2" />
              </div>

              <div className="flex items-center gap-2 text-sm text-gray-600">
                <MapPin className="w-4 h-4" />
                <span>{hasLocation || requestData.mapLocation || requestData.location ? t('clientRequest.location_search_info_on') : t('clientRequest.location_search_info_off')}</span>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{t('clientRequest.payment_method_title')}</CardTitle>
              <CardDescription>{t('clientRequest.payment_method_desc')}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="mb-4 p-3 bg-blue-50 rounded-lg border border-blue-200">
                <div className="flex items-start gap-2 text-blue-800">
                  <Info className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-medium">{t('clientRequest.payment_info_title')}</p>
                    <p>{t('clientRequest.payment_info_desc')}</p>
                  </div>
                </div>
              </div>
              
              <div>
                <Label htmlFor="paymentMethod">{t('clientRequest.payment_method_label')}</Label>
                <select id="paymentMethod" value={requestData.paymentMethod} onChange={(e) => handleInputChange('paymentMethod', e.target.value)} className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500">
                  <option value="cash">{t('clientRequest.payment_method_cash')}</option>
                  <option value="transfer">{t('clientRequest.payment_method_transfer')}</option>
                  <option value="card">{t('clientRequest.payment_method_card')}</option>
                  <option value="yape">{t('clientRequest.payment_method_yape')}</option>
                  <option value="plin">{t('clientRequest.payment_method_plin')}</option>
                  <option value="tunki">{t('clientRequest.payment_method_tunki')}</option>
                  <option value="lukita">{t('clientRequest.payment_method_lukita')}</option>
                  <option value="paypal">{t('clientRequest.payment_method_paypal')}</option>
                  <option value="temporal-escrow">{t('clientRequest.payment_method_escrow')}</option>
                </select>
                {requestData.paymentMethod === 'temporal-escrow' && (
                  <div className="mt-2 p-3 bg-green-50 rounded-md">
                    <div className="flex items-center gap-2 text-green-700">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">{t('clientRequest.escrow_info')}</span>
                    </div>
                  </div>
                )}
                {['yape', 'plin', 'tunki', 'lukita'].includes(requestData.paymentMethod) && (
                  <div className="mt-2 p-3 bg-purple-50 rounded-md">
                    <div className="flex items-center gap-2 text-purple-700">
                      <DollarSign className="w-4 h-4" />
                      <span className="text-sm">{t('clientRequest.wallet_info')}</span>
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>

          <Button onClick={handleSubmit} className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6" disabled={!requestData.serviceType || !requestData.description}>
            <Search className="w-4 h-4 mr-2" />
            {t('clientRequest.submit_button')}
            {requestData.urgency === "Urgente (necesito ayuda ahora)" && <Bell className="w-4 h-4 ml-2 animate-pulse" />}
          </Button>

          <p className="text-center text-sm text-gray-600">{t('clientRequest.required_fields_note')}</p>
        </div>
      </div>
    </div>
  );
};

export default ClientRequest;
