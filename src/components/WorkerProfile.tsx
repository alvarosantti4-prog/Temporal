import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, Star, MapPin, Search, Plus, X } from "lucide-react";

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
    phone: '',
    skills: [] as string[],
    availability: 'flexible'
  });

  const [newSkill, setNewSkill] = useState('');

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
              <h1 className="text-3xl font-bold text-green-900">Crear Perfil Profesional</h1>
              <p className="text-gray-600">Comparte tu experiencia - cada detalle cuenta</p>
            </div>
          </div>
          <Button 
            variant="outline" 
            onClick={onSwitchToClient}
            className="flex items-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
          >
            <Search className="w-4 h-4" />
            Buscar Trabajo
          </Button>
        </div>

        <div className="space-y-6">
          {/* Información Básica */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-900">Información Básica</CardTitle>
              <CardDescription>
                Solo lo esencial para empezar - puedes completar más detalles después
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

              <div>
                <Label htmlFor="specialty">Tu especialidad principal *</Label>
                <select
                  id="specialty"
                  value={profileData.specialty}
                  onChange={(e) => handleInputChange('specialty', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
                >
                  <option value="">¿En qué eres experto?</option>
                  {specialties.map((spec, index) => (
                    <option key={index} value={spec}>{spec}</option>
                  ))}
                </select>
              </div>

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
                  Esta es tu tarifa base. Siempre puedes negociar con cada cliente.
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Experiencia (Opcional) */}
          <Card>
            <CardHeader>
              <CardTitle>Tu Experiencia <span className="text-sm text-gray-500">(Opcional)</span></CardTitle>
              <CardDescription>
                Completa solo lo que consideres importante. Tu trabajo hablará por ti.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="experience">Años de experiencia</Label>
                <Input
                  id="experience"
                  placeholder="Ej: 5 años, o 'Principiante pero motivado'"
                  value={profileData.experience}
                  onChange={(e) => handleInputChange('experience', e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="description">Cuéntanos sobre ti</Label>
                <Textarea
                  id="description"
                  placeholder="Ej: Soy plomero con 3 años de experiencia. He trabajado en casas y oficinas. Me gusta resolver problemas y siempre llego puntual..."
                  value={profileData.description}
                  onChange={(e) => handleInputChange('description', e.target.value)}
                  className="mt-2 min-h-[100px]"
                />
              </div>

              {/* Habilidades adicionales */}
              <div>
                <Label>Habilidades adicionales</Label>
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
                <Label htmlFor="availability">¿Cuándo puedes trabajar?</Label>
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

          {/* Ubicación */}
          <Card>
            <CardHeader>
              <CardTitle>Ubicación</CardTitle>
              <CardDescription>
                Te conectaremos con clientes cercanos
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
                <MapPin className="w-4 h-4" />
                <span>Tu ubicación se usa solo para mostrar distancia a clientes</span>
              </div>
              <Button variant="outline" className="w-full border-green-600 text-green-600 hover:bg-green-50">
                <MapPin className="w-4 h-4 mr-2" />
                Permitir Acceso a Ubicación
              </Button>
            </CardContent>
          </Card>

          <Button 
            onClick={handleSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
            disabled={!profileData.name || !profileData.specialty || !profileData.hourlyRate || !profileData.phone}
          >
            Crear Mi Perfil Profesional
          </Button>

          <p className="text-center text-sm text-gray-600">
            * Campos obligatorios. Puedes completar más información después de crear tu perfil.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;
