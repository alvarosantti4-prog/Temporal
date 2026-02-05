import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";

import { WORKER_SPECIALTIES, WorkerSpecialty } from "@/lib/workerSpecialties";
import {
  getTemporalUserConfig,
  updateTemporalUserConfig,
} from "@/lib/temporalAuth";



type WorkerProfileData = {
  specialties: WorkerSpecialty[];
  district: string;
  phone: string;
  bio: string;
  available: boolean;
};

const KEY = "temporal_worker_profile";

function loadProfile(): WorkerProfileData {
  try {
    const raw = localStorage.getItem(KEY);
    if (raw) return JSON.parse(raw) as WorkerProfileData;
  } catch {}
  return { specialties: [], district: "", phone: "", bio: "", available: false };
}

function saveProfile(data: WorkerProfileData) {
  localStorage.setItem(KEY, JSON.stringify(data));
}

export default function WorkerProfile() {
  const navigate = useNavigate();
  const cfg = useMemo(() => getTemporalUserConfig(), []);
  const pending = isWorkerPending(cfg);

  const [form, setForm] = useState<WorkerProfileData>(() => loadProfile());
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    if (!savedMsg) return;
    const t = window.setTimeout(() => setSavedMsg(null), 2000);
    return () => window.clearTimeout(t);
  }, [savedMsg]);

  function toggleSpecialty(s: WorkerSpecialty) {
    const exists = form.specialties.includes(s);
    const next = exists
      ? form.specialties.filter((x) => x !== s)
      : [...form.specialties, s];
    setForm({ ...form, specialties: next });
  }

  function onSave() {
    saveProfile(form);
    setSavedMsg("Perfil guardado ✅");
  }

  const canSave =
    form.specialties.length > 0 &&
    form.district.trim().length >= 2 &&
    /^\d{7,15}$/.test(form.phone.replace(/\D/g, "")) &&
    form.bio.trim().length >= 10;

  return (
    <div className="mx-auto max-w-3xl p-4 md:p-8">
      <Card>
        <CardHeader>
          <CardTitle className="text-2xl">Perfil del Worker</CardTitle>
          <CardDescription>
            Elige tus especialidades y completa tu información. Esto se usa para asignarte trabajos.
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-5">
          {pending && (
            <Alert>
              <AlertTitle>Cuenta en revisión</AlertTitle>
              <AlertDescription>
                Puedes completar tu perfil, pero no podrás buscar/aceptar trabajos hasta estar verificado.
              </AlertDescription>
            </Alert>
          )}

          {savedMsg && (
            <Alert>
              <AlertTitle>{savedMsg}</AlertTitle>
              <AlertDescription>Guardado en localStorage (TEMPORAL).</AlertDescription>
            </Alert>
          )}

          {/* Disponibilidad */}
          <div className="flex items-center justify-between gap-4 rounded-md border p-4">
            <div>
              <p className="font-medium">Disponible para trabajar</p>
              <p className="text-sm text-muted-foreground">
                Actívalo cuando quieras recibir trabajos.
              </p>
            </div>
            <Switch
              checked={form.available}
              onCheckedChange={(v) => setForm({ ...form, available: v })}
            />
          </div>

          <Separator />

          {/* Especialidades (multi-select) */}
          <div className="space-y-2">
            <Label className="text-base">Especialidades (elige varias)</Label>
            <p className="text-sm text-muted-foreground">
              Seleccionadas: <b>{form.specialties.length}</b>
            </p>

            <div className="grid gap-2 sm:grid-cols-2 md:grid-cols-3">
              {WORKER_SPECIALTIES.map((s) => {
                const checked = form.specialties.includes(s);
                return (
                  <label
                    key={s}
                    className={`flex cursor-pointer items-center gap-2 rounded-md border p-2 text-sm ${
                      checked ? "bg-muted" : ""
                    }`}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      onChange={() => toggleSpecialty(s)}
                    />
                    <span>{s}</span>
                  </label>
                );
              })}
            </div>
          </div>

          <Separator />

          {/* Datos básicos */}
          <div className="grid gap-4 md:grid-cols-2">
            <div className="grid gap-2">
              <Label>Distrito / Zona</Label>
              <Input
                value={form.district}
                onChange={(e) => setForm({ ...form, district: e.target.value })}
                placeholder="Ej: Los Olivos"
              />
            </div>

            <div className="grid gap-2">
              <Label>Teléfono</Label>
              <Input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="Ej: 999888777"
                inputMode="tel"
              />
              <p className="text-xs text-muted-foreground">
                Solo números (7 a 15 dígitos).
              </p>
            </div>
          </div>

          <div className="grid gap-2">
            <Label>Descripción corta</Label>
            <Textarea
              value={form.bio}
              onChange={(e) => setForm({ ...form, bio: e.target.value })}
              placeholder="Ej: Técnico con 5 años de experiencia en refrigeración y aire acondicionado..."
              rows={4}
            />
            <p className="text-xs text-muted-foreground">
              Mínimo 10 caracteres.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row sm:justify-end">
            <Button variant="outline" onClick={() => navigate("/worker")}>
              Volver
            </Button>

            <Button onClick={onSave} disabled={!canSave}>
              Guardar perfil
            </Button>
          </div>

          {!canSave && (
            <p className="text-sm text-muted-foreground">
              Para guardar: selecciona al menos 1 especialidad, escribe distrito, teléfono válido y una descripción.
            </p>
          )}

          <Separator />

          {/* DEV */}
          <div className="flex flex-col gap-2 sm:flex-row sm:justify-between">
            <Button
              variant="ghost"
              onClick={() => {
                localStorage.removeItem(KEY);
                setForm({ specialties: [], district: "", phone: "", bio: "", available: false });
              }}
            >
              Limpiar perfil
            </Button>

            <Button
              variant="secondary"
              onClick={() => {
                updateTemporalUserConfig({ verificationStatus: "verified" });
                navigate("/worker");
              }}
            >
              (DEV) Marcar como verificado
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
