import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Guru from './components/Guru';
import Elements from './components/Elements';
import Process from './components/Process';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import Pricing from './components/Pricing';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Holistic from './components/Holistic';
import Videos from './components/Videos';

const App: React.FC = () => {
  const [view, setView] = useState<'home' | 'pricing'>('home');

  const handleNavigate = (page: 'home' | 'pricing') => {
    setView(page);
    window.scrollTo(0, 0);
  };

  return (
    <div className="min-h-screen">
      <Navbar onNavigate={handleNavigate} currentView={view} />
      <main>
        {view === 'home' ? (
          <>
            <Hero />
            <Guru />
            <Holistic />
            <Elements />
            <Process />
            <Services onServiceClick={() => handleNavigate('pricing')} />
            <Videos />
            <Testimonials />
            <Contact />
          </>
        ) : (
          <Pricing onBack={() => handleNavigate('home')} />
        )}
      </main>
      <Footer onNavigate={handleNavigate} />
    </div>
  );
};

export default App;