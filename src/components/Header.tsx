
import ProfileDropdown from "./ProfileDropdown";

const Header = () => {
  return (
    <header className="flex items-center justify-between p-4 bg-white/80 backdrop-blur-sm shadow-sm sticky top-0 z-50">
      <h1 className="text-2xl font-bold text-gray-800">App Temporal</h1>
      <ProfileDropdown />
    </header>
  );
};

export default Header;
