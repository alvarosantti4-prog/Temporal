import React, { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { ArrowLeft, User, Mail, Phone, Shield, Home, Calendar, Camera } from "lucide-react";
import { useTranslation } from 'react-i18next';

interface UserConfig {
  name?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  dni?: string;
  address?: string;
  city?: string;
  birthdate?: string;
  profilePictureUrl?: string;
}

interface ClientProfileProps {
  onBack: () => void;
  userConfig: UserConfig | null;
  onSave: (newConfig: UserConfig) => void;
}

const ClientProfile: React.FC<ClientProfileProps> = ({ onBack, userConfig, onSave }) => {
  const { t } = useTranslation();
  const [profile, setProfile] = useState<UserConfig>({
    name: '',
    lastName: '',
    email: '',
    phone: '',
    dni: '',
    address: '',
    city: '',
    birthdate: '',
    profilePictureUrl: ''
  });

  useEffect(() => {
    if (userConfig) {
      setProfile(userConfig);
    }
  }, [userConfig]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { id, value } = e.target;
    setProfile(prev => ({ ...prev, [id]: value }));
  };

  const handleSaveChanges = () => {
    onSave(profile);
    alert(t('clientProfile.changes_saved'));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = (event) => {
        setProfile(prev => ({ ...prev, profilePictureUrl: event.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const userInitials = (profile.name && profile.lastName)
    ? `${profile.name.charAt(0)}${profile.lastName.charAt(0)}`.toUpperCase()
    : "UP";

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold">{t('clientProfile.title')}</h1>
            <p className="text-muted-foreground">{t('clientProfile.subtitle')}</p>
          </div>
        </div>
        
        <Card>
          <CardHeader>
            <CardTitle>{t('clientProfile.personal_data')}</CardTitle>
            <CardDescription>{t('clientProfile.personal_data_desc')}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center gap-4">
              <Avatar className="w-20 h-20">
                <AvatarImage src={profile.profilePictureUrl} />
                <AvatarFallback>{userInitials}</AvatarFallback>
              </Avatar>
              <div className="space-y-2">
                <Label htmlFor="file-upload" className="flex items-center gap-2 cursor-pointer">
                  <Camera className="w-4 h-4" />
                  {t('clientProfile.change_photo')}
                </Label>
                <Input id="file-upload" type="file" accept="image/*" className="hidden" onChange={handleFileChange} />
                <Button onClick={() => document.getElementById('file-upload')?.click()} variant="outline">
                  {t('clientProfile.change_photo')}
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name" className="flex items-center gap-2"><User className="w-4 h-4" />Nombres</Label>
                <Input id="name" value={profile.name} onChange={handleInputChange} placeholder="Tus nombres" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="lastName" className="flex items-center gap-2"><User className="w-4 h-4" />Apellidos</Label>
                <Input id="lastName" value={profile.lastName} onChange={handleInputChange} placeholder="Tus apellidos" />
              </div>
            </div>
            
            <div className="space-y-2">
                <Label htmlFor="dni" className="flex items-center gap-2"><Shield className="w-4 h-4" />{t('clientProfile.dni')}</Label>
                <Input id="dni" value={profile.dni} onChange={handleInputChange} placeholder={t('clientProfile.dni_placeholder')} />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email" className="flex items-center gap-2"><Mail className="w-4 h-4" />{t('clientProfile.email')}</Label>
              <Input id="email" type="email" value={profile.email} onChange={handleInputChange} placeholder={t('clientProfile.email_placeholder')} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="phone" className="flex items-center gap-2"><Phone className="w-4 h-4" />{t('clientProfile.phone')}</Label>
                <Input id="phone" type="tel" value={profile.phone} onChange={handleInputChange} placeholder={t('clientProfile.phone_placeholder')} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="birthdate" className="flex items-center gap-2"><Calendar className="w-4 h-4" />{t('clientProfile.birthdate')}</Label>
                <Input id="birthdate" type="date" value={profile.birthdate} onChange={handleInputChange} />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2"><Home className="w-4 h-4" />{t('clientProfile.address')}</Label>
              <Input id="address" value={profile.address} onChange={handleInputChange} placeholder={t('clientProfile.address_placeholder')} />
            </div>

            <div className="space-y-2">
              <Label htmlFor="city" className="flex items-center gap-2"><Home className="w-4 h-4" />{t('clientProfile.city')}</Label>
              <Input id="city" value={profile.city} onChange={handleInputChange} placeholder={t('clientProfile.city_placeholder')} />
            </div>

            <Button onClick={handleSaveChanges} className="w-full">
              {t('clientProfile.save_changes')}
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};


export default ClientProfile;