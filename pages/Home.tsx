import React from 'react';
import Hero from '../components/Hero';
import { MOCK_PRODUCTS } from '../constants';
import Button from '../components/Button';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <div className="relative">
      {/* Spacer to push content below the fixed Hero */}
      <div className="relative h-screen pointer-events-none">
         {/* Hero is rendered here but positioned fixed via CSS */}
         <Hero />
      </div>

      {/* Main Content - slides over the fixed hero */}
      <div className="relative z-10 bg-soul min-h-screen shadow-[0_-20px_50px_rgba(0,0,0,0.05)]">
        
        {/* Intro Text */}
        <section className="py-24 md:py-32 px-6 flex justify-center">
           <div className="max-w-3xl text-center">
             <h2 className="font-sans text-sm md:text-base tracking-[0.3em] text-gold mb-8 uppercase">The Ethereal Glow</h2>
             <p className="font-serif text-2xl md:text-3xl leading-loose text-slate italic">
               "We believe jewellery is more than ornamentation. It is a vessel for energy, a trap for light, and a keeper of secrets."
             </p>
           </div>
        </section>

        {/* Featured Collection - The Vessel Showcase */}
        <section className="py-12 px-6 md:px-12 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-gold/30 pb-4 gap-4">
             <h2 className="font-sans text-3xl tracking-[0.2em] text-slate">SIGNATURE VESSELS</h2>
             <Link to="/collections" className="font-serif italic text-gold hover:text-slate transition-colors text-lg">View All Collections</Link>
          </div>
          
          <div className="columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
            {MOCK_PRODUCTS.slice(0, 4).map((product, idx) => (
               <div key={product.id} className="group cursor-none-target relative break-inside-avoid">
                  <div className={`relative overflow-hidden bg-opal/30 ${idx % 2 === 0 ? 'aspect-[3/4]' : 'aspect-square'}`}>
                     <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-[1.5s] ease-out group-hover:scale-110 opacity-90 group-hover:opacity-100"
                     />
                     <div className="absolute inset-0 bg-gold/10 opacity-0 group-hover:opacity-20 transition-opacity duration-500"></div>
                  </div>
                  <div className="mt-4 flex justify-between items-start opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                     <div>
                        <h3 className="font-sans tracking-widest text-sm uppercase">{product.name}</h3>
                        <p className="font-serif text-xs italic text-slate/60 mt-1">{product.collection}</p>
                     </div>
                     <span className="font-sans text-sm tracking-wider">${product.price.toLocaleString()}</span>
                  </div>
               </div>
            ))}
          </div>
          
          <div className="mt-20 text-center">
             <Link to="/collections">
                <Button>Acquire</Button>
             </Link>
          </div>
        </section>

        {/* The Soul Studio Teaser */}
        <section className="py-24 md:py-32 bg-slate text-soul relative overflow-hidden mt-12">
           <div className="absolute top-0 right-0 w-full md:w-1/2 h-full opacity-10 pointer-events-none">
              <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=1974&auto=format&fit=crop" className="w-full h-full object-cover grayscale mix-blend-luminosity" />
           </div>
           
           <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-2 gap-16 items-center relative z-10">
              <div className="border-l border-gold/50 pl-8 md:pl-16">
                 <h2 className="font-sans text-4xl md:text-6xl tracking-[0.2em] mb-8 font-light leading-tight">MANIFEST<br/>YOUR LEGACY</h2>
                 <p className="font-serif text-lg md:text-xl text-soul/80 leading-relaxed mb-12 max-w-md">
                    Enter the Soul Studio to co-create a one-of-a-kind piece. Whether repurposing an heirloom or sourcing a rare stone, we guide the alchemy.
                 </p>
                 <Link to="/bespoke">
                    <button className="text-gold font-sans tracking-[0.2em] border-b border-gold pb-2 hover:text-white hover:border-white transition-all duration-300 uppercase text-xs md:text-sm">
                       Begin Your Story
                    </button>
                 </Link>
              </div>
           </div>
        </section>

        {/* Testimonial / Mood */}
        <section className="py-24 md:py-32 text-center px-6 bg-soul">
           <div className="max-w-2xl mx-auto relative">
             <span className="absolute -top-12 left-1/2 -translate-x-1/2 text-8xl text-gold/20 font-serif">"</span>
             <p className="font-sans text-xl md:text-2xl tracking-widest uppercase leading-loose mb-8 relative z-10">
                The piece feels weightless, yet it anchors me. It is not just gold; it is a memory I can touch.
             </p>
             <p className="font-serif italic text-slate/50 text-lg">– Eleanor V., Collector</p>
           </div>
        </section>

      </div>
    </div>
  );
};

export default Home;