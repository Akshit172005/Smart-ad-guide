
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import Logo from '@/components/ui/Logo';
import { Menu, X } from 'lucide-react';
import AuthModal from '@/components/auth/AuthModal';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<'login' | 'signup'>('login');

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleGetStarted = () => {
    setModalMode('signup');
    setIsAuthModalOpen(true);
  };
  
  const handleLogin = () => {
    setModalMode('login');
    setIsAuthModalOpen(true);
  };

  return (
    <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Logo />
        
        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-muted-foreground hover:text-primary transition-colors">Features</a>
          <a href="#pricing" className="text-muted-foreground hover:text-primary transition-colors">Pricing</a>
          <a href="/settings" className="text-muted-foreground hover:text-primary transition-colors">Settings</a>
          <Button 
            variant="ghost" 
            className="text-muted-foreground hover:text-primary"
            onClick={handleLogin}
          >
            Login
          </Button>
          <Button 
            className="bg-gradient-to-r from-brand-purple to-brand-blue hover:opacity-90 transition-opacity"
            onClick={handleGetStarted}
          >
            Get Started
          </Button>
        </nav>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-muted-foreground hover:text-primary"
          onClick={toggleMenu}
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-background border-t p-4 animate-fade-in">
          <nav className="flex flex-col space-y-4">
            <a 
              href="#features" 
              className="text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Features
            </a>
            <a 
              href="#pricing" 
              className="text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Pricing
            </a>
            <a 
              href="/settings" 
              className="text-muted-foreground hover:text-primary transition-colors py-2"
              onClick={() => setIsMenuOpen(false)}
            >
              Settings
            </a>
            <Button 
              variant="ghost" 
              className="justify-start px-0 hover:bg-transparent hover:text-primary"
              onClick={() => {
                handleLogin();
                setIsMenuOpen(false);
              }}
            >
              Login
            </Button>
            <Button 
              className="bg-gradient-to-r from-brand-purple to-brand-blue hover:opacity-90 transition-opacity w-full"
              onClick={() => {
                handleGetStarted();
                setIsMenuOpen(false);
              }}
            >
              Get Started
            </Button>
          </nav>
        </div>
      )}
      
      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
        mode={modalMode}
        setMode={setModalMode}
      />
    </header>
  );
};

export default Navbar;
