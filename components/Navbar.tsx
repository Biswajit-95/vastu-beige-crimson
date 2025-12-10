import React, { useState, useEffect } from 'react';
import { Menu, X, Hexagon, User } from 'lucide-react';
import Button from './ui/Button';

interface NavbarProps {
  onNavigate: (page: 'home' | 'pricing') => void;
  currentView: 'home' | 'pricing';
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentView }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#', action: () => onNavigate('home') },
    { name: 'Services', href: '#services', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
    { name: 'Consultation', href: '#consultation', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('consultation')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
    { name: 'Products', href: '#products', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
    { name: 'Contact', href: '#contact', action: () => { onNavigate('home'); setTimeout(() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }), 100); } },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-background/95 backdrop-blur-xl border-b border-earth-beige py-3 shadow-md' : 'bg-transparent border-b border-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex justify-between items-center">
          
          {/* Logo */}
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => onNavigate('home')}>
          <img
        src="/logo_3.PNG"
        alt="Digital Vastu Logo"
        className="w-12 h-12 object-contain"
      />

            <div className="flex flex-col">
                <span className="font-display text-2xl font-bold text-cosmic-blue tracking-widest leading-none drop-shadow-sm">
                DIGITAL<span className="text-rich-crimson">VASTU</span>
                </span>
                <span className="text-[0.6rem] tracking-[0.3em] text-aura-gold uppercase font-serif font-bold">Sacred Geometry</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <button 
                key={link.name} 
                onClick={link.action} 
                className={`font-sans font-normal text-[15px] uppercase tracking-wide transition-colors relative group text-cosmic-blue hover:text-vibrant-orange`}
              >
                <span className="transition-colors">{link.name}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-vibrant-orange transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            
            <div className="h-6 w-px bg-earth-beige mx-2"></div>
            
            <button className="flex items-center space-x-2 font-display text-sm font-bold uppercase tracking-wider text-cosmic-blue hover:text-vibrant-orange transition-colors">
                <User size={18} />
                <span>Login</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-cosmic-blue hover:text-vibrant-orange transition-colors p-2">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background flex flex-col items-center justify-center space-y-8 animate-fade-in">
          {navLinks.map((link) => (
            <button 
              key={link.name} 
              onClick={() => { link.action(); setIsOpen(false); }}
              className="font-display text-3xl text-cosmic-blue hover:text-vibrant-orange font-bold"
            >
              {link.name}
            </button>
          ))}
          <button className="font-display text-3xl text-rich-crimson font-bold" onClick={() => setIsOpen(false)}>Login</button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;