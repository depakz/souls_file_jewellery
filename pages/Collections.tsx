import React from 'react';
import { MOCK_PRODUCTS } from '../constants';
import Button from '../components/Button';

const Collections: React.FC = () => {
  return (
    <div className="pt-32 min-h-screen bg-soul pb-24 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <header className="mb-20 text-center fade-in">
          <p className="font-serif italic text-gold mb-4">The Archives</p>
          <h1 className="font-sans text-4xl md:text-5xl tracking-[0.2em] text-slate mb-8">THE COLLECTIONS</h1>
          <div className="flex flex-wrap justify-center gap-6 md:gap-12 text-xs font-sans tracking-widest uppercase text-slate/60">
             <button className="hover:text-gold transition-colors text-slate underline underline-offset-8 decoration-gold">All Energies</button>
             <button className="hover:text-gold transition-colors">Radiance</button>
             <button className="hover:text-gold transition-colors">Ancestral</button>
             <button className="hover:text-gold transition-colors">Void</button>
          </div>
        </header>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {MOCK_PRODUCTS.map((product) => (
             <div key={product.id} className="group cursor-pointer">
                <div className="relative overflow-hidden mb-6 bg-white aspect-[4/5]">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="w-full h-full object-cover transform transition-transform duration-[1.2s] ease-out group-hover:scale-105"
                  />
                  {/* Quick Add Overlay */}
                  <div className="absolute inset-0 bg-white/20 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                     <Button className="bg-white/90 border-none !text-slate hover:bg-white scale-90">View Artifact</Button>
                  </div>
                </div>
                
                <div className="text-center">
                   <h3 className="font-sans text-lg tracking-[0.1em] text-slate group-hover:text-gold transition-colors duration-300">{product.name}</h3>
                   <p className="font-serif text-sm italic text-slate/50 mt-1 mb-2">{product.description}</p>
                   <span className="font-sans text-xs tracking-widest border-b border-gold/30 pb-1">${product.price.toLocaleString()}</span>
                </div>
             </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Collections;