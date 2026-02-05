
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, MapPin, RefreshCw, Filter, Star, DollarSign, CheckCircle } from "lucide-react";
import JobCard from './JobCard';
import JobDetailsModal from './JobDetailsModal';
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

interface UserConfig {
  currency?: string;
}

interface JobFeedProps {
  onBack: () => void;
  userConfig: UserConfig;
}

const JobFeed = ({ onBack, userConfig }: JobFeedProps) => {
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { latitude, longitude, error: locationError, loading: locationLoading, getCurrentLocation, hasLocation } = useGeolocation();

  useEffect(() => {
    loadJobs();
  }, []);

  const loadJobs = async () => {
    setLoading(true);
    setError(null);

    // Simulate API call
    setTimeout(() => {
      const mockJobs: Job[] = [
        {
          id: '1',
          title: 'Plomero Urgente',
          description: 'Se necesita plomero para reparar fuga de agua en baño principal. Urgente!',
          category: 'Plomeria',
          budget: 50,
          currency: 'USD',
          location: {
            address: 'Av. Principal 123',
            latitude: -12.04318,
            longitude: -77.02824,
            distance: 2.5
          },
          client: {
            name: 'Juan Perez',
            rating: 4.5,
            photo: 'https://randomuser.me/api/portraits/men/1.jpg'
          },
          urgency: 'high',
          postedAt: new Date(Date.now() - 3600000), // Hace 1 hora
          estimatedDuration: '2-3 horas',
          requirements: ['Herramientas basicas de plomeria']
        },
        {
          id: '2',
          title: 'Electricista para Cortocircuito',
          description: 'Cortocircuito en la cocina, necesito un electricista que pueda solucionarlo lo antes posible.',
          category: 'Electricidad',
          budget: 75,
          currency: 'USD',
          location: {
            address: 'Calle Secundaria 456',
            latitude: -12.05000,
            longitude: -77.03000,
            distance: 1.8
          },
          client: {
            name: 'Maria Rodriguez',
            rating: 4.8,
            photo: 'https://randomuser.me/api/portraits/women/2.jpg'
          },
          urgency: 'medium',
          postedAt: new Date(Date.now() - 86400000), // Hace 1 dia
          estimatedDuration: '4-5 horas',
          requirements: ['Conocimiento en sistemas electricos', 'Herramientas de electricista']
        },
        {
          id: '3',
          title: 'Carpintero para Reparación de Mueble',
          description: 'Necesito un carpintero para reparar una mesa de madera antigua. Se requiere experiencia en restauracion.',
          category: 'Carpinteria',
          budget: 60,
          currency: 'USD',
          location: {
            address: 'Jiron Terciario 789',
            latitude: -12.06000,
            longitude: -77.04000,
            distance: 3.2
          },
          client: {
            name: 'Carlos Gomez',
            rating: 4.2,
            photo: 'https://randomuser.me/api/portraits/men/3.jpg'
          },
          urgency: 'low',
          postedAt: new Date(Date.now() - 259200000), // Hace 3 dias
          estimatedDuration: '6-8 horas',
          requirements: ['Herramientas de carpinteria', 'Experiencia en restauracion']
        }
      ];
      setJobs(mockJobs);
      setLoading(false);
    }, 1500);
  };

  const refreshJobs = () => {
    loadJobs();
  };

  const openModal = (job: Job) => {
    setSelectedJob(job);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
  };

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
              <h1 className="text-3xl font-bold text-gray-900">Trabajos Disponibles</h1>
              <p className="text-gray-600">Encuentra trabajos cerca de ti</p>
            </div>
          </div>
          <Button 
            onClick={refreshJobs}
            disabled={loading}
            variant="outline"
            className="flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
            Actualizar
          </Button>
        </div>

        {/* Filters */}
        <Card className="mb-6">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="text-gray-600">
                <MapPin className="w-4 h-4 inline mr-1" />
                {hasLocation ? `Cerca de tu ubicación` : 'Ubicación no disponible'}
              </div>
              <Button variant="outline" size="sm" className="flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filtrar
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4 flex items-center gap-4">
              <DollarSign className="w-6 h-6 text-blue-600" />
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">
                  {userConfig?.currency === 'COP' ? '$' : '$'}
                  {jobs.reduce((acc, job) => acc + job.budget, 0).toLocaleString()}
                </CardTitle>
                <CardDescription className="text-gray-600">Total en trabajos</CardDescription>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4 flex items-center gap-4">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">{jobs.length}</CardTitle>
                <CardDescription className="text-gray-600">Trabajos disponibles</CardDescription>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-yellow-50 border-yellow-200">
            <CardContent className="p-4 flex items-center gap-4">
              <Star className="w-6 h-6 text-yellow-600" />
              <div>
                <CardTitle className="text-xl font-bold text-gray-900">4.8</CardTitle>
                <CardDescription className="text-gray-600">Calificación promedio</CardDescription>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Job List */}
        {loading ? (
          <div className="text-center text-gray-500">Cargando trabajos...</div>
        ) : error ? (
          <div className="text-center text-red-500">Error: {error}</div>
        ) : jobs.length === 0 ? (
          <div className="text-center text-gray-500">No hay trabajos disponibles en este momento.</div>
        ) : (
          <div className="space-y-4">
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} onSelect={() => openModal(job)} currency={userConfig?.currency || 'USD'} />
            ))}
          </div>
        )}

        {/* Job Details Modal */}
        {selectedJob && (
          <JobDetailsModal 
            job={selectedJob} 
            onClose={closeModal} 
            userConfig={userConfig}
          />
        )}
      </div>
    </div>
  );
};

export default JobFeed;
