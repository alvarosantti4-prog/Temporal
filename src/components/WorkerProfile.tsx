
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
    specialties: [] as string[], // Cambiado de specialty a specialties (array)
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
  const [newSpecialty, setNewSpecialty] = useState(''); // Para crear nuevas especialidades
  const [showCustomSpecialty, setShowCustomSpecialty] = useState(false);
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
    
    // Servicios de Emergencia y Seguridad
    "Emergencias Médicas", "Cerrajería 24/7", "Electricista de Emergencia",
    "Veterinario de Urgencia", "Técnico de Sistemas", "Seguridad Personal",
    "Vigilancia", "Seguridad de Eventos", "Guardaespaldas",
    
    // Servicios Especializados
    "Reparación de Electrodomésticos", "Instalación de Sistemas de Seguridad",
    "Mantenimiento de Piscinas", "Control de Plagas", "Limpieza de Alfombras",
    "Instalación de Pisos", "Reparación de Techos", "Pintura Artística"
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const addSpecialty = (specialty: string) => {
    if (specialty && !profileData.specialties.includes(specialty)) {
      setProfileData(prev => ({
        ...prev,
        specialties: [...prev.specialties, specialty]
      }));
    }
  };

  const removeSpecialty = (specialtyToRemove: string) => {
    setProfileData(prev => ({
      ...prev,
      specialties: prev.specialties.filter(spec => spec !== specialtyToRemove)
    }));
  };

  const addCustomSpecialty = () => {
    if (newSpecialty.trim() && !profileData.specialties.includes(newSpecialty.trim())) {
      addSpecialty(newSpecialty.trim());
      setNewSpecialty('');
      setShowCustomSpecialty(false);
    }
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
        specialties: "Your specialties",
        specialtiesDesc: "Select all services you can provide",
        selectSpecialties: "Select your specialties",
        customSpecialty: "Create custom specialty",
        addCustom: "Add custom specialty",
        customPlaceholder: "E.g., Home Security, Pet Training...",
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
        requiredFields: "* Required fields. You can complete more information after creating your profile.",
        noSpecialtiesSelected: "You haven't selected any specialties yet"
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
        specialties: "Tus especialidades",
        specialtiesDesc: "Selecciona todos los servicios que puedes ofrecer",
        selectSpecialties: "Selecciona tus especialidades",
        customSpecialty: "Crear especialidad personalizada",
        addCustom: "Agregar especialidad personalizada",
        customPlaceholder: "Ej: Seguridad del Hogar, Entrenamiento de Mascotas...",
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
        requiredFields: "* Campos obligatorios. Puedes completar más información después de crear tu perfil.",
        noSpecialtiesSelected: "Aún no has seleccionado ninguna especialidad"
      };
    }
  };

  const text = getLanguageText();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        {/* Header simplified without role switch */}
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
          {onViewJobs && (
            <Button 
              onClick={onViewJobs}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Search className="w-4 h-4" />
              {text.searchWork}
            </Button>
          )}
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

          {/* Especialidades Múltiples */}
          <Card className="border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                {text.specialties} *
              </CardTitle>
              <CardDescription>
                {text.specialtiesDesc}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Especialidades Seleccionadas */}
              {profileData.specialties.length > 0 && (
                <div className="space-y-2">
                  <Label>Especialidades seleccionadas:</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.specialties.map((specialty, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-purple-100 text-purple-800 hover:bg-purple-200 cursor-pointer"
                      >
                        {specialty}
                        <button
                          onClick={() => removeSpecialty(specialty)}
                          className="ml-2 hover:text-purple-600"
                        >
                          <X className="w-3 h-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Selector de Especialidades */}
              <div>
                <Label htmlFor="specialties">{text.selectSpecialties}</Label>
                <select
                  id="specialties"
                  onChange={(e) => {
                    if (e.target.value) {
                      addSpecialty(e.target.value);
                      e.target.value = '';
                    }
                  }}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">Selecciona una especialidad...</option>
                  {specialties.map((spec, index) => (
                    <option key={index} value={spec} disabled={profileData.specialties.includes(spec)}>
                      {spec} {profileData.specialties.includes(spec) ? '✓' : ''}
                    </option>
                  ))}
                </select>
              </div>

              {/* Crear Especialidad Personalizada */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-gray-700">
                    ¿No encuentras tu especialidad?
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCustomSpecialty(!showCustomSpecialty)}
                    className="text-purple-600 border-purple-300 hover:bg-purple-50"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {text.addCustom}
                  </Button>
                </div>

                {showCustomSpecialty && (
                  <div className="mt-3 flex gap-2">
                    <Input
                      placeholder={text.customPlaceholder}
                      value={newSpecialty}
                      onChange={(e) => setNewSpecialty(e.target.value)}
                      onKeyPress={(e) => e.key === 'Enter' && addCustomSpecialty()}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      onClick={addCustomSpecialty}
                      className="bg-purple-600 hover:bg-purple-700"
                    >
                      <Plus className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {profileData.specialties.length === 0 && (
                <div className="text-center py-8 text-gray-500 border-2 border-dashed border-gray-200 rounded-lg">
                  <Briefcase className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                  <p>{text.noSpecialtiesSelected}</p>
                  <p className="text-sm mt-1">Selecciona al menos una especialidad para continuar</p>
                </div>
              )}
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
                  placeholder="Ej: Soy especialista en electricidad doméstica, carpintería y soldadura. Tengo 5 años de experiencia trabajando en casas y oficinas. Me especializo en instalaciones eléctricas seguras, muebles a medida y reparaciones con soldadura. Siempre llego puntual y trabajo con calidad..."
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>

              <div>
                <Label>{text.additionalSkills}</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Ej: Manejo de herramientas especializadas, Atención al cliente, Inglés..."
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
            disabled={!profileData.name || profileData.specialties.length === 0 || !profileData.hourlyRate || !profileData.phone}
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
