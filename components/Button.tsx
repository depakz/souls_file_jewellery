import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className, ...props }) => {
  const baseClasses = "px-10 py-4 text-xs font-sans tracking-[0.2em] uppercase transition-all duration-500 ease-out relative overflow-hidden group";
  
  const variants = {
    primary: "border border-gold text-slate hover:text-white bg-transparent",
    secondary: "border border-slate text-slate hover:bg-slate hover:text-white",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]} ${className || ''}`} {...props}>
      <span className="relative z-10">{children}</span>
      <div className={`absolute inset-0 bg-gold transform -translate-x-full skew-x-12 group-hover:translate-x-0 transition-transform duration-500 ease-out -z-0 origin-left`} />
    </button>
  );
};

export default Button;