
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Search, Star, Users } from "lucide-react";
import WelcomeSection from "@/components/WelcomeSection";
import ServiceSearch from "@/components/ServiceSearch";
import WorkerProfile from "@/components/WorkerProfile";
import ClientRequest from "@/components/ClientRequest";

const Index = () => {
  const [currentView, setCurrentView] = useState<'home' | 'search' | 'worker' | 'client'>('home');

  const renderContent = () => {
    switch (currentView) {
      case 'search':
        return <ServiceSearch onBack={() => setCurrentView('home')} />;
      case 'worker':
        return <WorkerProfile onBack={() => setCurrentView('home')} />;
      case 'client':
        return <ClientRequest onBack={() => setCurrentView('home')} />;
      default:
        return <WelcomeSection onNavigate={setCurrentView} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {renderContent()}
    </div>
  );
};

export default Index;
