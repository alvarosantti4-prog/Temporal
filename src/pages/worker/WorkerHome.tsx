import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { Separator } from "@/components/ui/separator";

import { supabase } from "@/lib/supabaseClient";

type VerificationStatus = "none" | "pending" | "approved" | "rejected";

export default function WorkerHome() {
  const navigate = useNavigate();

  const [status, setStatus] = useState<VerificationStatus>("none");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadStatus() {
      try {
        const { data: userData } = await supabase.auth.getUser();

        if (!userData.user) {
          setStatus("none");
          return;
        }

        const { data, error } = await supabase
          .from("verification_requests")
          .select("status")
          .eq("worker_id", userData.user.id)
          .order("created_at", { ascending: false })
          .limit(1)
          .maybeSingle();

        if (error) throw error;

        if (!data) {
          setStatus("none");
        } else {
          setStatus(data.status as VerificationStatus);
        }
      } catch {
        setError("No se pudo cargar el estado de verificación.");
      } finally {
        setLoading(false);
      }
    }

    loadStatus();
  }, []);

  if (loading) {
    return (
      <div className="mx-auto max-w-2xl p-8 text-center text-muted-foreground">
        Cargando estado de tu cuenta…
      </div>
    );
  }

  const badgeVariant =
    status === "approved" ? "default" : "secondary";

  const statusText =
    status === "approved"
      ? "Cuenta verificada"
      : status === "pending"
      ? "Cuenta en revisión"
      : status === "rejected"
      ? "Verificación rechazada"
      : "Sin verificación";

  return (
    <div className="mx-auto max-w-2xl p-4 md:p-8">
      <Card>
        <CardHeader>
          <div className="flex items-start justify-between gap-3">
            <div>
              <CardTitle className="text-2xl">Inicio Worker</CardTitle>
              <CardDescription>
                Tu panel principal para empezar a trabajar.
              </CardDescription>
            </div>
            <Badge variant={badgeVariant}>{statusText}</Badge>
          </div>
        </CardHeader>

        <CardContent className="space-y-5">
          {error && (
            <Alert variant="destructive">
              <AlertTitle>Error</AlertTitle>
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          {status === "pending" && (
            <Alert>
              <AlertTitle>Cuenta en revisión</AlertTitle>
              <AlertDescription>
                Estamos revisando tu verificación. Te avisaremos cuando sea aprobada.
              </AlertDescription>
            </Alert>
          )}

          {status === "approved" && (
            <Alert>
              <AlertTitle>Todo listo ✅</AlertTitle>
              <AlertDescription>
                Tu cuenta está verificada. Ya puedes aceptar trabajos.
              </AlertDescription>
            </Alert>
          )}

          {status === "rejected" && (
            <Alert variant="destructive">
              <AlertTitle>Verificación rechazada</AlertTitle>
              <AlertDescription>
                Tu verificación fue rechazada. Vuelve a intentarlo.
              </AlertDescription>
            </Alert>
          )}

          {status === "none" && (
            <Alert>
              <AlertTitle>Verificación pendiente</AlertTitle>
              <AlertDescription>
                Aún no has enviado tu verificación de identidad.
              </AlertDescription>
            </Alert>
          )}

          <div className="rounded-md border p-4">
            <p className="text-sm text-muted-foreground">Siguiente paso</p>

            {(status === "none" || status === "pending" || status === "rejected") && (
              <>
                <p className="mt-1 font-medium">Completar verificación de DNI</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Sube DNI y selfie para que revisemos tu cuenta.
                </p>
                <Button
                  className="mt-3"
                  onClick={() => navigate("/worker/verification")}
                >
                  Ir a verificación
                </Button>
              </>
            )}

            {status === "approved" && (
              <>
                <p className="mt-1 font-medium">Completar tu perfil</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  Agrega especialidades, zona y teléfono.
                </p>
                <Button
                  className="mt-3"
                  onClick={() => navigate("/worker/profile")}
                >
                  Ir a mi perfil
                </Button>
              </>
            )}
          </div>

          <Separator />

          <div className="grid gap-2 sm:grid-cols-2">
            <Button
              variant="outline"
              onClick={() => navigate("/worker/verification")}
            >
              Ver verificación
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate("/worker/profile")}
              disabled={status !== "approved"}
            >
              Ir al perfil
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
