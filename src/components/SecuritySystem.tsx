
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, ShieldCheck, AlertCircle, CheckCircle, Star, Award, Zap } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserConfig {}

interface SecuritySystemProps {
  userType: 'worker' | 'client';
  userConfig?: UserConfig;
}

const SecuritySystem = ({ userType, userConfig }: SecuritySystemProps) => {
  const [verificationStatus, setVerificationStatus] = useState({
    identity: false,
    background: false,
    address: false,
    phone: false,
    email: false
  });

  const verificationLevels = [
    {
      id: 'basic',
      name: 'Verificación Básica',
      icon: Shield,
      color: 'bg-blue-50 border-blue-200 text-blue-700',
      requirements: ['Documento de identidad', 'Número de teléfono'],
      benefits: ['Perfil visible', 'Aplicar a trabajos básicos'],
      price: 'Gratis'
    },
    {
      id: 'advanced',
      name: 'Verificación Avanzada',
      icon: ShieldCheck,
      color: 'bg-green-50 border-green-200 text-green-700',
      requirements: ['Antecedentes policiales', 'Verificación de domicilio', 'Referencias laborales'],
      benefits: ['Trabajos premium', 'Mayor confianza', 'Pagos garantizados'],
      price: '$15 USD'
    },
    {
      id: 'premium',
      name: 'Verificación Premium',
      icon: Award,
      color: 'bg-purple-50 border-purple-200 text-purple-700',
      requirements: ['Certificaciones profesionales', 'Seguro de responsabilidad', 'Examen psicotécnico'],
      benefits: ['Trabajos exclusivos', 'Tarifas preferenciales', 'Soporte prioritario'],
      price: '$50 USD'
    }
  ];

  const securityFeatures = [
    {
      title: 'Verificación de Antecedentes',
      description: 'Revisión completa de antecedentes penales y policiales',
      status: 'active',
      icon: ShieldCheck
    },
    {
      title: 'Validación de Identidad',
      description: 'Verificación biométrica y documentos oficiales',
      status: 'active',
      icon: CheckCircle
    },
    {
      title: 'Sistema de Alertas',
      description: 'Alertas automáticas por comportamiento sospechoso',
      status: 'active',
      icon: AlertCircle
    },
    {
      title: 'Evaluación Continua',
      description: 'Monitoreo constante del comportamiento de usuarios',
      status: 'coming-soon',
      icon: Star
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="border-green-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-green-700">
            <Shield className="w-5 h-5" />
            Sistema de Seguridad Avanzado
          </CardTitle>
          <CardDescription>
            Temporal garantiza tu seguridad con verificaciones exhaustivas y monitoreo continuo
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Niveles de Verificación */}
          <div>
            <h3 className="font-semibold mb-4">Niveles de Verificación</h3>
            <div className="space-y-4">
              {verificationLevels.map((level) => {
                const Icon = level.icon;
                return (
                  <Card key={level.id} className={level.color}>
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <Icon className="w-6 h-6" />
                          <div>
                            <h4 className="font-semibold">{level.name}</h4>
                            <div className="text-sm mt-1">
                              <p><strong>Requisitos:</strong> {level.requirements.join(', ')}</p>
                              <p><strong>Beneficios:</strong> {level.benefits.join(', ')}</p>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <Badge variant="outline">{level.price}</Badge>
                          <Button size="sm" className="mt-2 w-full">
                            Verificar
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Características de Seguridad */}
          <div>
            <h3 className="font-semibold mb-4">Características de Seguridad</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {securityFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Icon className="w-5 h-5 text-blue-600" />
                        <div className="flex-1">
                          <h4 className="font-medium">{feature.title}</h4>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                          <Badge 
                            variant={feature.status === 'active' ? 'default' : 'secondary'}
                            className="mt-2"
                          >
                            {feature.status === 'active' ? 'Activo' : 'Próximamente'}
                          </Badge>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Zona Segura */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <ShieldCheck className="w-6 h-6 text-green-600" />
                <div>
                  <h4 className="font-semibold text-green-800">Zona Segura Temporal</h4>
                  <p className="text-sm text-green-700">
                    Todos los usuarios pasan por verificación de antecedentes. 
                    Tu seguridad es nuestra prioridad.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecuritySystem;
