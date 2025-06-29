
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ArrowLeft, User, MapPin, Locate, Save } from "lucide-react";
import { useGeolocation } from "@/hooks/useGeolocation";
import ProfilePhotoUpload from "@/components/ProfilePhotoUpload";
import { useToast } from "@/hooks/use-toast";

interface UserProfileProps {
  onBack: () => void;
  userConfig?: {
    language: string;
    country: string;
    currency: string;
    email: string;
    phone: string;
    name: string;
  };
}

const UserProfile = ({ onBack, userConfig }: UserProfileProps) => {
  const { toast } = useToast();

  const [profileData, setProfileData] = useState(() => {
    const savedProfile = localStorage.getItem('temporal_user_profile');
    if (savedProfile) {
      return JSON.parse(savedProfile);
    } else {
      return {
        name: userConfig?.name || '',
        phone: userConfig?.phone || '',
        preferredContact: 'whatsapp',
        profilePhoto: null as string | null
      };
    }
  });

  useEffect(() => {
    console.log("UserProfile useEffect triggered. Current profileData:", profileData);
  }, [profileData]);

  const { latitude, longitude, error, loading, getCurrentLocation, hasLocation } = useGeolocation();

  const handleInputChange = (field: string, value: string) => {
    setProfileData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSave = () => {
    try {
      const completeProfile = {
        ...profileData,
        location: hasLocation ? { latitude, longitude } : null,
        userType: 'client' // Asumiendo que este perfil es para un cliente
      };
      localStorage.setItem('temporal_user_profile', JSON.stringify(completeProfile));
      toast({
        title: "Perfil guardado",
        description: "Tu información de perfil ha sido actualizada.",
      });
    } catch (e) {
      console.error("Error al guardar el perfil:", e);
      toast({
        title: "Error al guardar",
        description: "No se pudo guardar tu perfil. Inténtalo de nuevo.",
        variant: "destructive",
      });
    }
  };

  const getLanguageText = () => {
    if (userConfig?.language === 'en') {
      return {
        title: "My Profile",
        subtitle: "Manage your personal information and preferences",
        basicInfo: "Basic Information",
        fullName: "Full name",
        phone: "Phone number",
        preferredContact: "Preferred contact method",
        location: "Your Location",
        locationDesc: "This helps us find specialists near you",
        saveChanges: "Save Changes"
      };
    } else {
      return {
        title: "Mi Perfil",
        subtitle: "Gestiona tu información personal y preferencias",
        basicInfo: "Información Básica",
        fullName: "Nombre completo",
        phone: "Número de teléfono",
        preferredContact: "Método de contacto preferido",
        location: "Tu Ubicación",
        locationDesc: "Esto nos ayuda a encontrar especialistas cerca de ti",
        saveChanges: "Guardar Cambios"
      };
    }
  };

  const text = getLanguageText();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-blue-900">{text.title}</h1>
            <p className="text-gray-600">{text.subtitle}</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Foto de Perfil */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle>Foto de Perfil</CardTitle>
              <CardDescription>
                Tu foto ayuda a los especialistas a reconocerte
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ProfilePhotoUpload
                currentPhoto={profileData.profilePhoto}
                onPhotoChange={(photo) => setProfileData(prev => ({ ...prev, profilePhoto: photo }))}
                userName={profileData.name}
                userType="client"
              />
            </CardContent>
          </Card>

          {/* Información Básica */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900">{text.basicInfo}</CardTitle>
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
                <Label htmlFor="preferredContact">{text.preferredContact}</Label>
                <select
                  id="preferredContact"
                  value={profileData.preferredContact}
                  onChange={(e) => handleInputChange('preferredContact', e.target.value)}
                  className="mt-2 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="whatsapp">WhatsApp</option>
                  <option value="call">Llamada telefónica</option>
                  <option value="sms">SMS</option>
                  <option value="email">Email</option>
                </select>
              </div>
            </CardContent>
          </Card>

          {/* Ubicación */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <MapPin className="w-5 h-5 text-blue-600" />
                {text.location}
              </CardTitle>
              <CardDescription>
                {text.locationDesc}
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
                        ? "Te conectaremos con especialistas cercanos"
                        : "Permite acceso para encontrar especialistas cerca"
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
                </div>
              )}

              {hasLocation && (
                <div className="p-3 bg-green-50 border border-green-200 rounded-lg">
                  <p className="text-sm text-green-600 flex items-center gap-2">
                    <span>✅</span> Ubicación registrada correctamente
                  </p>
                </div>
              )}
            </CardContent>
          </Card>

          <Button 
            onClick={handleSave}
            className="w-full bg-blue-600 hover:bg-blue-700 text-lg py-6 flex items-center justify-center gap-2"
          >
            <Save className="w-5 h-5" />
            {text.saveChanges}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default UserProfile;
