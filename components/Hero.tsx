import React, { useEffect, useState } from 'react';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate opacity and blur based on scroll
  const opacity = Math.max(0, 1 - scrollY / 700);
  const blur = Math.min(20, scrollY / 40);

  return (
    <section className="fixed inset-0 h-screen w-full overflow-hidden flex items-center justify-center z-0">
      {/* Background Image/Video Placeholder */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-100 ease-out"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1573408301185-9146fe634ad0?q=80&w=2075&auto=format&fit=crop")',
          filter: `blur(${blur}px)`,
          opacity: opacity,
          transform: `scale(${1 + scrollY / 2000})`
        }}
      >
        {/* Dark overlay for text contrast */}
        <div className="absolute inset-0 bg-black/40" />
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
      </div>

      {/* Hero Content */}
      <div 
        className="relative z-10 text-center px-6 transition-all duration-500 flex flex-col items-center"
        style={{ 
          opacity: Math.max(0, 1 - scrollY / 400),
          transform: `translateY(${scrollY * 0.5}px)` 
        }}
      >
        <p className="font-serif italic text-gold text-lg md:text-xl mb-6 animate-[fadeIn_2s_ease-out]">
          The Radiance Series
        </p>
        <h1 className="font-sans text-4xl md:text-6xl lg:text-8xl tracking-[0.2em] md:tracking-[0.3em] text-soul mb-10 animate-[fadeIn_2.5s_ease-out] font-light leading-tight shadow-black drop-shadow-lg">
          ADORNMENT<br />
          <span className="text-2xl md:text-5xl lg:text-7xl block mt-4 md:mt-6">FOR THE INFINITE</span>
        </h1>
        <div className="animate-[fadeIn_3s_ease-out] flex flex-col items-center">
             <span className="inline-block h-16 w-[1px] bg-gold mb-4"></span>
             <p className="font-serif text-sm tracking-widest text-soul/80 uppercase">Scroll to Ascend</p>
        </div>
      </div>
    </section>
  );
};

export default Hero;