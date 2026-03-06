import React, { useState } from 'react';
import Button from '../components/Button';

const Bespoke: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    story: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Logic would go here
    alert("Your story has been received. We will connect shortly.");
  };

  return (
    <div className="min-h-screen pt-24 bg-soul flex flex-col lg:flex-row">
      
      {/* Visual Side */}
      <div className="w-full lg:w-1/2 h-[50vh] lg:h-auto relative overflow-hidden">
         <img 
           src="https://images.unsplash.com/photo-1589126868586-1736637e6402?q=80&w=1976&auto=format&fit=crop" 
           alt="Jeweler's Hands" 
           className="absolute inset-0 w-full h-full object-cover filter grayscale contrast-125 hover:contrast-100 transition-all duration-1000"
         />
         <div className="absolute inset-0 bg-gold/10 mix-blend-multiply pointer-events-none"></div>
         <div className="absolute bottom-12 left-12 text-white z-10">
            <h2 className="font-sans text-3xl tracking-widest mb-2">THE SOUL STUDIO</h2>
            <p className="font-serif italic opacity-80">Where memory becomes matter.</p>
         </div>
      </div>

      {/* Form Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 md:p-16 lg:p-24 bg-soul">
         <div className="max-w-lg w-full">
            <div className="mb-12">
               <h1 className="font-sans text-4xl tracking-[0.2em] text-slate mb-6">MANIFEST YOUR LEGACY</h1>
               <p className="font-serif text-slate/60 leading-relaxed">
                  Tell us about the energy you wish to capture. Is it a union? A remembrance? A personal talisman? We are listening.
               </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-12">
               <div className="group">
                  <label htmlFor="name" className="block font-sans text-xs tracking-widest uppercase text-slate/40 mb-2 group-focus-within:text-gold transition-colors">Your Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-slate/20 py-2 font-serif text-xl text-slate focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your name"
                  />
               </div>

               <div className="group">
                  <label htmlFor="email" className="block font-sans text-xs tracking-widest uppercase text-slate/40 mb-2 group-focus-within:text-gold transition-colors">Contact</label>
                  <input 
                    type="email" 
                    id="email" 
                    name="email" 
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-slate/20 py-2 font-serif text-xl text-slate focus:outline-none focus:border-gold transition-colors"
                    placeholder="email@address.com"
                  />
               </div>

               <div className="group">
                  <label htmlFor="story" className="block font-sans text-xs tracking-widest uppercase text-slate/40 mb-2 group-focus-within:text-gold transition-colors">The Vision</label>
                  <textarea 
                    id="story" 
                    name="story" 
                    rows={4}
                    required
                    value={formData.story}
                    onChange={handleChange}
                    className="w-full bg-transparent border-b border-slate/20 py-2 font-serif text-xl text-slate focus:outline-none focus:border-gold transition-colors resize-none"
                    placeholder="Describe the stone, the metal, or the feeling..."
                  />
               </div>

               <div className="pt-8">
                  <Button type="submit" className="w-full">Begin the Ritual</Button>
               </div>
            </form>
         </div>
      </div>
    </div>
  );
};

export default Bespoke;