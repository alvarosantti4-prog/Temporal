
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User, BookText, Bell, Shield, Settings, HelpCircle, MessageSquare, LogOut } from "lucide-react";
import { useTranslation } from "react-i18next";

interface ProfileDropdownProps {
  onNavigate: (view: string) => void;
  onOpenSupport: () => void;
  onLogout: () => void;
  userName?: string;
  userPhotoUrl?: string;
}

const ProfileDropdown = ({ onNavigate, onOpenSupport, onLogout, userName, userPhotoUrl }: ProfileDropdownProps) => {
  const { t } = useTranslation();
  const userInitials = userName
    ? userName.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()
    : "UP";

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Avatar className="cursor-pointer">
          <AvatarImage src={userPhotoUrl} alt={userName || "User"} />
          <AvatarFallback>{userInitials}</AvatarFallback>
        </Avatar>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end">
        <DropdownMenuItem onClick={() => onNavigate('clientProfile')}>
          <User className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.my_account')}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onNavigate('history')}>
          <BookText className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.request_history')}</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('notifications')}>
          <Bell className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.notifications')}</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('security')}>
          <Shield className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.security')}</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onNavigate('settings')}>
          <Settings className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.settings')}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={() => onNavigate('help')}>
          <HelpCircle className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.help')}</span>
        </DropdownMenuItem>
        <DropdownMenuItem onClick={onOpenSupport}>
          <MessageSquare className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.support')}</span>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem onClick={onLogout} className="text-red-500 focus:text-red-500">
          <LogOut className="mr-2 h-4 w-4" />
          <span>{t('profile_dropdown.logout')}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};

export default ProfileDropdown;
