// src/routes/RequireVerifiedWorker.tsx
import { Navigate, useLocation } from "react-router-dom";
import { useTemporalUser } from "@/hooks/useTemporalUser";
import { isWorkerPending } from "@/lib/temporalAuth";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
};

export function RequireVerifiedWorker({ children }: Props) {
  const { config } = useTemporalUser();
  const location = useLocation();

  // Si no hay config, deja que tu app maneje auth como ya lo tengas
  if (!config) return <>{children}</>;

  const pending = isWorkerPending(config);

  // Permite entrar a la verificación aunque esté pending
  const isVerificationRoute = location.pathname.startsWith(
    "/worker/verification"
  );

  if (pending && !isVerificationRoute) {
    return (
      <Navigate
        to="/worker/verification"
        replace
        state={{ from: location.pathname }}
      />
    );
  }

  return <>{children}</>;
}

