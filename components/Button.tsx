import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  size?: 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md',
  className = '',
  ...props 
}) => {
  const baseStyles = "font-bold rounded-full transition-all duration-200 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl";
  
  const variants = {
    primary: "bg-emerald-500 hover:bg-emerald-400 text-white shadow-emerald-900/20",
    secondary: "bg-slate-700 hover:bg-slate-600 text-slate-100 shadow-slate-900/20",
    danger: "bg-rose-500 hover:bg-rose-400 text-white shadow-rose-900/20",
  };

  const sizes = {
    md: "px-6 py-3 text-base",
    lg: "px-10 py-5 text-xl tracking-wide",
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};