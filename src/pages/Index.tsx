import { useState, useEffect } from "react";
import WelcomeSection from "@/components/WelcomeSection";
import ServiceSearch from "@/components/ServiceSearch";
import WorkerProfile from "@/components/WorkerProfile";
import ClientProfile from "@/components/ClientProfile";
import ClientRequest from "@/components/ClientRequest";
import SearchResults from "@/components/SearchResults";
import JobFeed from "@/components/JobFeed";
import InitialSetup from "@/components/InitialSetup";
import Header from "@/components/Header";
import FeedbackModal from "@/components/FeedbackModal";
import History from "./History";
import Notifications from "./Notifications";
import Security from "./Security";
import Settings from "./Settings";
import Help from "./Help";
import { useNavigate } from "react-router-dom";

interface UserConfig {
  language: string;
  country: string;
  currency: string;
  email: string;
  phone: string;
  name: string;
  profilePictureUrl?: string;

  // ✅ NUEVO
  role: "client" | "worker";
  verificationStatus?: "pending" | "verified";
}

// Definir todos los tipos de vistas posibles
type View =
  | "setup"
  | "home"
  | "search"
  | "worker"
  | "client"
  | "clientProfile"
  | "results"
  | "jobFeed"
  | "history"
  | "notifications"
  | "security"
  | "settings"
  | "help";

const Index = () => {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState<View>("setup");
  const [searchQuery, setSearchQuery] = useState("");
  const [userConfig, setUserConfig] = useState<UserConfig | null>(null);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  useEffect(() => {
    const savedConfig = localStorage.getItem("temporal_user_config");
    if (savedConfig) {
      const config = JSON.parse(savedConfig) as Partial<UserConfig>;

const normalizedConfig: UserConfig = {
  language: config.language ?? "es",
  country: config.country ?? "PE",
  currency: config.currency ?? "PEN",
  email: config.email ?? "",
  phone: config.phone ?? "",
  name: config.name ?? "Usuario",
  profilePictureUrl: config.profilePictureUrl,

  // ✅ defaults nuevos
  role: (config.role as "client" | "worker") ?? "client",
  verificationStatus:
    config.role === "worker"
      ? ((config.verificationStatus as "pending" | "verified") ?? "pending")
      : undefined,
};

setUserConfig(normalizedConfig);
setCurrentView("home");

    }
  }, []);

  const persistConfig = (config: UserConfig) => {
    localStorage.setItem("temporal_user_config", JSON.stringify(config));
  };

  const handleSetupComplete = (config: UserConfig) => {
    setUserConfig(config);
    persistConfig(config);
    setCurrentView("home");
  };

  const handleSearchResults = (query: string) => {
    setSearchQuery(query);
    setCurrentView("results");
  };

  // ✅ IMPORTANTÍSIMO:
  // WorkerProfile/ClientProfile te mandan "parches" (Partial),
  // y tu función antes pedía UserConfig completo => eso puede romper cosas.
  const handleProfileSave = (patch: Partial<UserConfig>) => {
    setUserConfig((prev) => {
      const base: UserConfig =
        prev ??
        ({
          language: "es",
          country: "PE",
          currency: "PEN",
          email: "",
          phone: "",
          name: "Usuario",
        } as UserConfig);

      const next: UserConfig = { ...base, ...patch };
      persistConfig(next);
      return next;
    });
  };

  const handleLogout = () => {
    localStorage.removeItem("temporal_user_config");
    setUserConfig(null);
    setCurrentView("setup");
  };

  if (currentView === "setup") {
    return <InitialSetup onComplete={handleSetupComplete} />;
  }

  // ✅ Mensajito arriba a la derecha (tu cuadro rojo)
  const VerificationChip = () => {
    const status = userConfig?.verificationStatus;
    if (!status) return null;

    const isPending = status === "pending";
    return (
      <div className="fixed top-3 right-20 z-50">
        <div
          className={[
            "px-3 py-2 rounded-xl text-sm font-medium shadow-md border",
            isPending
              ? "bg-yellow-50 text-yellow-900 border-yellow-200"
              : "bg-green-50 text-green-900 border-green-200",
          ].join(" ")}
        >
          {isPending ? (
            <span>
              🟡 <b>Cuenta en revisión</b> (DNI)
            </span>
          ) : (
            <span>
              🟢 <b>Cuenta verificada</b>
            </span>
          )}
        </div>
      </div>
    );
  };

  const renderContent = () => {
    console.log("Current view to render:", currentView);

    switch (currentView) {
      case "search":
        return (
          <ServiceSearch
            onBack={() => setCurrentView("home")}
            onSwitchToWorker={() => setCurrentView("worker")}
            onSearchResults={handleSearchResults}
          />
        );

      case "worker":
        return (
          <WorkerProfile
            onBack={() => setCurrentView("home")}
            onSwitchToClient={() => setCurrentView("client")}
            onViewJobs={() => setCurrentView("jobFeed")}
            userConfig={userConfig}
            onSave={handleProfileSave}
          />
        );

      case "clientProfile":
        return (
          <ClientProfile
            onBack={() => setCurrentView("home")}
            userConfig={userConfig}
            onSave={handleProfileSave}
          />
        );

      case "client":
        return (
          <ClientRequest onBack={() => setCurrentView("home")} userConfig={userConfig} />
        );

      case "results":
        return (
          <SearchResults
            onBack={() => setCurrentView("client")}
            searchQuery={searchQuery}
            userConfig={userConfig}
          />
        );

      case "jobFeed":
        return <JobFeed onBack={() => setCurrentView("worker")} userConfig={userConfig} />;

      case "history":
        return <History onBack={() => setCurrentView("home")} />;

      case "notifications":
        return <Notifications onBack={() => setCurrentView("home")} />;

      case "security":
        return <Security onBack={() => setCurrentView("home")} />;

      case "settings":
        return <Settings onBack={() => setCurrentView("home")} />;

      case "help":
        return <Help onBack={() => setCurrentView("home")} />;

      default:
        return <WelcomeSection onNavigate={setCurrentView} userConfig={userConfig} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header
  onNavigate={setCurrentView}
  onOpenSupport={() => setIsSupportModalOpen(true)}
  onLogout={handleLogout}
  userName={userConfig?.name || "Usuario"}
  userPhotoUrl={userConfig?.profilePictureUrl}

  // 👇 AGREGA ESTO
  role={userConfig?.role}
  verificationStatus={userConfig?.verificationStatus}
/>


      {/* ✅ Badge de verificación arriba a la derecha */}
      <VerificationChip />

      <button
        onClick={() => navigate("/auth")}
        className="fixed bottom-6 right-6 z-50 px-4 py-2 rounded-xl bg-purple-600 text-white shadow-lg"
      >
        Ir a Auth
      </button>

      <main className="p-4">{renderContent()}</main>

      <FeedbackModal isOpen={isSupportModalOpen} onOpenChange={setIsSupportModalOpen} />
    </div>
  );
};

export default Index;
