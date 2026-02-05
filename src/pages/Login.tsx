import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

import { supabase } from "@/lib/supabaseClient";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin() {
    if (loading) return;

    setError("");

    if (!email.trim() || !password) {
      setError("Ingresa tu correo y contraseña.");
      return;
    }

    setLoading(true);

    try {
      // 1️⃣ Login real con Supabase Auth
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authError) {
        setError(authError.message);
        return;
      }

      if (!data.user) {
        setError("No se pudo iniciar sesión.");
        return;
      }

      const userId = data.user.id;

      // 2️⃣ Obtener perfil desde la tabla profiles
      const { data: profile, error: profileError } = await supabase
        .from("profiles")
        .select("role")
        .eq("id", userId)
        .single();

      if (profileError || !profile) {
        setError("No se pudo obtener el perfil del usuario.");
        return;
      }

      // 3️⃣ Redirección según rol
      if (profile.role === "admin") {
        navigate("/admin");
      } else if (profile.role === "worker") {
        navigate("/worker");
      } else {
        navigate("/");
      }

    } catch (e: any) {
      setError(e?.message || "Error al iniciar sesión.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4 py-10">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-3xl font-extrabold">
            Iniciar sesión
          </CardTitle>
          <CardDescription>
            Ingresa tu correo y contraseña
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-4">
          <div>
            <Label>Correo electrónico</Label>
            <Input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="tu@email.com"
              className="mt-2"
              disabled={loading}
            />
          </div>

          <div>
            <Label>Contraseña</Label>
            <Input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="********"
              className="mt-2"
              disabled={loading}
            />
          </div>

          {error && (
            <div className="text-sm border border-red-200 bg-red-50 text-red-700 rounded-md p-3">
              {error}
            </div>
          )}

          <Button
            className="w-full"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Ingresando…" : "Entrar"}
          </Button>

          <div className="text-center text-sm">
            <button
              type="button"
              onClick={() => navigate("/auth")}
              className="text-muted-foreground hover:underline"
              disabled={loading}
            >
              Volver
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

