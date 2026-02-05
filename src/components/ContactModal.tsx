
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Phone, MessageCircle, AlertTriangle, CheckCircle, Clock } from "lucide-react";

interface UserConfig {
  language?: string;
}

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  worker: {
    name: string;
    phone: string;
    specialty: string;
  };
  userConfig?: UserConfig;
}

const ContactModal = ({ isOpen, onClose, worker, userConfig }: ContactModalProps) => {
  const [hasAgreed, setHasAgreed] = useState(false);
  const [showDirectContact, setShowDirectContact] = useState(false);
  const [countdown, setCountdown] = useState(30);

  const getLanguageText = () => {
    if (userConfig?.language === 'en') {
      return {
        directContact: 'Direct Contact',
        beforeContact: 'Before contacting directly...',
        fairUse: 'Fair Use Policy',
        description: 'Direct contact is free, but we ask you to respect our platform:',
        commission: '• Workers pay only 5% commission for jobs found through Temporal',
        support: '• This helps us maintain the platform and provide support',
        clients: '• Clients never pay extra fees - you only pay the worker directly',
        promise: 'Do you agree to respect these terms?',
        agree: 'I agree to the fair use terms',
        contact: 'Contact',
        call: 'Call',
        whatsapp: 'WhatsApp',
        accessing: 'Accessing contact information...',
        specialLaunch: '🎉 Special Launch: First 1000 jobs FREE for workers!',
        contactInfo: 'Contact Information'
      };
    } else {
      return {
        directContact: 'Contacto Directo',
        beforeContact: 'Antes de contactar directamente...',
        fairUse: 'Política de Uso Justo',
        description: 'El contacto directo es gratuito, pero te pedimos respetar nuestra plataforma:',
        commission: '• Los trabajadores pagan solo 5% de comisión por trabajos encontrados en Temporal',
        support: '• Esto nos ayuda a mantener la plataforma y brindar soporte',
        clients: '• Los clientes nunca pagan tarifas extra - solo pagas directamente al trabajador',
        promise: '¿Aceptas respetar estos términos?',
        agree: 'Acepto los términos de uso justo',
        contact: 'Contactar',
        call: 'Llamar',
        whatsapp: 'WhatsApp',
        accessing: 'Accediendo a información de contacto...',
        specialLaunch: '🎉 Especial de Lanzamiento: ¡Primeros 1000 trabajos GRATIS para trabajadores!',
        contactInfo: 'Información de Contacto'
      };
    }
  };

  const text = getLanguageText();

  const handleAgree = () => {
    setHasAgreed(true);
    // Simular delay de 30 segundos para evitar evasión
    const timer = setInterval(() => {
      setCountdown(prev => {
        if (prev <= 1) {
          clearInterval(timer);
          setShowDirectContact(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
  };

  const handleCall = () => {
    window.open(`tel:${worker.phone}`, '_self');
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(
      userConfig?.language === 'en' 
        ? `Hi ${worker.name}, I found your ${worker.specialty} services on Temporal. I'd like to discuss a job opportunity.`
        : `Hola ${worker.name}, encontré tus servicios de ${worker.specialty} en Temporal. Me gustaría conversar sobre un trabajo.`
    );
    window.open(`https://wa.me/${worker.phone.replace(/[^0-9]/g, '')}?text=${message}`, '_blank');
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Phone className="w-5 h-5" />
            {text.directContact}
          </DialogTitle>
          <DialogDescription>
            {text.beforeContact}
          </DialogDescription>
        </DialogHeader>

        {!hasAgreed ? (
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="text-blue-900 text-lg flex items-center gap-2">
                <CheckCircle className="w-5 h-5" />
                {text.fairUse}
              </CardTitle>
              <CardDescription>
                {text.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                <p className="text-green-800 font-medium text-sm">
                  {text.specialLaunch}
                </p>
              </div>
              
              <div className="space-y-2 text-sm text-gray-700">
                <p>{text.commission}</p>
                <p>{text.support}</p>
                <p>{text.clients}</p>
              </div>
              
              <div className="pt-4 border-t">
                <p className="text-sm font-medium text-gray-900 mb-3">
                  {text.promise}
                </p>
                <Button 
                  onClick={handleAgree}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  {text.agree}
                </Button>
              </div>
            </CardContent>
          </Card>
        ) : !showDirectContact ? (
          <Card className="border-amber-200">
            <CardContent className="pt-6 text-center">
              <Clock className="w-12 h-12 mx-auto text-amber-600 mb-4" />
              <p className="text-amber-800 mb-2">{text.accessing}</p>
              <div className="text-2xl font-bold text-amber-900">{countdown}s</div>
            </CardContent>
          </Card>
        ) : (
          <Card>
            <CardHeader>
              <CardTitle className="text-green-900">{text.contactInfo}</CardTitle>
              <CardDescription>
                {worker.name} - {worker.specialty}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex gap-3">
                <Button 
                  onClick={handleCall}
                  className="flex-1 bg-green-600 hover:bg-green-700"
                >
                  <Phone className="w-4 h-4 mr-2" />
                  {text.call}
                </Button>
                <Button 
                  onClick={handleWhatsApp}
                  className="flex-1 bg-green-500 hover:bg-green-600"
                >
                  <MessageCircle className="w-4 h-4 mr-2" />
                  {text.whatsapp}
                </Button>
              </div>
              <p className="text-center text-sm text-gray-600">
                {worker.phone}
              </p>
            </CardContent>
          </Card>
        )}
      </DialogContent>
    </Dialog>
  );
};

export default ContactModal;
