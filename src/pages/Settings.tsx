
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  onBack: () => void;
}

const Settings = ({ onBack }: PlaceholderPageProps) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Configuración</h1>
      <p className="mb-4">Aquí podrás ajustar las preferencias de tu cuenta y de la aplicación.</p>
      <Button onClick={onBack}>Volver al Inicio</Button>
    </div>
  );
};

export default Settings;
