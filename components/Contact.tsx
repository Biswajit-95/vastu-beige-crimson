import React from 'react';
import Button from './ui/Button';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 relative overflow-hidden bg-sacred-cream">
        
        {/* Top Decorative Line - Seamless connection to previous section */}
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-earth-beige to-transparent opacity-50"></div>

        {/* Background Mandala Effect - Faint */}
        <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] border-[50px] border-white rounded-full opacity-50 pointer-events-none"></div>

        <div className="max-w-3xl mx-auto px-6 relative z-10">
            <div className="bg-white/80 backdrop-blur-xl rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-white">
                <div className="text-center mb-10">
                    <h2 className="font-display text-4xl text-cosmic-blue mb-4">Begin Your Transformation</h2>
                    <p className="text-mystic-indigo font-serif text-lg font-light">
                        Share your details. Our Vastu experts will analyze your needs and guide you to the right consultation.
                    </p>
                </div>

                <form className="space-y-6 max-w-lg mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                         <div className="space-y-2">
                             <label className="text-xs font-bold uppercase text-mystic-indigo tracking-wider">Name</label>
                             <input 
                                type="text" 
                                className="w-full px-4 py-3 rounded-lg border border-earth-beige bg-white focus:outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all font-light"
                            />
                         </div>
                         <div className="space-y-2">
                             <label className="text-xs font-bold uppercase text-mystic-indigo tracking-wider">Phone</label>
                             <input 
                                type="text" 
                                className="w-full px-4 py-3 rounded-lg border border-earth-beige bg-white focus:outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all font-light"
                            />
                         </div>
                    </div>
                    
                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-mystic-indigo tracking-wider">Email</label>
                        <input 
                            type="email" 
                            className="w-full px-4 py-3 rounded-lg border border-earth-beige bg-white focus:outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all font-light"
                        />
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-mystic-indigo tracking-wider">Consultation Type</label>
                        <div className="relative">
                            <select className="w-full px-4 py-3 rounded-lg border border-earth-beige bg-white focus:outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all appearance-none font-light text-mystic-indigo">
                                <option>Online Consultation</option>
                                <option>Offline Consultation (Site Visit)</option>
                            </select>
                            <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none">
                                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-mystic-indigo"><path d="m6 9 6 6 6-6"/></svg>
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-xs font-bold uppercase text-mystic-indigo tracking-wider">Message</label>
                        <textarea 
                            rows={4} 
                            className="w-full px-4 py-3 rounded-lg border border-earth-beige bg-white focus:outline-none focus:border-vibrant-orange focus:ring-1 focus:ring-vibrant-orange transition-all font-light"
                        ></textarea>
                    </div>
                    
                    <Button variant="primary" className="w-full text-lg py-4 bg-cosmic-blue hover:bg-vibrant-orange">
                        Send Request
                    </Button>
                </form>
            </div>
        </div>
    </section>
  );
};

export default Contact;