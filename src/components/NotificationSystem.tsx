
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, BellRing, MessageCircle, Star, DollarSign, MapPin, Clock, Settings } from "lucide-react";

interface NotificationSystemProps {
  userType: 'worker' | 'client';
}

const NotificationSystem = ({ userType }: NotificationSystemProps) => {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'new_job',
      title: 'Nuevo trabajo disponible',
      message: 'Plomero necesario en tu zona - $75 USD',
      time: '2 min',
      read: false,
      priority: 'high',
      icon: DollarSign
    },
    {
      id: '2',
      type: 'payment',
      title: 'Pago recibido',
      message: 'Has recibido $150 USD por trabajo completado',
      time: '1 hora',
      read: false,
      priority: 'medium',
      icon: DollarSign
    },
    {
      id: '3',
      type: 'review',
      title: 'Nueva calificación',
      message: 'Cliente te calificó con 5 estrellas',
      time: '3 horas',
      read: true,
      priority: 'low',
      icon: Star
    },
    {
      id: '4',
      type: 'location',
      title: 'Trabajos cerca de ti',
      message: '3 nuevos trabajos en un radio de 5km',
      time: '1 día',
      read: true,
      priority: 'medium',
      icon: MapPin
    }
  ];

  const notificationSettings = [
    {
      category: 'Nuevos Trabajos',
      description: 'Notificaciones de trabajos en tu área',
      enabled: true,
      channels: ['push', 'email', 'sms']
    },
    {
      category: 'Pagos',
      description: 'Confirmaciones de pagos y transferencias',
      enabled: true,
      channels: ['push', 'email']
    },
    {
      category: 'Calificaciones',
      description: 'Nuevas reseñas y calificaciones',
      enabled: true,
      channels: ['push']
    },
    {
      category: 'Recordatorios',
      description: 'Citas próximas y deadlines',
      enabled: true,
      channels: ['push', 'sms']
    },
    {
      category: 'Promociones',
      description: 'Ofertas especiales y descuentos',
      enabled: false,
      channels: ['email']
    }
  ];

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500';
      case 'medium': return 'border-l-yellow-500';
      default: return 'border-l-blue-500';
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;

  return (
    <div className="space-y-6">
      <Card className="border-blue-200">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-blue-700">
            <Bell className="w-5 h-5" />
            Sistema de Notificaciones
            {unreadCount > 0 && (
              <Badge variant="destructive">{unreadCount}</Badge>
            )}
          </CardTitle>
          <CardDescription>
            Mantente informado de todo lo importante en tiempo real
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Notificaciones Recientes */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold">Notificaciones Recientes</h3>
              <Button variant="outline" size="sm">
                Marcar todas como leídas
              </Button>
            </div>
            
            <div className="space-y-3">
              {notifications.map((notification) => {
                const Icon = notification.icon;
                return (
                  <Card 
                    key={notification.id} 
                    className={`border-l-4 ${getPriorityColor(notification.priority)} ${
                      !notification.read ? 'bg-blue-50' : 'bg-gray-50'
                    }`}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between">
                        <div className="flex items-start gap-3">
                          <Icon className="w-5 h-5 text-blue-600 mt-1" />
                          <div className="flex-1">
                            <h4 className={`font-medium ${!notification.read ? 'text-gray-900' : 'text-gray-600'}`}>
                              {notification.title}
                            </h4>
                            <p className="text-sm text-gray-600 mt-1">
                              {notification.message}
                            </p>
                            <div className="flex items-center gap-2 mt-2">
                              <span className="text-xs text-gray-500">{notification.time}</span>
                              {!notification.read && (
                                <Badge variant="secondary" className="text-xs">Nuevo</Badge>
                              )}
                            </div>
                          </div>
                        </div>
                        {!notification.read && (
                          <Button 
                            variant="ghost" 
                            size="sm"
                            onClick={() => markAsRead(notification.id)}
                          >
                            Marcar leída
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Configuración de Notificaciones */}
          <div>
            <h3 className="font-semibold mb-4 flex items-center gap-2">
              <Settings className="w-4 h-4" />
              Configuración de Notificaciones
            </h3>
            
            <div className="space-y-4">
              {notificationSettings.map((setting, index) => (
                <Card key={index} className="border-gray-200">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex-1">
                        <h4 className="font-medium">{setting.category}</h4>
                        <p className="text-sm text-gray-600">{setting.description}</p>
                        <div className="flex gap-2 mt-2">
                          {setting.channels.map((channel) => (
                            <Badge key={channel} variant="outline" className="text-xs">
                              {channel === 'push' ? '📱 Push' : 
                               channel === 'email' ? '📧 Email' : '📱 SMS'}
                            </Badge>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <label className="relative inline-flex items-center cursor-pointer">
                          <input
                            type="checkbox"
                            checked={setting.enabled}
                            className="sr-only peer"
                            onChange={() => {}}
                          />
                          <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                        </label>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Notificaciones Inteligentes */}
          <Card className="bg-purple-50 border-purple-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <BellRing className="w-6 h-6 text-purple-600" />
                <div>
                  <h4 className="font-semibold text-purple-800">Notificaciones Inteligentes</h4>
                  <p className="text-sm text-purple-700">
                    Recibe notificaciones personalizadas basadas en tu ubicación, 
                    especialidad y horarios preferidos.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Estadísticas */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-blue-600">25</div>
                <div className="text-sm text-gray-600">Notificaciones hoy</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-green-600">8</div>
                <div className="text-sm text-gray-600">Trabajos perdidos</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-yellow-600">3</div>
                <div className="text-sm text-gray-600">Respuesta promedio</div>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-4">
                <div className="text-2xl font-bold text-purple-600">92%</div>
                <div className="text-sm text-gray-600">Tasa de apertura</div>
              </CardContent>
            </Card>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default NotificationSystem;
