import Logo from "@/components/ui/header/Logo";
import Navigation from "@/components/ui/header/Navigation";
import HeaderActions from "@/components/ui/header/HeaderActions";
import MobileMenuButton from "@/components/ui/header/MobileMenuButton";
import { useState } from "react";
import MobileDrawer from "@/components/ui/header/MobileDrawer";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10">
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        <Logo />

        <div className="max-lg:hidden">
          <Navigation />
        </div>

        <div className="max-lg:hidden">
          <HeaderActions />
        </div>

        <div className="lg:hidden" onClick={() => setIsMenuOpen(true)}>
          <MobileMenuButton />
        </div>

        <MobileDrawer
          isOpen={isMenuOpen}
          onClose={() => setIsMenuOpen(false)}
        />
      </nav>
    </header>
  );
};

export default Header;
