import ProfileDropdown from "./ProfileDropdown";
import { useTranslation } from "react-i18next";

import { Badge } from "@/components/ui/badge";
import { CheckCircle, AlertCircle } from "lucide-react";

interface HeaderProps {
  onNavigate: (view: string) => void;
  onOpenSupport: () => void;
  onLogout: () => void;
  userName: string;
  userPhotoUrl?: string;

  // 👇 NUEVO
  role?: "client" | "worker";
  verificationStatus?: "pending" | "verified";
}

const Header = ({
  onNavigate,
  onOpenSupport,
  onLogout,
  userName,
  userPhotoUrl,
  role,
  verificationStatus,
}: HeaderProps) => {
  const { t } = useTranslation();

  const isWorker = role === "worker";
  const status = verificationStatus ?? (isWorker ? "pending" : "verified");

  return (
    <header className="flex items-center justify-between p-4 bg-card/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <h1 className="text-2xl font-bold">{t("header.greeting", { name: userName })}</h1>

      <div className="flex items-center gap-3">
        {/* ✅ Chip de verificación (solo para worker) */}
        {isWorker && (
          <>
            {status === "verified" ? (
              <Badge className="flex items-center gap-2 bg-green-600 text-white">
                <CheckCircle className="w-4 h-4" />
                Cuenta verificada
              </Badge>
            ) : (
              <Badge variant="secondary" className="flex items-center gap-2 border border-amber-300 bg-amber-50 text-amber-900">
                <AlertCircle className="w-4 h-4" />
                Cuenta en revisión (DNI)
              </Badge>
            )}
          </>
        )}

        <ProfileDropdown
          onNavigate={onNavigate}
          onOpenSupport={onOpenSupport}
          onLogout={onLogout}
          userPhotoUrl={userPhotoUrl}
          userName={userName}
        />
      </div>
    </header>
  );
};

export default Header;
