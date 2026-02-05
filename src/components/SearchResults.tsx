import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { ArrowLeft, Filter, SortAsc } from "lucide-react";
import WorkerCard from './WorkerCard';
import PaymentModal from './PaymentModal';

interface Worker {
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
}

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserConfig {}

interface SearchResultsProps {
  onBack: () => void;
  searchQuery: string;
  userConfig: UserConfig;
}

const SearchResults = ({ onBack, searchQuery, userConfig }: SearchResultsProps) => {
  const [sortBy, setSortBy] = useState('rating');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [selectedWorker, setSelectedWorker] = useState<Worker | null>(null);

  // Datos de ejemplo - en una app real vendrían de la base de datos
  const sampleWorkers = [
    {
      id: '1',
      name: 'Carlos Rodríguez',
      specialty: 'Plomería',
      rating: 4.8,
      reviewCount: 24,
      hourlyRate: 35,
      distance: '2.1 km',
      description: 'Plomero con 8 años de experiencia. Especializado en reparaciones de urgencia y instalaciones nuevas.',
      phone: '+1-555-0123',
      availability: 'Disponible hoy',
      skills: ['Soldadura', 'Instalaciones', 'Emergencias 24/7']
    },
    {
      id: '2',
      name: 'María González',
      specialty: 'Plomería',
      rating: 4.9,
      reviewCount: 31,
      hourlyRate: 40,
      distance: '3.5 km',
      description: 'Especialista en plomería residencial y comercial. Siempre puntual y con garantía en todos mis trabajos.',
      phone: '+1-555-0124',
      availability: 'Disponible mañana',
      skills: ['Tuberías', 'Drenajes', 'Instalaciones sanitarias']
    },
    {
      id: '3',
      name: 'Dr. Luis Hernández',
      specialty: 'Medicina General',
      rating: 4.7,
      reviewCount: 89,
      hourlyRate: 80,
      distance: '1.8 km',
      description: 'Médico general con 15 años de experiencia. Consultas a domicilio para emergencias menores.',
      phone: '+1-555-0125',
      availability: 'Disponible para emergencias',
      skills: ['Urgencias menores', 'Consultas domiciliarias', 'Certificados médicos']
    }
  ];

  const handleContactWorker = (worker: Worker) => {
    // Simular contacto directo
    alert(`Contactando a ${worker.name} al ${worker.phone}`);
  };

  const handlePayWorker = (worker: Worker) => {
    setSelectedWorker(worker);
    setShowPaymentModal(true);
  };

  const sortedWorkers = [...sampleWorkers].sort((a, b) => {
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'price') return a.hourlyRate - b.hourlyRate;
    if (sortBy === 'distance') return parseFloat(a.distance) - parseFloat(b.distance);
    return 0;
  });

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Resultados para "{searchQuery}"
            </h1>
            <p className="text-gray-600">
              {sortedWorkers.length} profesionales encontrados cerca de ti
            </p>
          </div>
        </div>

        {/* Filtros y ordenamiento */}
        <div className="flex items-center justify-between mb-6 p-4 bg-white rounded-lg shadow-sm border">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            <div className="flex items-center gap-2">
              <SortAsc className="w-4 h-4 text-gray-600" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm border-0 bg-transparent focus:outline-none"
              >
                <option value="rating">Mejor calificación</option>
                <option value="price">Menor precio</option>
                <option value="distance">Más cercano</option>
              </select>
            </div>
          </div>
          <span className="text-sm text-gray-600">
            Ordenado por {sortBy === 'rating' ? 'calificación' : sortBy === 'price' ? 'precio' : 'distancia'}
          </span>
        </div>

        {/* Lista de trabajadores */}
        <div className="space-y-4">
          {sortedWorkers.map((worker) => (
            <WorkerCard
              key={worker.id}
              worker={worker}
              onContactWorker={handleContactWorker}
              onPayWorker={handlePayWorker}
              userConfig={userConfig}
            />
          ))}
        </div>

        {/* Modal de pago */}
        {showPaymentModal && selectedWorker && (
          <PaymentModal
            isOpen={showPaymentModal}
            onClose={() => setShowPaymentModal(false)}
            amount={selectedWorker.hourlyRate}
            serviceName={selectedWorker.specialty}
            workerName={selectedWorker.name}
          />
        )}
      </div>
    </div>
  );
};

export default SearchResults;
