
import { Button } from "@/components/ui/button";

interface PlaceholderPageProps {
  onBack: () => void;
}

const Help = ({ onBack }: PlaceholderPageProps) => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Centro de Ayuda</h1>
      <p className="mb-4">Aquí encontrarás respuestas a preguntas frecuentes y guías sobre cómo usar la aplicación.</p>
      <Button onClick={onBack}>Volver al Inicio</Button>
    </div>
  );
};

export default Help;
