import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { Button } from './ui/button';
import { Menu, X, Gamepad2 } from 'lucide-react';

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Browse Accounts', path: '/browse' },
    { name: 'Seller Dashboard', path: '/seller-dashboard' },
    { name: 'Transaction History', path: '/transaction-history' },
    { name: 'Support', path: '#support' },
  ];

  const handleNavigation = (path: string) => {
    if (path.startsWith('#')) {
      window.location.href = path;
    } else {
      navigate({ to: path });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        {/* Logo */}
        <button
          onClick={() => navigate({ to: '/' })}
          className="flex items-center gap-2 cursor-pointer"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-accent-primary to-accent-secondary">
            <Gamepad2 className="h-6 w-6 text-white" />
          </div>
          <span className="text-xl font-bold bg-gradient-to-r from-accent-primary to-accent-secondary bg-clip-text text-transparent">
            GameVault
          </span>
        </button>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <button
              key={link.name}
              onClick={() => handleNavigation(link.path)}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent-primary"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Login Button */}
        <div className="hidden md:block">
          <Button className="bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity">
            Login
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle menu"
        >
          {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur">
          <nav className="container flex flex-col gap-4 py-4">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => handleNavigation(link.path)}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-accent-primary text-left"
              >
                {link.name}
              </button>
            ))}
            <Button className="w-full bg-gradient-to-r from-accent-primary to-accent-secondary hover:opacity-90 transition-opacity">
              Login
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
