
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Camera, Upload, CheckCircle, Star, Award } from "lucide-react";

interface BeforeAfterPhotosProps {
  jobId?: string;
  userType: 'worker' | 'client';
}

const BeforeAfterPhotos = ({ jobId, userType }: BeforeAfterPhotosProps) => {
  const [beforePhotos, setBeforePhotos] = useState<string[]>([]);
  const [afterPhotos, setAfterPhotos] = useState<string[]>([]);
  const [isUploading, setIsUploading] = useState(false);

  const mockBeforeAfter = [
    {
      id: '1',
      service: 'Reparación de plomería',
      before: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?w=300&h=200&fit=crop',
      after: 'https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?w=300&h=200&fit=crop',
      description: 'Reparación completa de tubería dañada',
      rating: 5,
      client: 'María González'
    },
    {
      id: '2',
      service: 'Pintura de habitación',
      before: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      after: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=300&h=200&fit=crop',
      description: 'Cambio completo de color y acabado',
      rating: 5,
      client: 'Carlos Ruiz'
    }
  ];

  const handlePhotoUpload = (type: 'before' | 'after', event: React.ChangeEvent<HTMLInputElement>) => {
    const files = event.target.files;
    if (!files) return;

    setIsUploading(true);
    
    // Simular subida de archivos
    setTimeout(() => {
      const newPhotos = Array.from(files).map((file) => URL.createObjectURL(file));
      
      if (type === 'before') {
        setBeforePhotos(prev => [...prev, ...newPhotos]);
      } else {
        setAfterPhotos(prev => [...prev, ...newPhotos]);
      }
      
      setIsUploading(false);
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <Card className="border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Camera className="w-5 h-5" />
            Fotos Antes y Después
          </CardTitle>
          <CardDescription>
            Muestra la calidad de tu trabajo con fotos comparativas
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {userType === 'worker' && (
            <div>
              <h3 className="font-semibold mb-4">Subir Fotos del Trabajo</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Fotos Antes */}
                <div>
                  <h4 className="font-medium mb-3">Fotos ANTES</h4>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                    <Camera className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-3">
                      Sube fotos del estado inicial
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload('before', e)}
                      className="hidden"
                      id="before-photos"
                    />
                    <Button
                      variant="outline"
                      onClick={() => document.getElementById('before-photos')?.click()}
                      disabled={isUploading}
                      className="flex items-center gap-2"
                    >
                      <Upload className="w-4 h-4" />
                      {isUploading ? 'Subiendo...' : 'Seleccionar Fotos'}
                    </Button>
                  </div>
                  
                  {beforePhotos.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {beforePhotos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Antes ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  )}
                </div>

                {/* Fotos Después */}
                <div>
                  <h4 className="font-medium mb-3">Fotos DESPUÉS</h4>
                  <div className="border-2 border-dashed border-green-300 rounded-lg p-6 text-center">
                    <CheckCircle className="w-8 h-8 text-green-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-3">
                      Sube fotos del trabajo terminado
                    </p>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={(e) => handlePhotoUpload('after', e)}
                      className="hidden"
                      id="after-photos"
                    />
                    <Button
                      variant="outline"
                      onClick={() => document.getElementById('after-photos')?.click()}
                      disabled={isUploading}
                      className="flex items-center gap-2 border-green-600 text-green-600"
                    >
                      <Upload className="w-4 h-4" />
                      {isUploading ? 'Subiendo...' : 'Seleccionar Fotos'}
                    </Button>
                  </div>
                  
                  {afterPhotos.length > 0 && (
                    <div className="mt-3 grid grid-cols-2 gap-2">
                      {afterPhotos.map((photo, index) => (
                        <img
                          key={index}
                          src={photo}
                          alt={`Después ${index + 1}`}
                          className="w-full h-24 object-cover rounded-lg"
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <Card className="bg-blue-50 border-blue-200">
                <CardContent className="p-4">
                  <h4 className="font-semibold text-blue-800 mb-2">💡 Consejos para Mejores Fotos</h4>
                  <ul className="text-sm text-blue-700 space-y-1">
                    <li>• Toma fotos con buena iluminación</li>
                    <li>• Incluye diferentes ángulos del trabajo</li>
                    <li>• Muestra el progreso paso a paso</li>
                    <li>• Las fotos aumentan tu credibilidad un 300%</li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          )}

          {/* Galería de Trabajos Anteriores */}
          <div>
            <h3 className="font-semibold mb-4">Trabajos Anteriores</h3>
            <div className="space-y-4">
              {mockBeforeAfter.map((work) => (
                <Card key={work.id} className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex flex-col md:flex-row gap-4">
                      <div className="flex-1">
                        <h4 className="font-medium mb-2">{work.service}</h4>
                        <p className="text-sm text-gray-600 mb-3">{work.description}</p>
                        <div className="flex items-center gap-2 mb-2">
                          <div className="flex">
                            {[...Array(work.rating)].map((_, i) => (
                              <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            ))}
                          </div>
                          <span className="text-sm text-gray-600">por {work.client}</span>
                        </div>
                      </div>
                      
                      <div className="flex gap-4">
                        <div className="text-center">
                          <p className="text-xs font-medium text-gray-500 mb-1">ANTES</p>
                          <img
                            src={work.before}
                            alt="Antes"
                            className="w-24 h-24 object-cover rounded-lg"
                          />
                        </div>
                        <div className="text-center">
                          <p className="text-xs font-medium text-gray-500 mb-1">DESPUÉS</p>
                          <img
                            src={work.after}
                            alt="Después"
                            className="w-24 h-24 object-cover rounded-lg border-2 border-green-400"
                          />
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Beneficios */}
          <Card className="bg-green-50 border-green-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Award className="w-6 h-6 text-green-600" />
                <div>
                  <h4 className="font-semibold text-green-800">Beneficios de las Fotos Antes/Después</h4>
                  <p className="text-sm text-green-700">
                    • Aumenta tu credibilidad • Genera más confianza • Mejores calificaciones • Más trabajos
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default BeforeAfterPhotos;
