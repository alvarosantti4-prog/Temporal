
import ProfileDropdown from "./ProfileDropdown";

interface HeaderProps {
  onNavigate: (view: string) => void;
  onOpenSupport: () => void;
  userName: string;
}

const Header = ({ onNavigate, onOpenSupport, userName }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">Hola {userName}</h1>
      <ProfileDropdown onNavigate={onNavigate} onOpenSupport={onOpenSupport} />
    </header>
  );
};

export default Header;
