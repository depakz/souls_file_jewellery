import React, { useEffect, useState } from 'react';

const Cursor: React.FC = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setPosition({ x: e.clientX, y: e.clientY });
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' || target.tagName === 'BUTTON' || target.closest('a') || target.closest('button')) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div
        className="fixed pointer-events-none z-50 hidden md:block mix-blend-difference"
        style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
        }}
      >
        <div
          className={`
            rounded-full border border-white transition-all duration-300 ease-out
            ${isHovering ? 'w-12 h-12 bg-white/20 backdrop-blur-sm' : 'w-4 h-4 bg-transparent'}
          `}
        />
      </div>
      {/* Prism effect layer - subtly visible on hover */}
      <div
         className={`
            fixed pointer-events-none z-40 hidden md:block transition-all duration-500 ease-out
            ${isHovering ? 'opacity-30' : 'opacity-0'}
         `}
         style={{
          left: position.x,
          top: position.y,
          transform: 'translate(-50%, -50%)',
          width: '60px',
          height: '60px',
          background: 'radial-gradient(circle, rgba(255,255,255,0.8) 0%, rgba(197,160,89,0.4) 50%, rgba(255,255,255,0) 70%)',
          filter: 'blur(8px)',
        }}
      />
    </>
  );
};

export default Cursor;