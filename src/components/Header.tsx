
import ProfileDropdown from "./ProfileDropdown";

interface HeaderProps {
  onNavigate: (view: string) => void;
  onOpenSupport: () => void;
}

const Header = ({ onNavigate, onOpenSupport }: HeaderProps) => {
  return (
    <header className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">App Temporal</h1>
      <ProfileDropdown onNavigate={onNavigate} onOpenSupport={onOpenSupport} />
    </header>
  );
};

export default Header;
