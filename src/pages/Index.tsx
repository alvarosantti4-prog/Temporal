
import { useState } from 'react';
import WelcomeSection from "@/components/WelcomeSection";
import ServiceSearch from "@/components/ServiceSearch";
import WorkerProfile from "@/components/WorkerProfile";
import ClientRequest from "@/components/ClientRequest";
import SearchResults from "@/components/SearchResults";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'search' | 'worker' | 'client' | 'results'>('home');
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchResults = (query: string) => {
    setSearchQuery(query);
    setCurrentView('results');
  };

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
            onSwitchToClient={() => setCurrentView('search')}
          />
        );
      case 'client':
        return <ClientRequest onBack={() => setCurrentView('home')} />;
      case 'results':
        return (
          <SearchResults 
            onBack={() => setCurrentView('client')} 
            searchQuery={searchQuery}
          />
        );
      default:
        return <WelcomeSection onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {renderContent()}
    </div>
  );
};

export default Index;
