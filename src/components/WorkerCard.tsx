
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, MapPin, Phone, DollarSign } from "lucide-react";
import ContactModal from './ContactModal';

interface UserConfig {
  currency?: string;
}

interface WorkerCardProps {
  worker: {
    id: string;
    name: string;
    specialty: string;
    rating: number;
    reviewCount: number;
    hourlyRate: number;
    distance: string;
    description: string;
    phone: string;
    availability: string;
    skills: string[];
  };
  onContactWorker: (worker: WorkerCardProps['worker']) => void;
  onPayWorker: (worker: WorkerCardProps['worker']) => void;
  userConfig?: UserConfig;
}

const WorkerCard = ({ worker, onContactWorker, onPayWorker, userConfig }: WorkerCardProps) => {
  const [showContactModal, setShowContactModal] = useState(false);

  const getCurrencySymbol = () => {
    const symbols: {[key: string]: string} = {
      'PEN': 'S/',
      'USD': '$',
      'EUR': '€',
      'COP': '$',
      'MXN': '$',
      'ARS': '$'
    };
    return symbols[userConfig?.currency] || '$';
  };

  const handleDirectContact = () => {
    setShowContactModal(true);
  };

  return (
    <>
      <Card className="hover:shadow-lg transition-shadow">
        <CardHeader>
          <div className="flex justify-between items-start">
            <div>
              <CardTitle className="text-xl">{worker.name}</CardTitle>
              <CardDescription className="text-lg font-medium text-blue-600">
                {worker.specialty}
              </CardDescription>
            </div>
            <div className="text-right">
              <div className="flex items-center gap-1 text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="font-semibold">{worker.rating}</span>
                <span className="text-gray-500 text-sm">({worker.reviewCount})</span>
              </div>
              <div className="flex items-center gap-1 text-gray-600 text-sm mt-1">
                <MapPin className="w-3 h-3" />
                <span>{worker.distance}</span>
              </div>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-4">
          <p className="text-gray-700">{worker.description}</p>
          
          {worker.skills.length > 0 && (
            <div className="flex flex-wrap gap-1">
              {worker.skills.slice(0, 3).map((skill, index) => (
                <span key={index} className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                  {skill}
                </span>
              ))}
              {worker.skills.length > 3 && (
                <span className="bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
                  +{worker.skills.length - 3} más
                </span>
              )}
            </div>
          )}
          
          <div className="flex items-center justify-between pt-2 border-t">
            <div>
              <div className="flex items-center gap-1 text-green-600 font-semibold">
                <DollarSign className="w-4 h-4" />
                <span>{getCurrencySymbol()}{worker.hourlyRate}/hora</span>
              </div>
              <p className="text-sm text-gray-600">{worker.availability}</p>
            </div>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm"
                onClick={handleDirectContact}
                className="flex items-center gap-1"
              >
                <Phone className="w-3 h-3" />
                Contactar
              </Button>
              <Button 
                size="sm"
                onClick={() => onPayWorker(worker)}
                className="bg-blue-600 hover:bg-blue-700"
              >
                Contratar
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <ContactModal 
        isOpen={showContactModal}
        onClose={() => setShowContactModal(false)}
        worker={worker}
        userConfig={userConfig}
      />
    </>
  );
};

export default WorkerCard;
