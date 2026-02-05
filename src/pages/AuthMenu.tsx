import { useNavigate } from "react-router-dom";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function AuthMenu() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center">
      <h1 className="mb-6 text-5xl font-extrabold tracking-tight text-purple-600">
        TEMPORAL
      </h1>

      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Bienvenido</CardTitle>
          <CardDescription>
            Elige una opción para continuar
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <Button
            className="w-full"
            onClick={() => navigate("/auth/signup")}
          >
            Crear cuenta
          </Button>

          <Button
            variant="outline"
            className="w-full"
            onClick={() => navigate("/auth/login")}
          >
            Iniciar sesión
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}


