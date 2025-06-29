
import { useState, useEffect } from 'react';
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

interface UserConfig {
  language: string;
  country: string;
  currency: string;
  email: string;
  phone: string;
  name: string;
}

// Definir todos los tipos de vistas posibles
type View = 'setup' | 'home' | 'search' | 'worker' | 'client' | 'clientProfile' | 'results' | 'jobFeed' | 'history' | 'notifications' | 'security' | 'settings' | 'help';

const Index = () => {
  const [currentView, setCurrentView] = useState<View>('setup');
  const [searchQuery, setSearchQuery] = useState('');
  const [userConfig, setUserConfig] = useState<UserConfig | null>(null);
  const [isSupportModalOpen, setIsSupportModalOpen] = useState(false);

  useEffect(() => {
    const savedConfig = localStorage.getItem('temporal_user_config');
    if (savedConfig) {
      const config = JSON.parse(savedConfig);
      setUserConfig(config);
      setCurrentView('home');
    }
  }, []);

  const handleSetupComplete = (config: UserConfig) => {
    setUserConfig(config);
    setCurrentView('home');
  };

  const handleSearchResults = (query: string) => {
    setSearchQuery(query);
    setCurrentView('results');
  };

  if (currentView === 'setup') {
    return <InitialSetup onComplete={handleSetupComplete} />;
  }

  const renderContent = () => {
    console.log("Current view to render:", currentView);
    switch (currentView) {
      case 'search':
        return <ServiceSearch onBack={() => setCurrentView('home')} onSwitchToWorker={() => setCurrentView('worker')} onSearchResults={handleSearchResults} />;
      case 'worker':
        return <WorkerProfile onBack={() => setCurrentView('home')} onSwitchToClient={() => setCurrentView('client')} onViewJobs={() => setCurrentView('jobFeed')} userConfig={userConfig} />;
      case 'clientProfile':
        return <UserProfile onBack={() => setCurrentView('home')} userConfig={userConfig} />;
      case 'client':
        return <ClientRequest onBack={() => setCurrentView('home')} userConfig={userConfig} />;
      case 'results':
        return <SearchResults onBack={() => setCurrentView('client')} searchQuery={searchQuery} userConfig={userConfig} />;
      case 'jobFeed':
        return <JobFeed onBack={() => setCurrentView('worker')} userConfig={userConfig} />;
      case 'history':
        return <History onBack={() => setCurrentView('home')} />;
      case 'notifications':
        return <Notifications onBack={() => setCurrentView('home')} />;
      case 'security':
        return <Security onBack={() => setCurrentView('home')} />;
      case 'settings':
        return <Settings onBack={() => setCurrentView('home')} />;
      case 'help':
        return <Help onBack={() => setCurrentView('home')} />;
      default:
        return <WelcomeSection onNavigate={setCurrentView} userConfig={userConfig} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Header onNavigate={setCurrentView} onOpenSupport={() => setIsSupportModalOpen(true)} userName={userConfig?.name || "Usuario"} />
      <main className="p-4">
        {renderContent()}
      </main>
      
      <FeedbackModal isOpen={isSupportModalOpen} onOpenChange={setIsSupportModalOpen} />
    </div>
  );
};

export default Index;
