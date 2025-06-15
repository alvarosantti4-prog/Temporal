
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { MapPin, Clock, DollarSign, Star, AlertCircle, User, Phone, MessageCircle, X } from "lucide-react";

interface Job {
  id: string;
  title: string;
  description: string;
  category: string;
  budget: number;
  currency: string;
  location: {
    address: string;
    latitude: number;
    longitude: number;
    distance: number;
  };
  client: {
    name: string;
    rating: number;
    photo?: string;
  };
  urgency: 'low' | 'medium' | 'high';
  postedAt: Date;
  estimatedDuration: string;
  requirements?: string[];
}

interface JobDetailsModalProps {
  job: Job;
  onClose: () => void;
  userConfig?: {
    language: string;
    country: string;
    currency: string;
    email: string;
    phone: string;
  };
}

const JobDetailsModal = ({ job, onClose, userConfig }: JobDetailsModalProps) => {
  const [showApplyConfirm, setShowApplyConfirm] = useState(false);

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-50 border-red-200';
      case 'medium': return 'text-orange-600 bg-orange-50 border-orange-200';
      default: return 'text-green-600 bg-green-50 border-green-200';
    }
  };

  const getUrgencyText = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'Urgente';
      case 'medium': return 'Moderado';  
      default: return 'Normal';
    }
  };

  const handleApplyJob = () => {
    console.log('Aplicando al trabajo:', job.id);
    // Aquí se implementaría la lógica para aplicar al trabajo
    setShowApplyConfirm(true);
    setTimeout(() => {
      setShowApplyConfirm(false);
      onClose();
    }, 2000);
  };

  const getLanguageText = () => {
    if (userConfig?.language === 'en') {
      return {
        applyJob: "Apply for Job",
        contact: "Contact Client",
        requirements: "Requirements",
        description: "Description",
        location: "Location",
        duration: "Estimated Duration",
        budget: "Budget",
        client: "Client",
        applying: "Applying...",
        applied: "Application sent successfully!"
      };
    } else {
      return {
        applyJob: "Aplicar al Trabajo",
        contact: "Contactar Cliente",
        requirements: "Requisitos",
        description: "Descripción",
        location: "Ubicación",
        duration: "Tiempo Estimado",
        budget: "Presupuesto",
        client: "Cliente",
        applying: "Aplicando...",
        applied: "¡Solicitud enviada exitosamente!"
      };
    }
  };

  const text = getLanguageText();

  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <DialogTitle className="text-xl font-bold">{job.title}</DialogTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-4 h-4" />
            </Button>
          </div>
        </DialogHeader>

        <div className="space-y-6">
          {/* Status and Budget */}
          <div className="flex justify-between items-center">
            <span className={`px-3 py-1 rounded-full text-sm font-medium border ${getUrgencyColor(job.urgency)}`}>
              {job.urgency === 'high' && <AlertCircle className="w-4 h-4 inline mr-1" />}
              {getUrgencyText(job.urgency)}
            </span>
            <div className="text-right">
              <div className="text-3xl font-bold text-green-600">
                {userConfig?.currency === 'COP' ? '$' : '$'}{job.budget.toLocaleString()}
              </div>
              <div className="text-sm text-gray-500">{userConfig?.currency || 'USD'}</div>
            </div>
          </div>

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{text.description}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-700 leading-relaxed">{job.description}</p>
            </CardContent>
          </Card>

          {/* Requirements */}
          {job.requirements && job.requirements.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">{text.requirements}</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="list-disc list-inside space-y-1">
                  {job.requirements.map((req, index) => (
                    <li key={index} className="text-gray-700">{req}</li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          )}

          {/* Job Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <MapPin className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">{text.location}</span>
                </div>
                <p className="text-gray-600">{job.location.address}</p>
                <p className="text-sm text-gray-500">{job.location.distance}km de distancia</p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-blue-600" />
                  <span className="font-medium">{text.duration}</span>
                </div>
                <p className="text-gray-600">{job.estimatedDuration}</p>
              </CardContent>
            </Card>
          </div>

          {/* Client Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">{text.client}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-200 rounded-full flex items-center justify-center">
                  {job.client.photo ? (
                    <img src={job.client.photo} alt={job.client.name} className="w-12 h-12 rounded-full" />
                  ) : (
                    <User className="w-6 h-6 text-gray-500" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-medium">{job.client.name}</h4>
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600">{job.client.rating} de calificación</span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <Button
              onClick={handleApplyJob}
              disabled={showApplyConfirm}
              className="flex-1 bg-green-600 hover:bg-green-700 text-lg py-6"
            >
              {showApplyConfirm ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                  {showApplyConfirm ? text.applied : text.applying}
                </div>
              ) : (
                text.applyJob
              )}
            </Button>
            <Button
              variant="outline"
              className="flex items-center gap-2 border-blue-600 text-blue-600 hover:bg-blue-50"
            >
              <MessageCircle className="w-4 h-4" />
              {text.contact}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default JobDetailsModal;
