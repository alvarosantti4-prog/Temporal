import { useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { supabase } from "@/lib/supabaseClient";

type UserRole = "client" | "worker";
type Sex = "" | "Masculino" | "Femenino" | "Otro" | "Prefiero no decirlo";

export default function Signup() {
  const navigate = useNavigate();
  useTranslation();

  const [role, setRole] = useState<UserRole>("client");

  const [names, setNames] = useState("");
  const [lastNames, setLastNames] = useState("");
  const [sex, setSex] = useState<Sex>("");

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [dni, setDni] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const isWorker = role === "worker";

  const canSubmit = useMemo(() => {
    if (!names.trim()) return false;
    if (!lastNames.trim()) return false;
    if (!email.trim()) return false;
    if (!phone.trim()) return false;
    if (!password) return false;
    if (password !== confirmPassword) return false;
    return true;
  }, [names, lastNames, email, phone, password, confirmPassword]);

  async function handleSubmit() {
    setError("");

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    if (isWorker && dni.trim() && !/^\d{8}$/.test(dni.trim())) {
      setError("El DNI debe tener 8 dígitos.");
      return;
    }

    setLoading(true);

    try {
      const fullName = `${names.trim()} ${lastNames.trim()}`.trim();

      // ✅ 1) Crear usuario en Supabase Auth + mandar metadata para el TRIGGER
      const { data, error } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            role,                  // client | worker
            full_name: fullName,   // lo usa el trigger
            phone: phone.trim(),   // lo usa el trigger
            sex,                   // lo usa el trigger
            dni: isWorker ? (dni.trim() || null) : null, // opcional
          },
        },
      });

      if (error) throw error;

      // ✅ IMPORTANTE:
      // Si tu proyecto tiene "Email confirmation" ON, data.session puede ser null.
      // IGUAL el usuario se crea y el trigger también crea el profile.
      // Lo correcto es enviarlo a login.
      const session = data.session;

      if (!session) {
        // No hay sesión (confirmación por email o settings)
        navigate("/auth/login");
        return;
      }

      // ✅ Si SÍ hay sesión, redirigimos directo según rol
      if (role === "worker") {
        navigate("/worker/verification");
      } else {
        navigate("/");
      }
    } catch (err: any) {
      setError(err?.message || "Error al crear la cuenta.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-2xl">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-extrabold">
            Bienvenido a <span className="text-purple-600">TEMPORAL</span>
          </CardTitle>
          <CardDescription>Crea tu cuenta para empezar</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Rol */}
          <div className="space-y-2">
            <Label>¿Qué rol tendrás?</Label>
            <div className="grid grid-cols-2 gap-3">
              <Button
                type="button"
                variant={role === "client" ? "default" : "outline"}
                onClick={() => setRole("client")}
              >
                Soy Cliente
              </Button>
              <Button
                type="button"
                variant={role === "worker" ? "default" : "outline"}
                onClick={() => setRole("worker")}
              >
                Soy Trabajador
              </Button>
            </div>

            {isWorker && (
              <p className="text-sm text-muted-foreground">
                Los trabajadores quedan <b>EN REVISIÓN</b> hasta verificar identidad.
              </p>
            )}
          </div>

          {/* Nombres */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Nombres</Label>
              <Input value={names} onChange={(e) => setNames(e.target.value)} className="mt-2" />
            </div>

            <div>
              <Label>Apellidos</Label>
              <Input value={lastNames} onChange={(e) => setLastNames(e.target.value)} className="mt-2" />
            </div>
          </div>

          {/* Sexo */}
          <div>
            <Label>Sexo</Label>
            <select
              value={sex}
              onChange={(e) => setSex(e.target.value as Sex)}
              className="mt-2 w-full px-3 py-2 border border-input rounded-md bg-background"
            >
              <option value="">Selecciona</option>
              <option value="Masculino">Masculino</option>
              <option value="Femenino">Femenino</option>
              <option value="Otro">Otro</option>
              <option value="Prefiero no decirlo">Prefiero no decirlo</option>
            </select>
          </div>

          {/* Email / Phone */}
          <div className="space-y-4">
            <div>
              <Label>Email</Label>
              <Input value={email} onChange={(e) => setEmail(e.target.value)} className="mt-2" />
            </div>

            <div>
              <Label>WhatsApp</Label>
              <Input value={phone} onChange={(e) => setPhone(e.target.value)} className="mt-2" />
            </div>
          </div>

          {/* Password */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label>Contraseña</Label>
              <Input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2"
              />
            </div>

            <div>
              <Label>Confirmar contraseña</Label>
              <Input
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-2"
              />
            </div>
          </div>

          {/* Worker extra */}
          {isWorker && (
            <div className="space-y-2">
              <Label>DNI (opcional)</Label>
              <Input
                value={dni}
                onChange={(e) => setDni(e.target.value)}
                placeholder="8 dígitos"
              />
            </div>
          )}

          {error && (
            <div className="text-sm border border-red-200 bg-red-50 text-red-700 rounded-md p-3">
              {error}
            </div>
          )}

          <Button onClick={handleSubmit} disabled={!canSubmit || loading} className="w-full">
            {loading ? "Creando cuenta…" : `Crear cuenta (${role})`}
          </Button>

          <div className="text-center text-sm">
            ¿Ya tienes cuenta?{" "}
            <button
              type="button"
              onClick={() => navigate("/auth/login")}
              className="text-purple-600 hover:underline"
            >
              Iniciar sesión
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
