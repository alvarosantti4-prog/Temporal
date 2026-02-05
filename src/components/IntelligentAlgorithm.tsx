
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Brain, Target, TrendingUp, Users, MapPin, Clock, Star, Zap } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserConfig {}

interface IntelligentAlgorithmProps {
  userType: 'worker' | 'client';
  userConfig?: UserConfig;
}

const IntelligentAlgorithm = ({ userType, userConfig }: IntelligentAlgorithmProps) => {
  const [algorithmSettings, setAlgorithmSettings] = useState({
    smartMatching: true,
    dynamicPricing: true,
    demandPrediction: true,
    routeOptimization: true
  });

  const matchingFactors = [
    {
      name: 'Proximidad Geográfica',
      weight: 35,
      description: 'Distancia entre cliente y especialista',
      icon: MapPin,
      color: 'text-blue-600'
    },
    {
      name: 'Especialización',
      weight: 30,
      description: 'Match entre habilidades y requerimientos',
      icon: Target,
      color: 'text-green-600'
    },
    {
      name: 'Calificaciones',
      weight: 20,
      description: 'Historial de calificaciones y reseñas',
      icon: Star,
      color: 'text-yellow-600'
    },
    {
      name: 'Disponibilidad',
      weight: 15,
      description: 'Horarios y disponibilidad inmediata',
      icon: Clock,
      color: 'text-purple-600'
    }
  ];

  const aiFeatures = [
    {
      title: 'Coincidencia Inteligente',
      description: 'Algoritmo que conecta automáticamente los mejores especialistas con cada trabajo',
      status: 'active',
      accuracy: '94%',
      icon: Brain
    },
    {
      title: 'Precios Dinámicos',
      description: 'Ajuste automático de precios basado en demanda, ubicación y urgencia',
      status: 'active', 
      accuracy: '87%',
      icon: TrendingUp
    },
    {
      title: 'Predicción de Demanda',
      description: 'Predicciones de cuándo y dónde habrá más demanda de servicios',
      status: 'active',
      accuracy: '91%',
      icon: Target
    },
    {
      title: 'Optimización de Rutas',
      description: 'Rutas optimizadas para especialistas que realizan múltiples trabajos',
      status: 'beta',
      accuracy: '89%',
      icon: MapPin
    }
  ];

  const insights = [
    {
      title: 'Horas Pico',
      value: '2:00 PM - 6:00 PM',
      trend: '+23%',
      description: 'Mayor demanda de servicios'
    },
    {
      title: 'Zona Caliente',
      value: 'Centro de la Ciudad',
      trend: '+45%',
      description: 'Área con más trabajos disponibles'
    },
    {
      title: 'Servicio Demandado',
      value: 'Plomería',
      trend: '+67%',
      description: 'Especialidad más solicitada hoy'
    },
    {
      title: 'Precio Promedio',
      value: '$85 USD',
      trend: '+12%',
      description: 'Tarifa promedio por trabajo'
    }
  ];

  return (
    <div className="space-y-6">
      <Card className="border-purple-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-purple-700">
            <Brain className="w-5 h-5" />
            Algoritmo Inteligente
          </CardTitle>
          <CardDescription>
            Inteligencia artificial que optimiza conexiones y mejora la experiencia
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Funciones de IA */}
          <div>
            <h3 className="font-semibold mb-4">Funciones de Inteligencia Artificial</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {aiFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <Card key={index} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <Icon className="w-6 h-6 text-purple-600 mt-1" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <h4 className="font-medium">{feature.title}</h4>
                            <Badge 
                              variant={feature.status === 'active' ? 'default' : 'secondary'}
                            >
                              {feature.status === 'active' ? 'Activo' : 'Beta'}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{feature.description}</p>
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-medium">Precisión:</span>
                            <Badge variant="outline" className="text-green-700">
                              {feature.accuracy}
                            </Badge>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Factores de Coincidencia */}
          <div>
            <h3 className="font-semibold mb-4">Factores de Coincidencia Inteligente</h3>
            <div className="space-y-3">
              {matchingFactors.map((factor, index) => {
                const Icon = factor.icon;
                return (
                  <Card key={index} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-4">
                        <Icon className={`w-5 h-5 ${factor.color}`} />
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-medium">{factor.name}</h4>
                            <span className="text-sm font-semibold">{factor.weight}%</span>
                          </div>
                          <p className="text-sm text-gray-600">{factor.description}</p>
                          <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                            <div 
                              className="bg-blue-600 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${factor.weight}%` }}
                            />
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Insights del Algoritmo */}
          <div>
            <h3 className="font-semibold mb-4">Insights en Tiempo Real</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {insights.map((insight, index) => (
                <Card key={index} className="border-blue-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-medium text-gray-900">{insight.title}</h4>
                        <p className="text-lg font-bold text-blue-600">{insight.value}</p>
                        <p className="text-sm text-gray-600">{insight.description}</p>
                      </div>
                      <div className="text-right">
                        <Badge variant="outline" className="text-green-700 border-green-300">
                          {insight.trend}
                        </Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Beneficios del Algoritmo */}
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
            <CardContent className="p-6">
              <div className="text-center">
                <Zap className="w-12 h-12 text-purple-600 mx-auto mb-4" />
                <h3 className="text-xl font-bold text-purple-800 mb-2">
                  Potenciado por Inteligencia Artificial
                </h3>
                <p className="text-purple-700 mb-4">
                  Nuestro algoritmo aprende continuamente para mejorar las conexiones y optimizar precios
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">3x</div>
                    <div className="text-purple-700">Más rápido encontrar trabajos</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">94%</div>
                    <div className="text-purple-700">Precisión en coincidencias</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">67%</div>
                    <div className="text-purple-700">Aumento en ganancias</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Configuración Personalizada */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle className="text-lg">Configuración Personalizada</CardTitle>
              <CardDescription>
                Ajusta cómo el algoritmo prioriza los trabajos para ti
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Priorizar trabajos cercanos</h4>
                  <p className="text-sm text-gray-600">Mostrar primero trabajos en un radio de 5km</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={true} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Trabajos mejor pagados primero</h4>
                  <p className="text-sm text-gray-600">Priorizar trabajos con mayor presupuesto</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={true} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <h4 className="font-medium">Solo mi especialidad</h4>
                  <p className="text-sm text-gray-600">Mostrar únicamente trabajos de mi área</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input type="checkbox" checked={false} className="sr-only peer" />
                  <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                </label>
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default IntelligentAlgorithm;
