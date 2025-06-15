
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MapPin, Clock, DollarSign, Filter, Refresh } from "lucide-react";
import JobCard from "@/components/JobCard";
import JobDetailsModal from "@/components/JobDetailsModal";
import { useGeolocation } from "@/hooks/useGeolocation";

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

interface JobFeedProps {
  onBack: () => void;
  userConfig?: {
    language: string;
    country: string;
    currency: string;
    email: string;
    phone: string;
  };
}

const JobFeed = ({ onBack, userConfig }: JobFeedProps) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [filter, setFilter] = useState('all');
  const [loading, setLoading] = useState(false);
  const { latitude, longitude, getCurrentLocation, hasLocation } = useGeolocation();

  // Simular trabajos disponibles
  const mockJobs: Job[] = [
    {
      id: '1',
      title: 'Reparación de tubería en cocina',
      description: 'Se necesita un plomero para reparar una fuga en la tubería de la cocina. Trabajo urgente.',
      category: 'plomería',
      budget: 150,
      currency: userConfig?.currency || 'USD',
      location: {
        address: 'Calle 45 #23-67, Bogotá',
        latitude: 4.6097,
        longitude: -74.0817,
        distance: 2.3
      },
      client: {
        name: 'María González',
        rating: 4.8,
        photo: null
      },
      urgency: 'high',
      postedAt: new Date(),
      estimatedDuration: '2-3 horas'
    },
    {
      id: '2',
      title: 'Instalación eléctrica para oficina',
      description: 'Se requiere electricista certificado para instalación de puntos eléctricos en oficina nueva.',
      category: 'electricidad',
      budget: 300,
      currency: userConfig?.currency || 'USD',
      location: {
        address: 'Zona Rosa, Bogotá',
        latitude: 4.6629,
        longitude: -74.0645,
        distance: 5.1
      },
      client: {
        name: 'Carlos Mendoza',
        rating: 4.5
      },
      urgency: 'medium',
      postedAt: new Date(Date.now() - 3600000),
      estimatedDuration: '1 día',
      requirements: ['Certificación eléctrica', 'Experiencia en oficinas']
    },
    {
      id: '3',
      title: 'Soldadura de portón metálico',
      description: 'Reparar soldadura de portón principal que se dañó. Material disponible.',
      category: 'soldadura',
      budget: 80,
      currency: userConfig?.currency || 'USD',
      location: {
        address: 'Barrio Chapinero, Bogotá',
        latitude: 4.6533,
        longitude: -74.0636,
        distance: 1.8
      },
      client: {
        name: 'Ana Pérez',
        rating: 4.9
      },
      urgency: 'medium',
      postedAt: new Date(Date.now() - 7200000),
      estimatedDuration: '3-4 horas'
    }
  ];

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    // Simular carga de trabajos
    setTimeout(() => {
      setJobs(mockJobs);
      setLoading(false);
    }, 1000);
  };

  const filteredJobs = jobs.filter(job => {
    if (filter === 'all') return true;
    if (filter === 'nearby') return job.location.distance <= 5;
    if (filter === 'urgent') return job.urgency === 'high';
    return job.category === filter;
  });

  const getUrgencyColor = (urgency: string) => {
    switch (urgency) {
      case 'high': return 'text-red-600 bg-red-50';
      case 'medium': return 'text-orange-600 bg-orange-50';
      default: return 'text-green-600 bg-green-50';
    }
  };

  const getLanguageText = () => {
    if (userConfig?.language === 'en') {
      return {
        title: "Available Jobs",
        subtitle: "Find work opportunities near you",
        filters: {
          all: "All",
          nearby: "Nearby",
          urgent: "Urgent",
          plumbing: "Plumbing",
          electrical: "Electrical",
          welding: "Welding"
        },
        noJobs: "No jobs available at the moment",
        refresh: "Refresh",
        location: "Enable location to see jobs near you"
      };
    } else {
      return {
        title: "Trabajos Disponibles",
        subtitle: "Encuentra oportunidades de trabajo cerca de ti",
        filters: {
          all: "Todos",
          nearby: "Cercanos",
          urgent: "Urgentes",
          plumbing: "Plomería",
          electrical: "Electricidad",
          welding: "Soldadura"
        },
        noJobs: "No hay trabajos disponibles en este momento",
        refresh: "Actualizar",
        location: "Activa la ubicación para ver trabajos cerca"
      };
    }
  };

  const text = getLanguageText();

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon" onClick={onBack}>
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">{text.title}</h1>
              <p className="text-gray-600">{text.subtitle}</p>
            </div>
          </div>
          <Button 
            onClick={loadJobs}
            disabled={loading}
            className="flex items-center gap-2"
          >
            <Refresh className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            {text.refresh}
          </Button>
        </div>

        {/* Location Status */}
        {!hasLocation && (
          <Card className="mb-6 border-yellow-200 bg-yellow-50">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-yellow-600" />
                  <p className="text-yellow-800">{text.location}</p>
                </div>
                <Button 
                  variant="outline" 
                  onClick={getCurrentLocation}
                  className="border-yellow-600 text-yellow-600 hover:bg-yellow-100"
                >
                  Activar Ubicación
                </Button>
              </div>
            </CardContent>
          </Card>
        )}

        {/* Filters */}
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.entries(text.filters).map(([key, label]) => (
            <Button
              key={key}
              variant={filter === key ? "default" : "outline"}
              onClick={() => setFilter(key)}
              className="text-sm"
            >
              {label}
            </Button>
          ))}
        </div>

        {/* Jobs List */}
        <div className="space-y-4">
          {loading ? (
            <div className="flex justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredJobs.length > 0 ? (
            filteredJobs.map((job) => (
              <JobCard
                key={job.id}
                job={job}
                onSelect={() => setSelectedJob(job)}
                currency={userConfig?.currency || 'USD'}
              />
            ))
          ) : (
            <Card>
              <CardContent className="p-12 text-center">
                <p className="text-gray-500">{text.noJobs}</p>
              </CardContent>
            </Card>
          )}
        </div>
      </div>

      {/* Job Details Modal */}
      {selectedJob && (
        <JobDetailsModal
          job={selectedJob}
          onClose={() => setSelectedJob(null)}
          userConfig={userConfig}
        />
      )}
    </div>
  );
};

export default JobFeed;
