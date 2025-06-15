import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft, User, MapPin, Star, Shield, Crown, Briefcase, Camera, Phone, Mail, DollarSign, Clock, Award, CheckCircle, AlertCircle, Locate, Search, Plus, X } from "lucide-react";
import ProfilePhotoUpload from './ProfilePhotoUpload';
import WorkPortfolio from './WorkPortfolio';
import PremiumServices from './PremiumServices';
import { useGeolocation } from "@/hooks/useGeolocation";

interface WorkerProfileProps {
  onBack: () => void;
  onSwitchToClient: () => void;
  onViewJobs: () => void;
  userConfig: any;
}

const WorkerProfile = ({ onBack, onSwitchToClient, onViewJobs, userConfig }: WorkerProfileProps) => {
  const [profileData, setProfileData] = useState({
    name: '',
    specialty: '',
    experience: '',
    description: '',
    hourlyRate: '',
    phone: userConfig?.phone || '',
    skills: [] as string[],
    availability: 'flexible',
    profilePhoto: null as string | null,
    workSamples: [] as any[]
  });

  const [newSkill, setNewSkill] = useState('');
  const { latitude, longitude, error, loading, getCurrentLocation, hasLocation } = useGeolocation();

  const specialties = [
    // Trabajos Manuales y Técnicos
    "Plomería", "Electricidad", "Carpintería", "Soldadura", "Mecánica Automotriz",
    "Refrigeración", "Aire Acondicionado", "Pintura", "Drywall", "Albañilería", 
    "Techado", "Jardinería", "Paisajismo", "Poda de Árboles", "Limpieza", 
    "Organización de Espacios", "Mudanzas", "Montaje de Muebles",
    
    // Servicios Profesionales
    "Medicina General", "Especialista Médico", "Enfermería", "Ingeniería Civil",
    "Ingeniería de Sistemas", "Ingeniería Industrial", "Ingeniería Mecánica",
    "Abogacía", "Consultoría Legal", "Contabilidad", "Declaración de Impuestos",
    "Arquitectura", "Diseño de Planos",
    
    // Tecnología y Diseño
    "Desarrollo Web", "Desarrollo Móvil", "Programación", "Diseño Gráfico",
    "UX/UI Design", "Marketing Digital", "Reparación de Computadoras",
    "Instalación de Software", "Fotografía", "Videografía", "Edición de Video",
    "SEO", "Redes Sociales",
    
    // Educación y Cuidado
    "Tutorías", "Clases Particulares", "Enseñanza de Idiomas", "Niñera",
    "Cuidado de Adultos Mayores", "Paseador de Perros", "Cuidado de Mascotas",
    "Entrenador Personal", "Instructor de Yoga", "Cuidado de Plantas",
    
    // Servicios Personales
    "Chef Privado", "Catering", "Repostería", "Peluquería", "Barbería",
    "Manicure", "Masajes Terapéuticos", "Fisioterapia", "Organización de Eventos",
    "Decoración", "Conductor Privado", "Delivery",
    
    // Servicios Empresariales
    "Recursos Humanos", "Reclutamiento", "Consultoría Empresarial", "Coaching",
    "Traducción", "Interpretación", "Auditoría", "Análisis Financiero",
    "Capacitación Corporativa",
    
    // Servicios de Emergencia
    "Emergencias Médicas", "Cerrajería 24/7", "Electricista de Emergencia",
    "Veterinario de Urgencia", "Técnico de Sistemas",
    
    "Otro"
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addSkill = () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()]
      }));
      setNewSkill('');
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSubmit = () => {
    const completeProfile = {
      ...profileData,
      location: hasLocation ? { latitude, longitude } : null
    };
    console.log('Perfil de trabajador creado:', completeProfile);
    // Aquí se implementaría el guardado del perfil
  };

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

  const getLanguageText = () => {
    if (userConfig?.language === 'en') {
      return {
        title: "Create Professional Profile",
        subtitle: "Share your experience - every detail counts",
        searchWork: "Search Work",
        switchToClient: "Switch to Client",
        basicInfo: "Basic Information",
        basicDesc: "Just the essentials to get started - you can complete more details later",
        fullName: "Full name",
        phone: "Phone",
        mainSpecialty: "Your main specialty",
        specialtyPlaceholder: "What are you an expert in?",
        hourlyRate: `Hourly rate (${userConfig?.currency || 'USD'})`,
        rateNote: "This is your base rate. You can always negotiate with each client.",
        experience: "Your Experience",
        experienceDesc: "Complete only what you consider important. Your work will speak for you.",
        yearsExp: "Years of experience",
        aboutYou: "Tell us about yourself",
        additionalSkills: "Additional skills",
        availability: "Availability",
        whenWork: "When can you work?",
        location: "Location",
        locationDesc: "We'll connect you with nearby clients",
        createProfile: "Create My Professional Profile",
        requiredFields: "* Required fields. You can complete more information after creating your profile."
      };
    } else {
      return {
        title: "Crear Perfil Profesional",
        subtitle: "Comparte tu experiencia - cada detalle cuenta",
        searchWork: "Buscar Trabajos",
        switchToClient: "Cambiar a Cliente",
        basicInfo: "Información Básica",
        basicDesc: "Solo lo esencial para empezar - puedes completar más detalles después",
        fullName: "Nombre completo",
        phone: "Teléfono",
        mainSpecialty: "Tu especialidad principal",
        specialtyPlaceholder: "¿En qué eres experto?",
        hourlyRate: `Tarifa por hora (${getCurrencySymbol()})`,
        rateNote: "Esta es tu tarifa base. Siempre puedes negociar con cada cliente.",
        experience: "Tu Experiencia",
        experienceDesc: "Completa solo lo que consideres importante. Tu trabajo hablará por ti.",
        yearsExp: "Años de experiencia",
        aboutYou: "Cuéntanos sobre ti",
        additionalSkills: "Habilidades adicionales",
        availability: "Disponibilidad",
        whenWork: "¿Cuándo puedes trabajar?",
        location: "Ubicación",
        locationDesc: "Te conectaremos con clientes cercanos",
        createProfile: "Crear Mi Perfil Profesional",
        requiredFields: "* Campos obligatorios. Puedes completar más información después de crear tu perfil."
      };
    }
  };

  const text = getLanguageText();

  const translations = {
    title: "Perfil de Especialista",
    subtitle: "Crea tu perfil profesional y comienza a recibir trabajos",
    searchWork: "Buscar Trabajos",
    switchToClient: "Cambiar a Cliente",
    basicInfo: "Información Básica",
    basicDesc: "Datos principales de tu perfil profesional",
    fullName: "Nombre completo",
    phone: "Teléfono",
    mainSpecialty: "Especialidad principal",
    specialtyPlaceholder: "Ej: Plomero, Electricista, Carpintero...",
    hourlyRate: "Tarifa por hora",
    shortDescription: "Descripción breve",
    shortDescPlaceholder: "Describe tu experiencia en pocas palabras...",
    location: "Mi ubicación",
    locationDesc: "Permite que los clientes te encuentren más fácil",
    currentLocation: "Mi ubicación actual",
    locationDetected: "Ubicación detectada - los clientes podrán encontrarte",
    locationPermission: "Permite ubicación para que los clientes te encuentren",
    useLocation: "Usar mi ubicación",
    updating: "Actualizando...",
    update: "Actualizar",
    locationError: "⚠️",
    locationSuccess: "✅ Ubicación obtenida correctamente",
    coordinates: "Coordenadas:",
    verification: "Verificación de Identidad",
    verificationDesc: "Aumenta tu credibilidad y accede a trabajos premium",
    verifyIdentity: "Verificar Identidad",
    verified: "✅ Verificado",
    pending: "⏳ En proceso",
    notVerified: "❌ No verificado",
    verificationBenefits: "Beneficios de la verificación:",
    accessPremium: "• Acceso a trabajos premium",
    higherTrust: "• Mayor confianza de los clientes",
    prioritySupport: "• Soporte prioritario",
    premiumFeatures: "Funciones Premium",
    saveProfile: "Guardar Perfil",
    requiredFields: "Completa todos los campos requeridos"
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
              <h1 className="text-3xl font-bold text-green-800">{text.title}</h1>
              <p className="text-gray-600">{text.subtitle}</p>
            </div>
          </div>
          <div className="flex gap-2">
            {onViewJobs && (
              <Button 
                onClick={onViewJobs}
                className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
              >
                <Search className="w-4 h-4" />
                {text.searchWork}
              </Button>
            )}
            <Button 
              variant="outline" 
              onClick={onSwitchToClient}
              className="flex items-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <User className="w-4 h-4" />
              {text.switchToClient}
            </Button>
          </div>
        </div>

        <div className="space-y-6">
          {/* Foto de Perfil */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle>Foto de Perfil</CardTitle>
              <CardDescription>
                Una foto profesional genera más confianza con los clientes
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProfilePhotoUpload
                currentPhoto={profileData.profilePhoto}
                onPhotoChange={(photo) => setProfileData(prev => ({ ...prev, profilePhoto: photo }))}
                userName={profileData.name}
                userType="worker"
              />
            </CardContent>
          </Card>

          {/* Información Básica */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-900">{text.basicInfo}</CardTitle>
              <CardDescription>
                {text.basicDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">{text.fullName} *</Label>
                <Input
                  id="name"
                  placeholder={text.fullName}
                  value={profileData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone">{text.phone} *</Label>
                <Input
                  id="phone"
                  placeholder={userConfig?.phone || text.phone}
                  value={profileData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="specialty">{text.mainSpecialty} *</Label>
                <select
                  id="specialty"
                  value={profileData.specialty}
                  onChange={(e) => handleInputChange('specialty', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">{text.specialtyPlaceholder}</option>
                  {specialties.map((spec, index) => (
                    <option key={index} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

              <div>
                <Label htmlFor="hourlyRate">{text.hourlyRate} *</Label>
                <Input
                  id="hourlyRate"
                  placeholder="25"
                  value={profileData.hourlyRate}
                  onChange={(e) => handleInputChange('hourlyRate', e.target.value)}
                  className="mt-2"
                />
                <p className="text-sm text-gray-600 mt-1">
                  {text.rateNote}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Estrategia de Monetización */}
          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-amber-900 flex items-center gap-2">
                <Star className="w-5 h-5" />
                {userConfig?.language === 'en' ? 'Launch Special: First 1000 Jobs FREE!' : '¡Especial de Lanzamiento: Primeros 1000 Trabajos GRATIS!'}
              </CardTitle>
              <CardDescription className="text-amber-800">
                {userConfig?.language === 'en' 
                  ? 'After the promotion: Only 5% commission per completed job. Clients never pay extra - they only pay you directly for your service.'
                  : 'Después de la promoción: Solo 5% de comisión por trabajo completado. Los clientes nunca pagan extra - solo te pagan directamente por tu servicio.'
                }
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Portfolio de Trabajos */}
          <WorkPortfolio
            samples={profileData.workSamples}
            onSamplesChange={(samples) => setProfileData(prev => ({ ...prev, workSamples: samples }))}
          />

          {/* Servicios Premium */}
          <PremiumServices userConfig={userConfig} />

          {/* Experiencia (Opcional) */}
          <Card>
            <CardHeader>
              <CardTitle>{text.experience} <span className="text-sm text-gray-500">(Opcional)</span></CardTitle>
              <CardDescription>
                Completa solo lo que consideres importante. Tu trabajo hablará por ti.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="experience">{text.yearsExp}</Label>
                <Input
                  id="experience"
                  placeholder="Ej: 5 años, o 'Principiante pero motivado'"
                  value={profileData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="description">{text.aboutYou}</Label>
                <Textarea
                  id="description"
                  placeholder="Ej: Soy plomero con 3 años de experiencia. He trabajado en casas y oficinas. Me gusta resolver problemas y siempre llego puntual..."
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-2 min-h-[100px]"
                />
              </div>

              <div>
                <Label>{text.additionalSkills}</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ej: Soldadura, Atención al cliente, Inglés..."
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addSkill()}
                    />
                    <Button type="button" onClick={addSkill} size="icon" className="bg-green-600 hover:bg-green-700">
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                  {profileData.skills.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {profileData.skills.map((skill, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 bg-green-100 text-green-800 text-sm px-2 py-1 rounded"
                        >
                          {skill}
                          <button onClick={() => removeSkill(skill)}>
                            <X className="w-3 h-3" />
                          </button>
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Disponibilidad */}
          <Card>
            <CardHeader>
              <CardTitle>Disponibilidad</CardTitle>
            </CardHeader>
            <CardContent>
              <div>
                <Label htmlFor="availability">{text.whenWork}?</Label>
                <select
                  id="availability"
                  value={profileData.availability}
                  onChange={(e) => handleInputChange('availability', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="flexible">Horario flexible</option>
                  <option value="morning">Solo mañanas</option>
                  <option value="afternoon">Solo tardes</option>
                  <option value="evening">Solo noches</option>
                  <option value="weekends">Solo fines de semana</option>
                  <option value="emergency">Disponible para emergencias 24/7</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Ubicación Mejorada */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                Ubicación de Trabajo
              </CardTitle>
              <CardDescription>
                Te conectaremos con clientes cerca de tu ubicación actual. Ideal si estás de viaje o trabajas en diferentes zonas.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium text-gray-900">
                      {hasLocation ? "Ubicación detectada" : "Ubicación no detectada"}
                    </p>
                    <p className="text-sm text-gray-600">
                      {hasLocation 
                        ? "Los clientes verán que estás disponible en esta zona"
                        : "Permite acceso para que los clientes cercanos te encuentren"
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
                  {loading ? "Ubicando..." : hasLocation ? "Actualizar" : "Obtener Ubicación"}
                </Button>
              </div>
              
              {error && (
                <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
                  <p className="text-sm text-red-600 flex items-center gap-2">
                    <span>⚠️</span> {error}
                  </p>
                  <p className="text-xs text-red-500 mt-1">
                    Puedes continuar sin ubicación, pero será más difícil que los clientes te encuentren.
                  </p>
                </div>
              )}

              {hasLocation && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-600 flex items-center gap-2">
                    <span>✅</span> Ubicación registrada correctamente
                  </p>
                  <p className="text-xs text-green-600 mt-1">
                    Coordenadas: {latitude?.toFixed(6)}, {longitude?.toFixed(6)}
                  </p>
                </div>
              )}

              <div className="text-xs text-gray-500 bg-gray-50 p-3 rounded-lg">
                💡 <strong>Privacidad:</strong> Tu ubicación exacta nunca se comparte. Los clientes solo ven la distancia aproximada y tu disponibilidad en la zona.
              </div>
            </CardContent>
          </Card>

          <Button 
            onClick={handleSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
            disabled={!profileData.name || !profileData.specialty || !profileData.hourlyRate || !profileData.phone}
          >
            {text.createProfile}
          </Button>

          <p className="text-center text-sm text-gray-600">
            {text.requiredFields}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
