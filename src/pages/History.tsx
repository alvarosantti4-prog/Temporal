
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  onBack: () => void;
}

const History = ({ onBack }: PlaceholderPageProps) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Historial de Solicitudes</h1>
      <p className="mb-4">Aquí verás el historial de todos los servicios que has solicitado o completado.</p>
      <Button onClick={onBack}>Volver al Inicio</Button>
    </div>
  );
};

export default History;
