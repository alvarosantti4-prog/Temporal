
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Calendar, CheckCircle, XCircle, Clock, Info } from "lucide-react";

interface HistoryProps {
  onBack: () => void;
}

const History = ({ onBack }: HistoryProps) => {
  // Datos de ejemplo para el historial de solicitudes
  const requests = [
    {
      id: "REQ001",
      service: "Reparación de fontanería",
      date: "2024-06-20",
      status: "Completado",
      description: "Fuga en el lavabo del baño.",
      amount: "$50.00",
    },
    {
      id: "REQ002",
      service: "Instalación eléctrica",
      date: "2024-06-22",
      status: "Pendiente",
      description: "Instalación de nuevas tomas de corriente en la sala.",
      amount: "$120.00",
    },
    {
      id: "REQ003",
      service: "Limpieza profunda",
      date: "2024-06-25",
      status: "Cancelado",
      description: "Limpieza general de apartamento de 2 habitaciones.",
      amount: "$80.00",
    },
    {
      id: "REQ004",
      service: "Mantenimiento de jardín",
      date: "2024-06-28",
      status: "En progreso",
      description: "Poda de arbustos y corte de césped.",
      amount: "$60.00",
    },
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "Completado":
        return <CheckCircle className="w-5 h-5 text-green-500" />;
      case "Pendiente":
        return <Clock className="w-5 h-5 text-yellow-500" />;
      case "Cancelado":
        return <XCircle className="w-5 h-5 text-red-500" />;
      case "En progreso":
        return <Info className="w-5 h-5 text-blue-500" />;
      default:
        return null;
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Historial de Solicitudes</h1>
            <p className="text-gray-600">Revisa el estado y los detalles de tus servicios pasados y actuales.</p>
          </div>
        </div>

        <div className="space-y-4">
          {requests.length === 0 ? (
            <p className="text-center text-gray-500">No tienes solicitudes en tu historial.</p>
          ) : (
            requests.map((request) => (
              <Card key={request.id} className="border-blue-200">
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-lg font-medium">{request.service}</CardTitle>
                  <div className="flex items-center space-x-2">
                    {getStatusIcon(request.status)}
                    <span className="text-sm text-gray-600">{request.status}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-500 flex items-center gap-1 mb-2">
                    <Calendar className="w-4 h-4" />
                    {request.date}
                  </p>
                  <p className="text-gray-700 mb-2">{request.description}</p>
                  <p className="text-lg font-semibold text-blue-700">{request.amount}</p>
                  <Button variant="outline" className="mt-4 w-full">Ver Detalles</Button>
                </CardContent>
              </Card>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default History;
