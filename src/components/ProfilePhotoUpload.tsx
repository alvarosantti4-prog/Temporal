
import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Camera, Upload, X } from "lucide-react";

interface ProfilePhotoUploadProps {
  currentPhoto?: string;
  onPhotoChange: (photo: string | null) => void;
  userName?: string;
  userType?: 'worker' | 'client';
}

const ProfilePhotoUpload = ({ currentPhoto, onPhotoChange, userName = '', userType = 'worker' }: ProfilePhotoUploadProps) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(currentPhoto || null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      // Validar tamaño (máximo 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen debe ser menor a 5MB');
        return;
      }

      // Validar tipo
      if (!file.type.startsWith('image/')) {
        alert('Solo se permiten archivos de imagen');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreviewUrl(result);
        onPhotoChange(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemovePhoto = () => {
    setPreviewUrl(null);
    onPhotoChange(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const getUserInitials = () => {
    return userName
      .split(' ')
      .map(name => name.charAt(0))
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <div className="flex flex-col items-center space-y-4">
      <div className="relative">
        <Avatar className="w-24 h-24">
          {previewUrl ? (
            <AvatarImage src={previewUrl} alt="Foto de perfil" />
          ) : (
            <AvatarFallback className="text-lg bg-blue-100 text-blue-600">
              {getUserInitials() || (userType === 'worker' ? 'T' : 'C')}
            </AvatarFallback>
          )}
        </Avatar>
        
        {previewUrl && (
          <Button
            size="icon"
            variant="destructive"
            className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
            onClick={handleRemovePhoto}
          >
            <X className="w-3 h-3" />
          </Button>
        )}
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleFileSelect}
        className="hidden"
      />

      <Button
        variant="outline"
        onClick={() => fileInputRef.current?.click()}
        className="flex items-center gap-2"
      >
        <Camera className="w-4 h-4" />
        {previewUrl ? 'Cambiar foto' : 'Subir foto'}
      </Button>

      <p className="text-xs text-gray-500 text-center max-w-xs">
        {userType === 'worker' 
          ? 'Una foto profesional genera más confianza con los clientes'
          : 'Tu foto ayuda a los especialistas a reconocerte'
        }
        <br />
        Máximo 5MB • JPG, PNG, GIF
      </p>
    </div>
  );
};

export default ProfilePhotoUpload;
