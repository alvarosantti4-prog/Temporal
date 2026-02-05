import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";

import {
  ArrowLeft,
  Briefcase,
  Search,
  Plus,
  X,
  Star,
  Locate,
  MapPin,
  User,
  Shield,
  Crown,
  Camera,
  Phone,
  Mail,
  DollarSign,
  Clock,
  Award,
  CheckCircle,
  AlertCircle,
} from "lucide-react";

import ProfilePhotoUpload from "./ProfilePhotoUpload";
import WorkPortfolio from "./WorkPortfolio";
import PremiumServices from "./PremiumServices";
import { useGeolocation } from "@/hooks/useGeolocation";

interface UserConfig {
  phone?: string;
  currency?: string;
  language?: string;
}

interface WorkerProfileProps {
  onBack: () => void;
  onSwitchToClient: () => void;
  onViewJobs: () => void;
  userConfig: (UserConfig & { profilePictureUrl?: string; name?: string }) | null;
  onSave: (
    newConfig: Partial<
      UserConfig & { profilePictureUrl?: string; name?: string }
    >
  ) => void;
}

interface WorkSample {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
}

// ... (código intermedio)

const WorkerProfile = ({
  onBack,
  onSwitchToClient,
  onViewJobs,
  userConfig,
  onSave,
}: WorkerProfileProps) => {
  const { t } = useTranslation();

  const [profileData, setProfileData] = useState({
    name: userConfig?.name || "",
    specialties: [] as string[],
    experience: "",
    description: "",
    hourlyRate: "",
    phone: userConfig?.phone || "",
    skills: [] as string[],
    availability: "flexible",
    profilePhoto: userConfig?.profilePictureUrl || null,
    workSamples: [] as WorkSample[],
  });

  useEffect(() => {
    if (userConfig) {
      setProfileData((prev) => ({
        ...prev,
        name: userConfig.name || prev.name,
        phone: userConfig.phone || prev.phone,
        profilePhoto: userConfig.profilePictureUrl || prev.profilePhoto,
      }));
    }
  }, [userConfig]);

  const handlePhotoChange = (photo: string | null) => {
    setProfileData((prev) => ({ ...prev, profilePhoto: photo }));
    onSave({ ...userConfig, profilePictureUrl: photo || "" });
  };

  const [newSkill, setNewSkill] = useState("");
  const [newSpecialty, setNewSpecialty] = useState("");
  const [showCustomSpecialty, setShowCustomSpecialty] = useState(false);

  const {
    latitude,
    longitude,
    error,
    loading,
    getCurrentLocation,
    hasLocation,
  } = useGeolocation();

  const specialties = [
    "Plomería",
    "Electricidad",
    "Carpintería",
    "Soldadura",
    "Mecánica Automotriz",
    "Refrigeración",
    "Aire Acondicionado",
    "Pintura",
    "Drywall",
    "Albañilería",
    "Techado",
    "Jardinería",
    "Paisajismo",
    "Poda de Árboles",
    "Limpieza",
    "Organización de Espacios",
    "Mudanzas",
    "Montaje de Muebles",
    "Medicina General",
    "Especialista Médico",
    "Enfermería",
    "Ingeniería Civil",
    "Ingeniería de Sistemas",
    "Ingeniería Industrial",
    "Ingeniería Mecánica",
    "Abogacía",
    "Consultoría Legal",
    "Contabilidad",
    "Declaración de Impuestos",
    "Arquitectura",
    "Diseño de Planos",
    "Desarrollo Web",
    "Desarrollo Móvil",
    "Programación",
    "Diseño Gráfico",
    "UX/UI Design",
    "Marketing Digital",
    "Reparación de Computadoras",
    "Instalación de Software",
    "Fotografía",
    "Videografía",
    "Edición de Video",
    "SEO",
    "Redes Sociales",
    "Tutorías",
    "Clases Particulares",
    "Enseñanza de Idiomas",
    "Niñera",
    "Cuidado de Adultos Mayores",
    "Paseador de Perros",
    "Cuidado de Mascotas",
    "Entrenador Personal",
    "Instructor de Yoga",
    "Cuidado de Plantas",
    "Chef Privado",
    "Catering",
    "Repostería",
    "Peluquería",
    "Barbería",
    "Manicure",
    "Masajes Terapéuticos",
    "Fisioterapia",
    "Organización de Eventos",
    "Decoración",
    "Conductor Privado",
    "Delivery",
    "Recursos Humanos",
    "Reclutamiento",
    "Consultoría Empresarial",
    "Coaching",
    "Traducción",
    "Interpretación",
    "Auditoría",
    "Análisis Financiero",
    "Capacitación Corporativa",
    "Emergencias Médicas",
    "Cerrajería 24/7",
    "Electricista de Emergencia",
    "Veterinario de Urgencia",
    "Técnico de Sistemas",
    "Seguridad Personal",
    "Vigilancia",
    "Seguridad de Eventos",
    "Guardaespaldas",
    "Reparación de Electrodomésticos",
    "Instalación de Sistemas de Seguridad",
    "Mantenimiento de Piscinas",
    "Control de Plagas",
    "Limpieza de Alfombras",
    "Instalación de Pisos",
    "Reparación de Techos",
    "Pintura Artística",
  ];

  const handleInputChange = (field: string, value: string) => {
    setProfileData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const addSpecialty = (specialty: string) => {
    if (specialty && !profileData.specialties.includes(specialty)) {
      setProfileData((prev) => ({
        ...prev,
        specialties: [...prev.specialties, specialty],
      }));
    }
  };

  const removeSpecialty = (specialtyToRemove: string) => {
    setProfileData((prev) => ({
      ...prev,
      specialties: prev.specialties.filter((spec) => spec !== specialtyToRemove),
    }));
  };

  const addCustomSpecialty = () => {
    if (
      newSpecialty.trim() &&
      !profileData.specialties.includes(newSpecialty.trim())
    ) {
      addSpecialty(newSpecialty.trim());
      setNewSpecialty("");
      setShowCustomSpecialty(false);
    }
  };

  const addSkill = () => {
    if (newSkill.trim() && !profileData.skills.includes(newSkill.trim())) {
      setProfileData((prev) => ({
        ...prev,
        skills: [...prev.skills, newSkill.trim()],
      }));
      setNewSkill("");
    }
  };

  const removeSkill = (skillToRemove: string) => {
    setProfileData((prev) => ({
      ...prev,
      skills: prev.skills.filter((skill) => skill !== skillToRemove),
    }));
  };

  const handleSubmit = () => {
    const completeProfile = {
      ...profileData,
      location: hasLocation ? { latitude, longitude } : null,
    };
    console.log("Perfil de trabajador creado:", completeProfile);
    // Aquí se implementaría el guardado del perfil
  };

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
              <h1 className="text-3xl font-bold text-green-800">
                {t("workerProfile.title")}
              </h1>
              <p className="text-gray-600">{t("workerProfile.subtitle")}</p>
            </div>
          </div>

          {onViewJobs && (
            <Button
              onClick={onViewJobs}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700"
            >
              <Search className="w-4 h-4" />
              {t("workerProfile.searchWork")}
            </Button>
          )}
        </div>

        <div className="space-y-6">
          {/* Foto de Perfil */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle>{t("workerProfile.profilePhotoTitle")}</CardTitle>
              <CardDescription>{t("workerProfile.profilePhotoDesc")}</CardDescription>
            </CardHeader>
            <CardContent>
              <ProfilePhotoUpload
                currentPhoto={profileData.profilePhoto}
                onPhotoChange={handlePhotoChange}
                userName={profileData.name}
                userType="worker"
              />
            </CardContent>
          </Card>

          {/* Información Básica */}
          <Card className="border-green-200">
            <CardHeader>
              <CardTitle className="text-green-900">
                {t("workerProfile.basicInfo")}
              </CardTitle>
              <CardDescription>{t("workerProfile.basicDesc")}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="name">{t("workerProfile.fullName")} *</Label>
                <Input
                  id="name"
                  placeholder={t("workerProfile.fullName")}
                  value={profileData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="phone">{t("workerProfile.phone")} *</Label>
                <Input
                  id="phone"
                  placeholder={userConfig?.phone || t("workerProfile.phone")}
                  value={profileData.phone}
                  onChange={(e) => handleInputChange("phone", e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="hourlyRate">
                  {t("workerProfile.hourlyRate", {
                    currency: userConfig?.currency || "USD",
                  })}{" "}
                  *
                </Label>
                <Input
                  id="hourlyRate"
                  placeholder="25"
                  value={profileData.hourlyRate}
                  onChange={(e) => handleInputChange("hourlyRate", e.target.value)}
                  className="mt-2"
                />
                <p className="text-sm text-gray-600 mt-1">
                  {t("workerProfile.rateNote")}
                </p>
              </div>
            </CardContent>
          </Card>

          {/* Especialidades Múltiples */}
          <Card className="border-purple-200">
            <CardHeader>
              <CardTitle className="text-purple-900 flex items-center gap-2">
                <Briefcase className="w-5 h-5" />
                {t("workerProfile.specialties")} *
              </CardTitle>
              <CardDescription>{t("workerProfile.specialtiesDesc")}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              {/* Especialidades Seleccionadas */}
              {profileData.specialties.length > 0 && (
                <div className="space-y-2">
                  <Label>{t("workerProfile.selectedSpecialties")}</Label>
                  <div className="flex flex-wrap gap-2">
                    {profileData.specialties.map((specialty, index) => (
                      <Badge
                        key={index}
                        variant="secondary"
                        className="bg-purple-100 text-purple-800 hover:bg-purple-200 cursor-pointer"
                      >
                        {specialty}
                        <button
                          type="button"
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
                <Label htmlFor="specialties">{t("workerProfile.selectSpecialties")}</Label>
                <select
                  id="specialties"
                  onChange={(e) => {
                    if (e.target.value) {
                      addSpecialty(e.target.value);
                      e.target.value = "";
                    }
                  }}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
                >
                  <option value="">
                    {t("workerProfile.selectSpecialtyPlaceholder")}
                  </option>
                  {specialties.map((spec, index) => (
                    <option
                      key={index}
                      value={spec}
                      disabled={profileData.specialties.includes(spec)}
                    >
                      {spec} {profileData.specialties.includes(spec) ? "✓" : ""}
                    </option>
                  ))}
                </select>
              </div>

              {/* Crear Especialidad Personalizada */}
              <div className="border-t pt-4">
                <div className="flex items-center justify-between">
                  <Label className="text-sm font-medium text-gray-700">
                    {t("workerProfile.specialtyNotFound")}
                  </Label>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => setShowCustomSpecialty(!showCustomSpecialty)}
                    className="text-purple-600 border-purple-300 hover:bg-purple-50"
                  >
                    <Plus className="w-4 h-4 mr-1" />
                    {t("workerProfile.addCustom")}
                  </Button>
                </div>

                {showCustomSpecialty && (
                  <div className="mt-3 flex gap-2">
                    <Input
                      placeholder={t("workerProfile.customPlaceholder")}
                      value={newSpecialty}
                      onChange={(e) => setNewSpecialty(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addCustomSpecialty()}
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
                  <p>{t("workerProfile.noSpecialtiesSelected")}</p>
                  <p className="text-sm mt-1">{t("workerProfile.noSpecialtiesDesc")}</p>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Estrategia de Monetización */}
          <Card className="border-amber-200 bg-amber-50">
            <CardHeader>
              <CardTitle className="text-amber-900 flex items-center gap-2">
                <Star className="w-5 h-5" />
                {t("workerProfile.monetizationTitle")}
              </CardTitle>
              <CardDescription className="text-amber-800">
                {t("workerProfile.monetizationDesc")}
              </CardDescription>
            </CardHeader>
          </Card>

          {/* Portfolio de Trabajos */}
          <WorkPortfolio
            samples={profileData.workSamples}
            onSamplesChange={(samples) =>
              setProfileData((prev) => ({ ...prev, workSamples: samples }))
            }
          />

          {/* Servicios Premium */}
          <PremiumServices userConfig={userConfig} />

          {/* Experiencia (Opcional) */}
          <Card>
            <CardHeader>
              <CardTitle>
                {t("workerProfile.experience")}{" "}
                <span className="text-sm text-gray-500">
                  ({t("workerProfile.experienceOptional")})
                </span>
              </CardTitle>
              <CardDescription>{t("workerProfile.experienceDesc")}</CardDescription>
            </CardHeader>

            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="experience">{t("workerProfile.yearsExp")}</Label>
                <Input
                  id="experience"
                  placeholder={t("workerProfile.yearsExpPlaceholder")}
                  value={profileData.experience}
                  onChange={(e) => handleInputChange("experience", e.target.value)}
                  className="mt-2"
                />
              </div>

              <div>
                <Label htmlFor="description">{t("workerProfile.aboutYou")}</Label>
                <Textarea
                  id="description"
                  placeholder={t("workerProfile.aboutYouPlaceholder")}
                  value={profileData.description}
                  onChange={(e) => handleInputChange("description", e.target.value)}
                  className="mt-2 min-h-[120px]"
                />
              </div>

              <div>
                <Label>{t("workerProfile.additionalSkills")}</Label>
                <div className="mt-2 space-y-2">
                  <div className="flex gap-2">
                    <Input
                      placeholder={t("workerProfile.additionalSkillsPlaceholder")}
                      value={newSkill}
                      onChange={(e) => setNewSkill(e.target.value)}
                      onKeyDown={(e) => e.key === "Enter" && addSkill()}
                      className="flex-1"
                    />
                    <Button
                      type="button"
                      onClick={addSkill}
                      size="icon"
                      className="bg-green-600 hover:bg-green-700"
                    >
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
                          <button type="button" onClick={() => removeSkill(skill)}>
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
              <CardTitle>{t("workerProfile.availability")}</CardTitle>
              <CardDescription>{t("workerProfile.whenWork")}</CardDescription>
            </CardHeader>

            <CardContent>
              <select
                id="availability"
                value={profileData.availability}
                onChange={(e) => handleInputChange("availability", e.target.value)}
                className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-500"
              >
                <option value="flexible">{t("workerProfile.availability_flexible")}</option>
                <option value="morning">{t("workerProfile.availability_morning")}</option>
                <option value="afternoon">{t("workerProfile.availability_afternoon")}</option>
                <option value="evening">{t("workerProfile.availability_evening")}</option>
                <option value="weekends">{t("workerProfile.availability_weekends")}</option>
                <option value="emergency">{t("workerProfile.availability_emergency")}</option>
              </select>
            </CardContent>
          </Card>

          <Button
            onClick={handleSubmit}
            className="w-full bg-green-600 hover:bg-green-700 text-lg py-6"
            disabled={
              !profileData.name ||
              profileData.specialties.length === 0 ||
              !profileData.hourlyRate ||
              !profileData.phone
            }
          >
            {t("workerProfile.createProfile")}
          </Button>

          <p className="text-center text-sm text-gray-600">
            {t("workerProfile.requiredFields")}
          </p>
        </div>
      </div>
    </div>
  );
};

export default WorkerProfile;

