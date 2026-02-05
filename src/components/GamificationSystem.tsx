
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Trophy, Star, Target, Award, Gift, Zap, Crown, Medal, CheckCircle, Flame } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserConfig {}

interface GamificationSystemProps {
  userType: 'worker' | 'client';
  userConfig?: UserConfig;
}

const GamificationSystem = ({ userType, userConfig }: GamificationSystemProps) => {
  const [userStats, setUserStats] = useState({
    level: 8,
    xp: 2850,
    xpToNext: 3000,
    streak: 15,
    totalJobs: 47,
    satisfaction: 4.8,
    badges: 12
  });

  const levels = [
    { name: 'Novato', minXP: 0, color: 'text-gray-600', benefits: ['Acceso básico'] },
    { name: 'Aprendiz', minXP: 500, color: 'text-blue-600', benefits: ['Soporte prioritario'] },
    { name: 'Competente', minXP: 1500, color: 'text-green-600', benefits: ['Trabajos premium'] },
    { name: 'Experto', minXP: 3000, color: 'text-purple-600', benefits: ['Comisión reducida'] },
    { name: 'Maestro', minXP: 5000, color: 'text-orange-600', benefits: ['Verificación gratuita'] },
    { name: 'Leyenda', minXP: 10000, color: 'text-red-600', benefits: ['Acceso VIP'] }
  ];

  const badges = [
    {
      id: 'first_job',
      name: 'Primer Trabajo',
      description: 'Completaste tu primer trabajo',
      icon: Target,
      earned: true,
      rarity: 'common'
    },
    {
      id: 'perfect_rating',
      name: 'Cinco Estrellas',
      description: '10 trabajos consecutivos con 5 estrellas',
      icon: Star,
      earned: true,
      rarity: 'rare'
    },
    {
      id: 'speed_demon',
      name: 'Rayo Veloz',
      description: 'Completar trabajo en menos de 2 horas',
      icon: Zap,
      earned: true,
      rarity: 'epic'
    },
    {
      id: 'marathon',
      name: 'Maratonista',
      description: 'Racha de 30 días trabajando',
      icon: Flame,
      earned: false,
      rarity: 'legendary'
    },
    {
      id: 'problem_solver',
      name: 'Solucionador',
      description: 'Resolver 5 problemas complejos',
      icon: CheckCircle,
      earned: true,
      rarity: 'rare'
    },
    {
      id: 'vip',
      name: 'Cliente VIP',
      description: 'Gastar más de $1000 en servicios',
      icon: Crown,
      earned: false,
      rarity: 'legendary'
    }
  ];

  const challenges = [
    {
      name: 'Semana Perfecta',
      description: 'Completa 7 trabajos esta semana con calificación perfecta',
      progress: 4,
      target: 7,
      reward: '500 XP + Badge Especial',
      timeLeft: '3 días',
      difficulty: 'medium'
    },
    {
      name: 'Especialista Múltiple',
      description: 'Realiza trabajos en 3 categorías diferentes',
      progress: 1,
      target: 3,
      reward: '300 XP + Descuento Premium',
      timeLeft: '1 semana',
      difficulty: 'hard'
    },
    {
      name: 'Cliente Fiel',
      description: 'Contrata al mismo especialista 3 veces',
      progress: 2,
      target: 3,
      reward: '200 XP + Descuento 10%',
      timeLeft: '2 semanas',
      difficulty: 'easy'
    }
  ];

  const rewards = [
    {
      name: 'Comisión Reducida',
      description: 'Solo 3% de comisión por 30 días',
      cost: 1000,
      type: 'discount',
      available: true
    },
    {
      name: 'Verificación Gratis',
      description: 'Verificación premium sin costo',
      cost: 1500,
      type: 'service',
      available: true
    },
    {
      name: 'Boost de Visibilidad',
      description: 'Aparece primero por 7 días',
      cost: 800,
      type: 'boost',
      available: true
    },
    {
      name: 'Soporte VIP',
      description: 'Soporte prioritario por 60 días',
      cost: 2000,
      type: 'service',
      available: false
    }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const currentLevel = levels.find(level => userStats.xp >= level.minXP && userStats.xp < (levels[levels.indexOf(level) + 1]?.minXP || Infinity));
  const progressPercent = ((userStats.xp - (currentLevel?.minXP || 0)) / ((userStats.xpToNext - (currentLevel?.minXP || 0)) || 1)) * 100;

  return (
    <div className="space-y-6">
      <Card className="border-yellow-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-yellow-700">
            <Trophy className="w-5 h-5" />
            Sistema de Gamificación y Recompensas
          </CardTitle>
          <CardDescription>
            Gana experiencia, desbloquea logros y obtén recompensas por tu actividad
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Estado del Usuario */}
          <Card className="bg-gradient-to-r from-blue-50 to-purple-50 border-blue-200">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900">
                    Nivel {userStats.level} - {currentLevel?.name}
                  </h3>
                  <p className={`font-medium ${currentLevel?.color}`}>
                    {userStats.xp} / {userStats.xpToNext} XP
                  </p>
                </div>
                <div className="text-right">
                  <Crown className="w-8 h-8 text-yellow-600 mx-auto mb-1" />
                  <Badge variant="outline" className="bg-white">
                    {userStats.badges} Logros
                  </Badge>
                </div>
              </div>
              
              <Progress value={progressPercent} className="mb-4" />
              
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-blue-600">{userStats.totalJobs}</div>
                  <div className="text-sm text-gray-600">Trabajos</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-green-600">{userStats.satisfaction}</div>
                  <div className="text-sm text-gray-600">Calificación</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-orange-600">{userStats.streak}</div>
                  <div className="text-sm text-gray-600">Racha (días)</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-purple-600">{userStats.xp}</div>
                  <div className="text-sm text-gray-600">Experiencia</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Logros/Badges */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Medal className="w-4 h-4" />
              Logros Desbloqueados
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {badges.map((badge) => {
                const Icon = badge.icon;
                return (
                  <Card 
                    key={badge.id} 
                    className={`${getRarityColor(badge.rarity)} ${
                      !badge.earned ? 'opacity-50 grayscale' : ''
                    }`}
                  >
                    <CardContent className="p-4 text-center">
                      <Icon className="w-8 h-8 mx-auto mb-2 text-gray-600" />
                      <h4 className="font-medium text-sm">{badge.name}</h4>
                      <p className="text-xs text-gray-600 mt-1">{badge.description}</p>
                      <Badge 
                        variant="outline" 
                        className="mt-2 text-xs"
                      >
                        {badge.rarity}
                      </Badge>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Desafíos Activos */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Desafíos Activos
            </h3>
            <div className="space-y-4">
              {challenges.map((challenge, index) => (
                <Card key={index} className="border-orange-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium">{challenge.name}</h4>
                        <p className="text-sm text-gray-600">{challenge.description}</p>
                      </div>
                      <Badge 
                        variant={challenge.difficulty === 'easy' ? 'default' : 
                               challenge.difficulty === 'medium' ? 'secondary' : 'destructive'}
                      >
                        {challenge.difficulty}
                      </Badge>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Progreso: {challenge.progress}/{challenge.target}</span>
                        <span>Tiempo: {challenge.timeLeft}</span>
                      </div>
                      <Progress value={(challenge.progress / challenge.target) * 100} />
                      <p className="text-sm font-medium text-orange-600">
                        🎁 Recompensa: {challenge.reward}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Tienda de Recompensas */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Gift className="w-4 h-4" />
              Tienda de Recompensas
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {rewards.map((reward, index) => (
                <Card key={index} className="border-green-200">
                  <CardContent className="p-4">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="font-medium">{reward.name}</h4>
                        <p className="text-sm text-gray-600">{reward.description}</p>
                        <div className="flex items-center gap-2 mt-2">
                          <Star className="w-4 h-4 text-yellow-500" />
                          <span className="font-medium">{reward.cost} XP</span>
                        </div>
                      </div>
                    </div>
                    <Button 
                      className="w-full"
                      disabled={!reward.available || userStats.xp < reward.cost}
                      variant={reward.available && userStats.xp >= reward.cost ? 'default' : 'outline'}
                    >
                      {!reward.available ? 'No Disponible' :
                       userStats.xp < reward.cost ? 'XP Insuficiente' : 'Canjear'}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Próximos Niveles */}
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4">
              <h4 className="font-semibold text-purple-800 mb-3">Próximos Niveles y Beneficios</h4>
              <div className="space-y-2">
                {levels.slice(levels.findIndex(l => l.name === currentLevel?.name) + 1, levels.findIndex(l => l.name === currentLevel?.name) + 3).map((level, index) => (
                  <div key={index} className="flex items-center justify-between p-2 bg-white rounded">
                    <div>
                      <span className={`font-medium ${level.color}`}>{level.name}</span>
                      <span className="text-sm text-gray-600 ml-2">
                        ({level.minXP} XP)
                      </span>
                    </div>
                    <div className="text-sm text-gray-600">
                      {level.benefits.join(', ')}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </CardContent>
      </Card>
    </div>
  );
};

export default GamificationSystem;
