// src/lib/temporalAuth.ts

export type TemporalUserConfig = {
  verificationStatus?: "pending" | "verified";
  profile?: {
    specialties?: string[];
    district?: string;
    phone?: string;
    bio?: string;
    available?: boolean;
  };
};

const KEY = "temporal_user_config";

/** Obtener config */
export function getTemporalUserConfig(): TemporalUserConfig | null {
  const raw = localStorage.getItem(KEY);
  if (!raw) return null;

  try {
    return JSON.parse(raw) as TemporalUserConfig;
  } catch {
    return null;
  }
}

/** Guardar config completa */
export function setTemporalUserConfig(cfg: TemporalUserConfig) {
  localStorage.setItem(KEY, JSON.stringify(cfg));
}

/** Actualizar parcialmente la config */
export function updateTemporalUserConfig(
  updater: (prev: TemporalUserConfig | null) => TemporalUserConfig
) {
  const prev = getTemporalUserConfig();
  const next = updater(prev);
  setTemporalUserConfig(next);
}

/** Helpers */
export function isWorkerPending(cfg: TemporalUserConfig | null) {
  return cfg?.verificationStatus === "pending";
}

export function isWorkerVerified(cfg: TemporalUserConfig | null) {
  return cfg?.verificationStatus === "verified";
}
