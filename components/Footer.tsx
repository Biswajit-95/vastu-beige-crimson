import React from 'react';
import { Instagram, Facebook, Twitter, Linkedin, Hexagon } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: 'home' | 'pricing') => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="relative bg-cosmic-blue text-white pt-20 pb-10 overflow-hidden">
        
        {/* Sunrise Gradient Effect at Bottom */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-vedic-orange via-rich-crimson/50 to-transparent opacity-40"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          <div className="col-span-1 md:col-span-1 space-y-6">
             <div className="flex items-center space-x-2" onClick={() => onNavigate('home')}>
                {/* <Hexagon size={24} className="text-aura-gold" /> */}
                <img
        src="/logo_3.PNG"
        alt="Digital Vastu Logo"
        className="w-12 h-12 object-contain"
      />
                <span className="font-display text-2xl font-bold cursor-pointer">
                  DIGITAL<span className="text-rich-crimson">VASTU</span>
                </span>
             </div>
             <p className="text-white/60 text-sm font-serif leading-relaxed">
               Merging the mysticism of the East with the precision of the West. Your space is your temple.
             </p>
          </div>

          <div>
            <h4 className="font-display text-lg text-aura-gold mb-6">Explore</h4>
            <ul className="space-y-3 text-white/70 font-serif">
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">The Vastu Purusha</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-white transition-colors">Consultations</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Our Methodology</button></li>
              <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors">Case Studies</button></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-aura-gold mb-6">Resources</h4>
            <ul className="space-y-3 text-white/70 font-serif">
              <li><a href="#" className="hover:text-white transition-colors">Compass Guide</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Five Elements Blog</a></li>
              <li><a href="#" className="hover:text-white transition-colors">FAQs</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-display text-lg text-aura-gold mb-6">Follow The Light</h4>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-rich-crimson hover:border-rich-crimson transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-rich-crimson hover:border-rich-crimson transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 border border-white/20 flex items-center justify-center hover:bg-rich-crimson hover:border-rich-crimson transition-all">
                <Linkedin size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-white/40 font-sans tracking-widest uppercase">
           <p>&copy; {new Date().getFullYear()} Digital Vastu Pvt Ltd.</p>
           <div className="flex space-x-6 mt-4 md:mt-0">
               <a href="#" className="hover:text-white">Privacy</a>
               <a href="#" className="hover:text-white">Terms</a>
           </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;