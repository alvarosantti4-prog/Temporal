
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  onBack: () => void;
}

const Security = ({ onBack }: PlaceholderPageProps) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Seguridad</h1>
      <p className="mb-4">Aquí podrás gestionar la seguridad de tu cuenta, como cambiar tu contraseña o activar la verificación en dos pasos.</p>
      <Button onClick={onBack}>Volver al Inicio</Button>
    </div>
  );
};

export default Security;
