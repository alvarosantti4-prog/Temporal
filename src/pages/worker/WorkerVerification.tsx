import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

import { supabase } from "@/lib/supabaseClient";

type Uploads = {
  dniFront?: File;
  dniBack?: File;
  selfie?: File;
};

export default function WorkerVerification() {
  const navigate = useNavigate();

  const [fullName, setFullName] = useState("");
  const [dni, setDni] = useState("");

  const [uploads, setUploads] = useState<Uploads>({});
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    async function loadProfile() {
      const { data } = await supabase.auth.getUser();
      if (!data.user) return;

      const { data: profile } = await supabase
        .from("profiles")
        .select("full_name")
        .eq("id", data.user.id)
        .single();

      if (profile?.full_name) {
        setFullName(profile.full_name);
      }
    }

    loadProfile();
  }, []);

  async function uploadFile(userId: string, file: File, label: string) {
    const path = `${userId}/${label}-${Date.now()}`;
    const { error } = await supabase.storage
      .from("verification-docs")
      .upload(path, file);

    if (error) throw error;

    return path;
  }

  async function handleSubmit() {
    setError("");

    if (!fullName.trim()) {
      setError("Ingresa tu nombre completo.");
      return;
    }

    if (!/^\d{8}$/.test(dni.trim())) {
      setError("El DNI debe tener 8 dígitos.");
      return;
    }

    if (!uploads.dniFront || !uploads.dniBack || !uploads.selfie) {
      setError("Debes subir DNI (frente, reverso) y selfie.");
      return;
    }

    setLoading(true);

    try {
      const { data } = await supabase.auth.getUser();
      if (!data.user) throw new Error("No autenticado.");

      const userId = data.user.id;

      // 1️⃣ Subir archivos a Storage
      const dniFrontPath = await uploadFile(userId, uploads.dniFront, "dni-front");
      const dniBackPath = await uploadFile(userId, uploads.dniBack, "dni-back");
      const selfiePath = await uploadFile(userId, uploads.selfie, "selfie");

      // 2️⃣ Crear solicitud de verificación
      const { error: insertError } = await supabase
        .from("verification_requests")
        .insert({
          worker_id: userId,
          dni_number: dni.trim(),
          dni_front_path: dniFrontPath,
          dni_back_path: dniBackPath,
          selfie_path: selfiePath,
          status: "pending",
        });

      if (insertError) throw insertError;

      setDone(true);
    } catch (e: any) {
      setError(e.message || "Error al enviar verificación.");
    } finally {
      setLoading(false);
    }
  }

  if (done) {
    return (
      <div className="mx-auto max-w-xl p-6">
        <Alert>
          <AlertTitle>Verificación enviada ✅</AlertTitle>
          <AlertDescription>
            Tu información fue enviada correctamente.  
            Estará en revisión por un administrador.
          </AlertDescription>
        </Alert>

        <Button className="mt-4 w-full" onClick={() => navigate("/worker")}>
          Volver al inicio
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Verificación de identidad</CardTitle>
          <CardDescription>
            Sube tu DNI y una selfie para validar tu cuenta.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          <div>
            <Label>Nombre completo</Label>
            <Input
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="mt-2"
            />
          </div>

          <div>
            <Label>DNI (8 dígitos)</Label>
            <Input
              value={dni}
              onChange={(e) => setDni(e.target.value.replace(/\D/g, "").slice(0, 8))}
              className="mt-2"
            />
          </div>

          <div>
            <Label>DNI – Frente</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setUploads((u) => ({ ...u, dniFront: e.target.files?.[0] }))
              }
              className="mt-2"
            />
          </div>

          <div>
            <Label>DNI – Reverso</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setUploads((u) => ({ ...u, dniBack: e.target.files?.[0] }))
              }
              className="mt-2"
            />
          </div>

          <div>
            <Label>Selfie</Label>
            <Input
              type="file"
              accept="image/*"
              onChange={(e) =>
                setUploads((u) => ({ ...u, selfie: e.target.files?.[0] }))
              }
              className="mt-2"
            />
          </div>

          {error && (
            <div className="text-sm border border-red-200 bg-red-50 text-red-700 rounded-md p-3">
              {error}
            </div>
          )}

          <Button onClick={handleSubmit} disabled={loading} className="w-full">
            {loading ? "Enviando…" : "Enviar verificación"}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

