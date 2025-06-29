
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Globe, MapPin, Mail, Phone } from "lucide-react";

interface InitialSetupProps {
  onComplete: (config: UserConfig) => void;
}

interface UserConfig {
  language: string;
  country: string;
  currency: string;
  email: string;
  phone: string;
}

const InitialSetup = ({ onComplete }: InitialSetupProps) => {
  const [config, setConfig] = useState<UserConfig>({
    language: 'es',
    country: 'PE',
    currency: 'PEN',
    email: '',
    phone: ''
  });

  const languages = [
    { code: 'es', name: 'Español', flag: '🇪🇸' },
    { code: 'en', name: 'English', flag: '🇺🇸' },
    { code: 'pt', name: 'Português', flag: '🇧🇷' },
    { code: 'fr', name: 'Français', flag: '🇫🇷' }
  ];

  const countries = [
    { code: 'PE', name: 'Perú', currency: 'PEN', symbol: 'S/' },
    { code: 'CO', name: 'Colombia', currency: 'COP', symbol: '$' },
    { code: 'MX', name: 'México', currency: 'MXN', symbol: '$' },
    { code: 'AR', name: 'Argentina', currency: 'ARS', symbol: '$' },
    { code: 'US', name: 'Estados Unidos', currency: 'USD', symbol: '$' },
    { code: 'ES', name: 'España', currency: 'EUR', symbol: '€' }
  ];

  const handleCountryChange = (countryCode: string) => {
    const country = countries.find(c => c.code === countryCode);
    if (country) {
      setConfig(prev => ({
        ...prev,
        country: countryCode,
        currency: country.currency
      }));
    }
  };

  const handleComplete = () => {
    if (config.email && config.phone && config.country) {
      // Guardar configuración en localStorage
      localStorage.setItem('temporal_user_config', JSON.stringify(config));
      onComplete(config);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-temporal text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text">
            TEMPORAL
          </CardTitle>
          <CardDescription>
            Configura tu experiencia para comenzar
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {/* Idioma */}
          <div>
            <Label className="flex items-center gap-2 mb-2">
              <Globe className="w-4 h-4" />
              Idioma preferido
            </Label>
            <Select value={config.language} onValueChange={(value) => setConfig(prev => ({ ...prev, language: value }))}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code}>
                    {lang.flag} {lang.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* País */}
          <div>
            <Label className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4" />
              País de residencia
            </Label>
            <Select value={config.country} onValueChange={handleCountryChange}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {countries.map((country) => (
                  <SelectItem key={country.code} value={country.code}>
                    {country.name} ({country.symbol} {country.currency})
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Email */}
          <div>
            <Label htmlFor="email" className="flex items-center gap-2 mb-2">
              <Mail className="w-4 h-4" />
              Correo electrónico
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="tu@email.com"
              value={config.email}
              onChange={(e) => setConfig(prev => ({ ...prev, email: e.target.value }))}
            />
          </div>

          {/* Teléfono */}
          <div>
            <Label htmlFor="phone" className="flex items-center gap-2 mb-2">
              <Phone className="w-4 h-4" />
              Número de WhatsApp
            </Label>
            <Input
              id="phone"
              type="tel"
              placeholder="+51 999 999 999"
              value={config.phone}
              onChange={(e) => setConfig(prev => ({ ...prev, phone: e.target.value }))}
            />
          </div>

          <Button 
            onClick={handleComplete}
            className="w-full bg-blue-600 hover:bg-blue-700"
            disabled={!config.email || !config.phone || !config.country || !config.name}
          >
            Comenzar a usar Temporal
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default InitialSetup;
