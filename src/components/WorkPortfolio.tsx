
import { useState, useRef } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Plus, X, Image } from "lucide-react";

interface WorkSample {
  id: string;
  image: string;
  title: string;
  description: string;
}

interface WorkPortfolioProps {
  samples: WorkSample[];
  onSamplesChange: (samples: WorkSample[]) => void;
}

const WorkPortfolio = ({ samples, onSamplesChange }: WorkPortfolioProps) => {
  const [newSample, setNewSample] = useState({ title: '', description: '', image: '' });
  const [isAdding, setIsAdding] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const maxSamples = 5; // Gratis para todos - límite razonable

  const handleImageSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert('La imagen debe ser menor a 5MB');
        return;
      }

      if (!file.type.startsWith('image/')) {
        alert('Solo se permiten archivos de imagen');
        return;
      }

      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setNewSample(prev => ({ ...prev, image: result }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddSample = () => {
    if (newSample.image && newSample.title.trim()) {
      const sample: WorkSample = {
        id: Date.now().toString(),
        ...newSample
      };
      
      onSamplesChange([...samples, sample]);
      setNewSample({ title: '', description: '', image: '' });
      setIsAdding(false);
      
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleRemoveSample = (id: string) => {
    onSamplesChange(samples.filter(sample => sample.id !== id));
  };

  const canAddMore = samples.length < maxSamples;

  return (
    <Card className="border-amber-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Image className="w-5 h-5 text-amber-600" />
          Portfolio de Trabajos
        </CardTitle>
        <CardDescription>
          Muestra ejemplos de tu trabajo para generar más confianza (máximo {maxSamples} imágenes - gratis para todos)
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Muestras existentes */}
        {samples.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {samples.map((sample) => (
              <div key={sample.id} className="relative bg-white border rounded-lg overflow-hidden">
                <div className="aspect-video relative">
                  <img 
                    src={sample.image} 
                    alt={sample.title}
                    className="w-full h-full object-cover"
                  />
                  <Button
                    size="icon"
                    variant="destructive"
                    className="absolute top-2 right-2 w-6 h-6 rounded-full"
                    onClick={() => handleRemoveSample(sample.id)}
                  >
                    <X className="w-3 h-3" />
                  </Button>
                </div>
                <div className="p-3">
                  <h4 className="font-medium text-sm">{sample.title}</h4>
                  {sample.description && (
                    <p className="text-xs text-gray-600 mt-1">{sample.description}</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Agregar nueva muestra */}
        {canAddMore && (
          <>
            {!isAdding ? (
              <Button 
                variant="outline" 
                onClick={() => setIsAdding(true)}
                className="w-full border-dashed border-amber-300 text-amber-700 hover:bg-amber-50"
              >
                <Plus className="w-4 h-4 mr-2" />
                Agregar ejemplo de trabajo
              </Button>
            ) : (
              <div className="space-y-4 p-4 bg-amber-50 rounded-lg border border-amber-200">
                <div>
                  <label className="block text-sm font-medium mb-2">Imagen del trabajo *</label>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageSelect}
                    className="hidden"
                  />
                  
                  {newSample.image ? (
                    <div className="relative">
                      <img 
                        src={newSample.image} 
                        alt="Preview"
                        className="w-full h-32 object-cover rounded border"
                      />
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => fileInputRef.current?.click()}
                        className="absolute bottom-2 right-2"
                      >
                        Cambiar
                      </Button>
                    </div>
                  ) : (
                    <Button 
                      variant="outline"
                      onClick={() => fileInputRef.current?.click()}
                      className="w-full h-32 border-dashed"
                    >
                      <Image className="w-6 h-6 mb-2" />
                      Seleccionar imagen
                    </Button>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Título del trabajo *</label>
                  <Input
                    placeholder="Ej: Soldadura de estructura metálica"
                    value={newSample.title}
                    onChange={(e) => setNewSample(prev => ({ ...prev, title: e.target.value }))}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Descripción (opcional)</label>
                  <Textarea
                    placeholder="Ej: Soldadura de barandas para balcón, trabajo realizado en 2 días..."
                    value={newSample.description}
                    onChange={(e) => setNewSample(prev => ({ ...prev, description: e.target.value }))}
                    className="min-h-[80px]"
                  />
                </div>

                <div className="flex gap-2">
                  <Button 
                    onClick={handleAddSample}
                    disabled={!newSample.image || !newSample.title.trim()}
                    className="bg-amber-600 hover:bg-amber-700"
                  >
                    Agregar
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => {
                      setIsAdding(false);
                      setNewSample({ title: '', description: '', image: '' });
                      if (fileInputRef.current) {
                        fileInputRef.current.value = '';
                      }
                    }}
                  >
                    Cancelar
                  </Button>
                </div>
              </div>
            )}
          </>
        )}

        {!canAddMore && (
          <div className="text-center p-4 bg-amber-50 rounded-lg border border-amber-200">
            <p className="text-sm text-amber-700 mb-2">
              ¡Has alcanzado el límite de {maxSamples} imágenes!
            </p>
            <p className="text-xs text-amber-600">
              Este límite nos ayuda a mantener perfiles organizados y fáciles de navegar
            </p>
          </div>
        )}

        {samples.length === 0 && (
          <div className="text-center p-6 bg-gray-50 rounded-lg border border-gray-200">
            <Image className="w-12 h-12 text-gray-400 mx-auto mb-3" />
            <p className="text-sm text-gray-600 mb-2">
              Aún no tienes ejemplos de trabajo
            </p>
            <p className="text-xs text-gray-500">
              Agregar fotos de trabajos completados genera 3x más confianza con los clientes
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default WorkPortfolio;
