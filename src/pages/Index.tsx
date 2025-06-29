
import { useState, useEffect } from 'react';
import WelcomeSection from "@/components/WelcomeSection";
import ServiceSearch from "@/components/ServiceSearch";
import WorkerProfile from "@/components/WorkerProfile";
import ClientProfile from "@/components/ClientProfile";
import ClientRequest from "@/components/ClientRequest";
import SearchResults from "@/components/SearchResults";
import JobFeed from "@/components/JobFeed";
import InitialSetup from "@/components/InitialSetup";
import FloatingFeedbackButton from "@/components/FloatingFeedbackButton";
import Header from "@/components/Header";

interface UserConfig {
  language: string;
  country: string;
  currency: string;
  email: string;
  phone: string;
}

const Index = () => {
  const [currentView, setCurrentView] = useState<'setup' | 'home' | 'search' | 'worker' | 'client' | 'clientProfile' | 'results' | 'jobFeed'>('setup');
  const [searchQuery, setSearchQuery] = useState('');
  const [userConfig, setUserConfig] = useState<UserConfig | null>(null);

  useEffect(() => {
    // Verificar si ya hay configuración guardada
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
    switch (currentView) {
      case 'search':
        return (
          <ServiceSearch 
            onBack={() => setCurrentView('home')} 
            onSwitchToWorker={() => setCurrentView('worker')}
            onSearchResults={handleSearchResults}
          />
        );
      case 'worker':
        return (
          <WorkerProfile 
            onBack={() => setCurrentView('home')} 
            onSwitchToClient={() => setCurrentView('client')}
            onViewJobs={() => setCurrentView('jobFeed')}
            userConfig={userConfig}
          />
        );
      case 'clientProfile':
        return (
          <ClientProfile 
            onBack={() => setCurrentView('home')} 
            userConfig={userConfig}
          />
        );
      case 'client':
        return (
          <ClientRequest 
            onBack={() => setCurrentView('home')} 
            userConfig={userConfig}
          />
        );
      case 'results':
        return (
          <SearchResults 
            onBack={() => setCurrentView('client')} 
            searchQuery={searchQuery}
            userConfig={userConfig}
          />
        );
      case 'jobFeed':
        return (
          <JobFeed 
            onBack={() => setCurrentView('worker')} 
            userConfig={userConfig}
          />
        );
      default:
        return <WelcomeSection onNavigate={setCurrentView} userConfig={userConfig} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      <Header />
      <main className="p-4">
        {renderContent()}
      </main>
      
      {/* Botón de feedback flotante - solo se muestra después del setup */}
      <FloatingFeedbackButton />
    </div>
  );
};

export default Index;
