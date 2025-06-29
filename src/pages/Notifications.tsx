
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Bell, CheckCircle, Info, AlertTriangle, MessageSquare } from "lucide-react";

interface NotificationsProps {
  onBack: () => void;
}

const Notifications = ({ onBack }: NotificationsProps) => {
  // Datos de ejemplo para notificaciones
  const notifications = [
    {
      id: "notif1",
      type: "info",
      icon: Info,
      message: "Tu solicitud REQ001 ha sido completada.",
      time: "Hace 5 minutos",
      read: false,
    },
    {
      id: "notif2",
      type: "success",
      icon: CheckCircle,
      message: "¡Bienvenido a Temporal! Explora nuestros servicios.",
      time: "Hace 1 hora",
      read: true,
    },
    {
      id: "notif3",
      type: "warning",
      icon: AlertTriangle,
      message: "Tu método de pago necesita ser actualizado.",
      time: "Ayer",
      read: false,
    },
    {
      id: "notif4",
      type: "message",
      icon: MessageSquare,
      message: "Tienes un nuevo mensaje del especialista Juan Pérez.",
      time: "Hace 2 días",
      read: true,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <Button variant="ghost" size="icon" onClick={onBack}>
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-blue-900">Notificaciones</h1>
            <p className="text-gray-600">Mantente al día con las novedades y actualizaciones de tu cuenta.</p>
          </div>
        </div>

        <div className="space-y-4">
          {notifications.length === 0 ? (
            <p className="text-center text-gray-500">No tienes notificaciones nuevas.</p>
          ) : (
            notifications.map((notification) => {
              const IconComponent = notification.icon;
              return (
                <Card
                  key={notification.id}
                  className={`flex items-center p-4 ${notification.read ? "bg-gray-50" : "bg-blue-50 border-blue-200"}`}
                >
                  <IconComponent
                    className={`w-6 h-6 mr-4 ${notification.type === "info" ? "text-blue-500" : notification.type === "success" ? "text-green-500" : notification.type === "warning" ? "text-yellow-500" : "text-gray-500"}`}
                  />
                  <CardContent className="flex-1 p-0">
                    <p className="font-medium text-gray-800">{notification.message}</p>
                    <p className="text-sm text-gray-500">{notification.time}</p>
                  </CardContent>
                  {!notification.read && (
                    <span className="w-2 h-2 bg-blue-500 rounded-full ml-4 flex-shrink-0"></span>
                  )}
                </Card>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};

export default Notifications;
