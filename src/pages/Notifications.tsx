
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  onBack: () => void;
}

const Notifications = ({ onBack }: PlaceholderPageProps) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Notificaciones</h1>
      <p className="mb-4">Aquí aparecerán todas tus notificaciones, como solicitudes de servicio, mensajes y actualizaciones.</p>
      <Button onClick={onBack}>Volver al Inicio</Button>
    </div>
  );
};

export default Notifications;
