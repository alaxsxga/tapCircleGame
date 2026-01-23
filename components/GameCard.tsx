import React from 'react';
import { Circle, X } from 'lucide-react';
import { ShapeType } from '../types';

interface GameCardProps {
  type: ShapeType | null;
  position: 'left' | 'right';
  onClick: () => void;
  isVisible: boolean;
  isError: boolean;
}

export const GameCard: React.FC<GameCardProps> = ({ 
  type, 
  onClick, 
  isVisible,
  isError
}) => {
  // If not visible (during the 0.5s delay), render an empty placeholder to maintain layout
  if (!isVisible || !type) {
    return (
      <div className="flex-1 h-full min-h-[50vh] md:min-h-full flex items-center justify-center border-4 border-slate-800/50 rounded-2xl bg-slate-800/20 m-1 md:m-2 transition-all duration-300">
        <div className="w-16 h-16 opacity-0" />
      </div>
    );
  }

  const isCircle = type === 'circle';

  return (
    <div 
      onClick={onClick}
      className={`
        flex-1 h-full min-h-[50vh] md:min-h-full m-1 md:m-2
        flex items-center justify-center 
        rounded-2xl cursor-pointer select-none
        transition-all duration-100
        border-4
        active:scale-[0.98]
        ${isError ? 'border-rose-500 bg-rose-500/10 animate-shake' : 'border-slate-700 bg-slate-800 hover:bg-slate-750 hover:border-slate-600'}
        shadow-2xl shadow-black/50
      `}
    >
      <div className="transform transition-transform duration-200 animate-pop-in">
        {isCircle ? (
          <Circle 
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 text-emerald-400 drop-shadow-[0_0_15px_rgba(52,211,153,0.6)]" 
            strokeWidth={3}
          />
        ) : (
          <X 
            className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 text-rose-500 drop-shadow-[0_0_15px_rgba(244,63,94,0.6)]" 
            strokeWidth={3}
          />
        )}
      </div>
    </div>
  );
};