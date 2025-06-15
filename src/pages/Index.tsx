
import { useState } from 'react';
import WelcomeSection from "@/components/WelcomeSection";
import ServiceSearch from "@/components/ServiceSearch";
import WorkerProfile from "@/components/WorkerProfile";
import ClientRequest from "@/components/ClientRequest";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'search' | 'worker' | 'client'>('home');

  const renderContent = () => {
    switch (currentView) {
      case 'search':
        return (
          <ServiceSearch 
            onBack={() => setCurrentView('home')} 
            onSwitchToWorker={() => setCurrentView('worker')}
          />
        );
      case 'worker':
        return (
          <WorkerProfile 
            onBack={() => setCurrentView('home')} 
            onSwitchToClient={() => setCurrentView('search')}
          />
        );
      case 'client':
        return <ClientRequest onBack={() => setCurrentView('home')} />;
      default:
        return <WelcomeSection onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-100">
      {renderContent()}
    </div>
  );
};

export default Index;
