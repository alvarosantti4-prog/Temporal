
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Lock, ShieldCheck, Smartphone, Key } from "lucide-react";

interface SecurityProps {
  onBack: () => void;
}

const Security = ({ onBack }: SecurityProps) => {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Seguridad de la Cuenta</h1>
            <p className="text-gray-600">Gestiona la seguridad de tu cuenta y protege tu información.</p>
          </div>
        </div>

        <div className="space-y-6">
          {/* Cambio de Contraseña */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Lock className="w-5 h-5 text-blue-600" />
                Cambiar Contraseña
              </CardTitle>
              <CardDescription>Actualiza tu contraseña regularmente para mantener tu cuenta segura.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full">Cambiar Contraseña</Button>
            </CardContent>
          </Card>

          {/* Verificación en dos pasos */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-blue-600" />
                Verificación en dos pasos
              </CardTitle>
              <CardDescription>Añade una capa extra de seguridad a tu cuenta.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">Activar / Desactivar</Button>
            </CardContent>
          </Card>

          {/* Dispositivos Conectados */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Smartphone className="w-5 h-5 text-blue-600" />
                Dispositivos Conectados
              </CardTitle>
              <CardDescription>Revisa los dispositivos que tienen acceso a tu cuenta.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">Gestionar Dispositivos</Button>
            </CardContent>
          </Card>

          {/* Historial de Actividad */}
          <Card className="border-blue-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Key className="w-5 h-5 text-blue-600" />
                Historial de Actividad
              </CardTitle>
              <CardDescription>Revisa los inicios de sesión y la actividad reciente de tu cuenta.</CardDescription>
            </CardHeader>
            <CardContent>
              <Button className="w-full" variant="outline">Ver Historial</Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Security;
