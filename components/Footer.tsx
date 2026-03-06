import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-soul border-t border-gold/20 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h2 className="font-sans text-xl tracking-[0.2em] mb-6">SOULS</h2>
          <p className="font-serif text-slate/70 italic max-w-sm mb-6">
            We do not create jewellery; we forge vessels for your memories, grounding the infinite in gold and stone.
          </p>
        </div>
        
        <div className="flex flex-col gap-4">
           <h3 className="font-sans text-xs tracking-widest text-gold uppercase mb-2">Service</h3>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">The Concierge</a>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">Shipping & Returns</a>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">Care Rituals</a>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">Sizing Guide</a>
        </div>

        <div className="flex flex-col gap-4">
           <h3 className="font-sans text-xs tracking-widest text-gold uppercase mb-2">Legal</h3>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">Privacy Policy</a>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">Terms of Service</a>
           <a href="#" className="font-serif text-sm text-slate hover:text-gold hover:italic transition-all">Accessibility</a>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-slate/10 flex justify-between items-center text-xs text-slate/40 tracking-widest">
         <span>© {new Date().getFullYear()} SOULS FINE JEWELLERY</span>
         <span>EST. 2024</span>
      </div>
    </footer>
  );
};

export default Footer;