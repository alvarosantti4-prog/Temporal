
import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { User, Briefcase, Mail, Phone, Users } from "lucide-react";

interface InitialSetupProps {
  onComplete: (config: UserConfig) => void;
}

interface UserConfig {
  name: string;
  lastName: string;
  gender: string;
  role: 'client' | 'worker';
  email: string;
  phone: string;
  language?: string;
  country?: string;
  currency?: string;
}

const InitialSetup = ({ onComplete }: InitialSetupProps) => {
  const [config, setConfig] = useState<UserConfig>({
    name: '',
    lastName: '',
    gender: '',
    role: 'client',
    email: '',
    phone: '',
    language: 'es',
    country: 'PE',
    currency: 'PEN'
  });

  const sendConfirmationEmail = () => {
    // --- IMPORTANTE: Reemplaza estos valores con tus credenciales de EmailJS ---
    const serviceID = 'YOUR_SERVICE_ID';
    const templateID = 'YOUR_TEMPLATE_ID';
    const publicKey = 'YOUR_PUBLIC_KEY';
    // --------------------------------------------------------------------

    const templateParams = {
      to_name: config.name,
      to_email: config.email,
    };

    emailjs.send(serviceID, templateID, templateParams, publicKey)
      .then((response) => {
        console.log('Correo de confirmación enviado!', response.status, response.text);
      })
      .catch((error) => {
        console.error('Error al enviar el correo:', error);
      });
  };

  const handleComplete = () => {
    if (config.email && config.phone && config.name && config.lastName && config.gender && config.role) {
      localStorage.setItem('temporal_user_config', JSON.stringify(config));
      sendConfirmationEmail(); // Llama a la función de envío de correo
      onComplete(config);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-lg">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-temporal text-transparent bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 bg-clip-text">
            Bienvenido a TEMPORAL
          </CardTitle>
          <CardDescription>
            Crea tu cuenta para empezar a conectar
          </CardDescription>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <div>
            <Label className="flex items-center gap-2 mb-2">
              <Users className="w-4 h-4" />
              ¿Qué rol tendrás en la aplicación?
            </Label>
            <RadioGroup
              defaultValue="client"
              className="grid grid-cols-2 gap-4"
              onValueChange={(value: 'client' | 'worker') => setConfig(prev => ({ ...prev, role: value }))}
            >
              <div>
                <RadioGroupItem value="client" id="client" className="peer sr-only" />
                <Label
                  htmlFor="client"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <User className="mb-2 w-6 h-6" />
                  Soy Cliente
                </Label>
              </div>
              <div>
                <RadioGroupItem value="worker" id="worker" className="peer sr-only" />
                <Label
                  htmlFor="worker"
                  className="flex flex-col items-center justify-between rounded-md border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground peer-data-[state=checked]:border-primary [&:has([data-state=checked])]:border-primary"
                >
                  <Briefcase className="mb-2 w-6 h-6" />
                  Soy Trabajador
                </Label>
              </div>
            </RadioGroup>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name" className="flex items-center gap-2 mb-2">
                Nombres
              </Label>
              <Input
                id="name"
                placeholder="Tus nombres"
                value={config.name}
                onChange={(e) => setConfig(prev => ({ ...prev, name: e.target.value }))}
              />
            </div>
            <div>
              <Label htmlFor="lastName" className="flex items-center gap-2 mb-2">
                Apellidos
              </Label>
              <Input
                id="lastName"
                placeholder="Tus apellidos"
                value={config.lastName}
                onChange={(e) => setConfig(prev => ({ ...prev, lastName: e.target.value }))}
              />
            </div>
          </div>

          <div>
            <Label htmlFor="gender" className="flex items-center gap-2 mb-2">
              Sexo
            </Label>
            <Select onValueChange={(value) => setConfig(prev => ({ ...prev, gender: value }))}>
              <SelectTrigger>
                <SelectValue placeholder="Selecciona tu sexo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="male">Masculino</SelectItem>
                <SelectItem value="female">Femenino</SelectItem>
                <SelectItem value="other">Prefiero no decirlo</SelectItem>
              </SelectContent>
            </Select>
          </div>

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
            disabled={!config.email || !config.phone || !config.name || !config.lastName || !config.gender || !config.role}
          >
            Crear mi cuenta
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};

export default InitialSetup;
