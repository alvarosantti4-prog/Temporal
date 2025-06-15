
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, DollarSign, Star, AlertCircle } from "lucide-react";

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

interface JobCardProps {
  job: Job;
  onSelect: () => void;
  currency: string;
}

const JobCard = ({ job, onSelect, currency }: JobCardProps) => {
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

  const getTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 60) {
      return `hace ${diffInMinutes}m`;
    } else if (diffInMinutes < 1440) {
      return `hace ${Math.floor(diffInMinutes / 60)}h`;
    } else {
      return `hace ${Math.floor(diffInMinutes / 1440)}d`;
    }
  };

  return (
    <Card className="hover:shadow-lg transition-shadow cursor-pointer border-l-4 border-l-blue-500">
      <CardContent className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <h3 className="text-lg font-semibold text-gray-900">{job.title}</h3>
              <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getUrgencyColor(job.urgency)}`}>
                {job.urgency === 'high' && <AlertCircle className="w-3 h-3 inline mr-1" />}
                {getUrgencyText(job.urgency)}
              </span>
            </div>
            <p className="text-gray-600 mb-3 line-clamp-2">{job.description}</p>
          </div>
          <div className="text-right ml-4">
            <div className="text-2xl font-bold text-green-600">
              {currency === 'COP' ? '$' : '$'}{job.budget.toLocaleString()}
            </div>
            <div className="text-sm text-gray-500">{currency}</div>
          </div>
        </div>

        <div className="flex flex-wrap gap-4 text-sm text-gray-600 mb-4">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{job.location.distance}km • {job.location.address}</span>
          </div>
          <div className="flex items-center gap-1">
            <Clock className="w-4 h-4" />
            <span>{job.estimatedDuration}</span>
          </div>
        </div>

        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
              {job.client.photo ? (
                <img src={job.client.photo} alt={job.client.name} className="w-8 h-8 rounded-full" />
              ) : (
                <span className="text-sm font-medium">{job.client.name.charAt(0)}</span>
              )}
            </div>
            <div>
              <p className="text-sm font-medium">{job.client.name}</p>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                <span className="text-xs text-gray-600">{job.client.rating}</span>
              </div>
            </div>
            <span className="text-xs text-gray-500">{getTimeAgo(job.postedAt)}</span>
          </div>
          
          <Button onClick={onSelect} className="bg-blue-600 hover:bg-blue-700">
            Ver Detalles
          </Button>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCard;
