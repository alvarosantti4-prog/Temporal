
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Bell, BellRing, Smartphone, Mail, Volume2, Settings, CheckCircle, AlertTriangle, Info } from "lucide-react";

// eslint-disable-next-line @typescript-eslint/no-empty-object-type
interface UserConfig {}

interface NotificationSystemProps {
  userType: 'worker' | 'client';
  userConfig?: UserConfig;
}

const NotificationSystem = ({ userType, userConfig }: NotificationSystemProps) => {
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'job',
      title: 'Nuevo trabajo disponible',
      message: 'Trabajo de plomería cerca de tu ubicación - $50/hora',
      time: '2 min',
      priority: 'high',
      read: false
    },
    {
      id: '2',
      type: 'payment',
      title: 'Pago recibido',
      message: 'Has recibido $75 por el trabajo completado',
      time: '1 hora',
      priority: 'medium',
      read: false
    },
    {
      id: '3',
      type: 'system',
      title: 'Verificación completa',
      message: 'Tu verificación de identidad ha sido aprobada',
      time: '3 horas',
      priority: 'low',
      read: true
    }
  ]);

  const [settings, setSettings] = useState({
    pushEnabled: true,
    emailEnabled: true,
    smsEnabled: false,
    soundEnabled: true,
    urgentOnly: false,
    quietHours: false
  });

  const notificationTypes = [
    {
      type: 'job',
      label: 'Nuevos trabajos',
      description: 'Notificaciones cuando hay trabajos disponibles cerca',
      icon: Bell,
      color: 'text-blue-600'
    },
    {
      type: 'payment',
      label: 'Pagos y facturación',
      description: 'Confirmaciones de pagos y transacciones',
      icon: CheckCircle,
      color: 'text-green-600'
    },
    {
      type: 'system',
      label: 'Sistema y seguridad',
      description: 'Actualizaciones del sistema y verificaciones',
      icon: Info,
      color: 'text-gray-600'
    },
    {
      type: 'urgent',
      label: 'Trabajos urgentes',
      description: 'Trabajos que requieren atención inmediata',
      icon: AlertTriangle,
      color: 'text-red-600'
    }
  ];

  const markAsRead = (id: string) => {
    setNotifications(prev => 
      prev.map(notif => 
        notif.id === id ? { ...notif, read: true } : notif
      )
    );
  };

  const toggleSetting = (setting: string) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'border-l-red-500 bg-red-50';
      case 'medium': return 'border-l-yellow-500 bg-yellow-50';
      case 'low': return 'border-l-green-500 bg-green-50';
      default: return 'border-l-gray-500 bg-gray-50';
    }
  };

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="w-5 h-5" />
            Sistema de Notificaciones
          </CardTitle>
          <CardDescription>
            Mantente informado sobre trabajos, pagos y actualizaciones importantes
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Notificaciones Recientes */}
          <div>
            <h3 className="font-semibold mb-4">Notificaciones Recientes</h3>
            <div className="space-y-2">
              {notifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-3 border-l-4 rounded-r-lg cursor-pointer transition-all ${getPriorityColor(notification.priority)} ${
                    !notification.read ? 'shadow-sm' : 'opacity-60'
                  }`}
                  onClick={() => markAsRead(notification.id)}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-sm">{notification.title}</h4>
                      <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{notification.time}</span>
                      {!notification.read && (
                        <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Configuración de Notificaciones */}
          <div>
            <h3 className="font-semibold mb-4">Configuración de Notificaciones</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {notificationTypes.map((type) => {
                const Icon = type.icon;
                return (
                  <Card key={type.type} className="border-gray-200">
                    <CardContent className="p-4">
                      <div className="flex items-center gap-3">
                        <Icon className={`w-5 h-5 ${type.color}`} />
                        <div className="flex-1">
                          <h4 className="font-medium">{type.label}</h4>
                          <p className="text-sm text-gray-600">{type.description}</p>
                        </div>
                        <div className="flex items-center gap-2">
                          <button className="w-5 h-5 rounded border-2 border-blue-600 bg-blue-600 flex items-center justify-center">
                            <CheckCircle className="w-3 h-3 text-white" />
                          </button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Métodos de Notificación */}
          <div>
            <h3 className="font-semibold mb-4">Métodos de Notificación</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Smartphone className="w-5 h-5 text-blue-600" />
                  <div>
                    <p className="font-medium">Notificaciones Push</p>
                    <p className="text-sm text-gray-600">Recibe notificaciones en tiempo real</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSetting('pushEnabled')}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.pushEnabled ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.pushEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-green-600" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-sm text-gray-600">Resumen diario por correo</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSetting('emailEnabled')}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.emailEnabled ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.emailEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}></div>
                </button>
              </div>

              <div className="flex items-center justify-between p-3 border rounded-lg">
                <div className="flex items-center gap-3">
                  <Volume2 className="w-5 h-5 text-purple-600" />
                  <div>
                    <p className="font-medium">Sonidos</p>
                    <p className="text-sm text-gray-600">Sonido para notificaciones importantes</p>
                  </div>
                </div>
                <button
                  onClick={() => toggleSetting('soundEnabled')}
                  className={`w-12 h-6 rounded-full transition-colors ${
                    settings.soundEnabled ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full transition-transform ${
                    settings.soundEnabled ? 'translate-x-6' : 'translate-x-0.5'
                  }`}></div>
                </button>
              </div>
            </div>
          </div>

          {/* Configuración Avanzada */}
          <Card className="bg-blue-50 border-blue-200">
            <CardContent className="p-4">
              <div className="flex items-center gap-3">
                <Settings className="w-5 h-5 text-blue-600" />
                <div>
                  <h4 className="font-semibold text-blue-800">Configuración Avanzada</h4>
                  <p className="text-sm text-blue-700">
                    Personaliza cuándo y cómo recibir notificaciones según tus preferencias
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

export default NotificationSystem;
