
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, BookText, Bell, Shield, Settings, HelpCircle, MessageSquare } from "lucide-react";

interface ProfileDropdownProps {
  onNavigate: (view: string) => void;
  onOpenSupport: () => void;
}

const ProfileDropdown = ({ onNavigate, onOpenSupport }: ProfileDropdownProps) => {
  // Placeholder for user data
  const userInitials = "UP"; // User Profile

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer">
          <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
          <AvatarFallback>{userInitials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuLabel>Mi Cuenta</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onNavigate('clientProfile')}>
          <User className="mr-2 h-4 w-4" />
          <span>Perfil</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('history')}>
          <BookText className="mr-2 h-4 w-4" />
          <span>Historial de solicitudes</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('notifications')}>
          <Bell className="mr-2 h-4 w-4" />
          <span>Notificaciones</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('security')}>
          <Shield className="mr-2 h-4 w-4" />
          <span>Seguridad</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('settings')}>
          <Settings className="mr-2 h-4 w-4" />
          <span>Configuración</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onNavigate('help')}>
          <HelpCircle className="mr-2 h-4 w-4" />
          <span>Ayuda</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onOpenSupport}>
          <MessageSquare className="mr-2 h-4 w-4" />
          <span>Soporte</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;
