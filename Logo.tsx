
import React from 'react';

interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  // Add onClick prop to satisfy component usage in App.tsx
  onClick?: () => void;
}

const Logo: React.FC<LogoProps> = ({ className = "", showText = true, size = 'md', onClick }) => {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-20 h-20'
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-3xl'
  };

  return (
    // Added onClick handler and cursor pointer to root div
    <div 
      className={`flex items-center gap-3 ${className} ${onClick ? 'cursor-pointer' : ''}`} 
      onClick={onClick}
    >
      <div className={`${sizes[size]} relative flex items-center justify-center`}>
        {/* Folha Azul (Fundo/Direita) */}
        <svg viewBox="0 0 24 24" className="absolute w-full h-full text-blue-500 opacity-80 translate-x-1" fill="currentColor">
          <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" />
        </svg>
        {/* Folha Vermelha (Meio/Esquerda) */}
        <svg viewBox="0 0 24 24" className="absolute w-full h-full text-red-500 opacity-80 -translate-x-1 translate-y-0.5" fill="currentColor">
          <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" />
        </svg>
        {/* Folha Amarela (Frente/Topo) */}
        <svg viewBox="0 0 24 24" className="absolute w-full h-full text-yellow-400 opacity-90 -translate-y-1" fill="currentColor">
          <path d="M12 22C12 22 20 18 20 12C20 6 12 2 12 2C12 2 4 6 4 12C4 18 12 22 12 22Z" />
        </svg>
      </div>
      
      {showText && (
        <h1 className={`${textSizes[size]} font-bold tracking-tight text-white`}>
          Eyes Open <span className="text-yellow-400">MZ</span>
        </h1>
      )}
    </div>
  );
};

export default Logo;
