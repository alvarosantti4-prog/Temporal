
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Zap, Award, Megaphone } from "lucide-react";

interface PremiumServicesProps {
  userConfig?: {
    language: string;
    currency: string;
  };
}

const PremiumServices = ({ userConfig }: PremiumServicesProps) => {
  const getCurrencySymbol = () => {
    const symbols: {[key: string]: string} = {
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
        title: 'Boost Your Profile',
        subtitle: 'Get more clients with premium features',
        featured: 'Featured Profile',
        featuredDesc: 'Appear first in search results',
        priority: 'Priority Support',
        priorityDesc: 'Get instant notifications for urgent jobs',
        verified: 'Verification Badge',
        verifiedDesc: 'Build trust with identity verification',
        upgrade: 'Upgrade Now'
      };
    } else {
      return {
        title: 'Potencia tu Perfil',
        subtitle: 'Consigue más clientes con funciones premium',
        featured: 'Perfil Destacado',
        featuredDesc: 'Aparece primero en los resultados de búsqueda',
        priority: 'Soporte Prioritario',
        priorityDesc: 'Recibe notificaciones instantáneas para trabajos urgentes',
        verified: 'Insignia de Verificación',
        verifiedDesc: 'Genera confianza con verificación de identidad',
        upgrade: 'Actualizar Ahora'
      };
    }
  };

  const text = getLanguageText();

  return (
    <Card className="border-purple-200 bg-gradient-to-br from-purple-50 to-pink-50">
      <CardHeader>
        <CardTitle className="text-purple-900 flex items-center gap-2">
          <Star className="w-5 h-5" />
          {text.title}
        </CardTitle>
        <CardDescription>{text.subtitle}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid gap-3">
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
            <Megaphone className="w-5 h-5 text-purple-600" />
            <div className="flex-1">
              <h4 className="font-medium">{text.featured}</h4>
              <p className="text-sm text-gray-600">{text.featuredDesc}</p>
            </div>
            <span className="text-sm font-bold">{getCurrencySymbol()}9.99/mes</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
            <Zap className="w-5 h-5 text-amber-600" />
            <div className="flex-1">
              <h4 className="font-medium">{text.priority}</h4>
              <p className="text-sm text-gray-600">{text.priorityDesc}</p>
            </div>
            <span className="text-sm font-bold">{getCurrencySymbol()}4.99/mes</span>
          </div>
          
          <div className="flex items-center gap-3 p-3 bg-white rounded-lg border">
            <Award className="w-5 h-5 text-blue-600" />
            <div className="flex-1">
              <h4 className="font-medium">{text.verified}</h4>
              <p className="text-sm text-gray-600">{text.verifiedDesc}</p>
            </div>
            <span className="text-sm font-bold">{getCurrencySymbol()}2.99</span>
          </div>
        </div>
        
        <Button className="w-full bg-purple-600 hover:bg-purple-700">
          {text.upgrade}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PremiumServices;
