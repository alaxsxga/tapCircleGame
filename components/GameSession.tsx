import React, { useState, useEffect, useCallback, useRef } from 'react';
import { GameCard } from './GameCard';
import { RoundConfig, ShapeType } from '../types';
import { Timer, Trophy } from 'lucide-react';

interface GameSessionProps {
  onGameOver: (score: number) => void;
}

// Sound effects (Base64 to avoid external asset loading issues)
const SOUNDS = {
  success: 'data:audio/wav;base64,UklGRnoGAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQoGAACBhYqFbF1fdJivrJBhNjVgodDbqWE+Lj2Wy9eyYEMuN42917NqRTIzhbjXsWhFLzKFttavaUcvM4O1169pRi8zg7XXr2lGLzODtdevakYvM4S21q9qRi8=',
  error: 'data:audio/wav;base64,UklGRlQFAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQcFAACAgICAgICAgICAgICAgICAf3hxeH+Af3hxeH+Af3hxeH+Af3hxeH+Af3hxeH+Af3hxeH+Af3hxeH+Af3hxeH8='
};

export const GameSession: React.FC<GameSessionProps> = ({ onGameOver }) => {
  const [timeLeft, setTimeLeft] = useState(20);
  const [score, setScore] = useState(0);
  
  // Controls the actual content of the cards
  const [roundConfig, setRoundConfig] = useState<RoundConfig | null>(null);
  
  // Controls visibility (handling the 0.5s delay)
  const [isRoundActive, setIsRoundActive] = useState(false);
  
  // Visual feedback states
  const [errorSide, setErrorSide] = useState<'left' | 'right' | null>(null);

  const timerRef = useRef<number | null>(null);
  const nextRoundTimerRef = useRef<number | null>(null);

  const playSound = (type: 'success' | 'error') => {
    try {
      const audio = new Audio(SOUNDS[type]);
      audio.volume = 0.3;
      audio.play().catch(() => {}); // Ignore interaction errors
    } catch (e) {
      // Audio not supported or blocked
    }
  };

  const generateRound = useCallback(() => {
    // Logic: One must be circle, one must be X. Randomize which is which.
    const isLeftCircle = Math.random() > 0.5;
    
    setRoundConfig({
      left: isLeftCircle ? 'circle' : 'x',
      right: isLeftCircle ? 'x' : 'circle',
    });
    setIsRoundActive(true);
    setErrorSide(null);
  }, []);

  // Initial Game Start
  useEffect(() => {
    generateRound();
    
    // Game Timer
    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          if (timerRef.current) clearInterval(timerRef.current);
          if (nextRoundTimerRef.current) clearTimeout(nextRoundTimerRef.current);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (nextRoundTimerRef.current) clearTimeout(nextRoundTimerRef.current);
    };
  }, [generateRound]);

  // Check Game Over
  useEffect(() => {
    if (timeLeft === 0) {
      onGameOver(score);
    }
  }, [timeLeft, onGameOver, score]);

  const handleCardClick = (side: 'left' | 'right') => {
    if (!isRoundActive || timeLeft === 0 || !roundConfig) return;

    const clickedShape = roundConfig[side];

    if (clickedShape === 'circle') {
      // CORRECT
      playSound('success');
      setScore(s => s + 1);
      setIsRoundActive(false); // Hide cards immediately
      
      // Schedule next round
      nextRoundTimerRef.current = window.setTimeout(() => {
        generateRound();
      }, 500); // 0.5s delay
    } else {
      // WRONG
      playSound('error');
      setErrorSide(side);
      // Remove error state after animation
      setTimeout(() => setErrorSide(null), 300);
    }
  };

  return (
    <div className="flex flex-col h-full w-full max-w-4xl mx-auto p-4">
      {/* HUD */}
      <div className="flex justify-between items-center mb-6 bg-slate-800/50 p-4 rounded-2xl border border-slate-700 backdrop-blur-sm">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-500/20 rounded-lg">
            <Trophy className="text-indigo-400" size={24} />
          </div>
          <div>
            <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">得分</div>
            <div className="text-2xl font-black text-white">{score}</div>
          </div>
        </div>

        <div className="flex items-center space-x-3">
           <div className={`p-2 rounded-lg ${timeLeft <= 5 ? 'bg-rose-500/20 animate-pulse' : 'bg-slate-700/50'}`}>
            <Timer className={`${timeLeft <= 5 ? 'text-rose-400' : 'text-slate-400'}`} size={24} />
          </div>
          <div className="text-right">
             <div className="text-xs text-slate-400 uppercase font-bold tracking-wider">時間</div>
            <div className={`text-2xl font-black font-mono w-16 text-right ${timeLeft <= 5 ? 'text-rose-400' : 'text-white'}`}>
              {timeLeft}s
            </div>
          </div>
        </div>
      </div>

      {/* Game Area - Always Row Layout */}
      <div className="flex-1 flex flex-row gap-2 md:gap-4 relative w-full">
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0 opacity-5">
           <span className="text-[10rem] md:text-[20rem] font-black text-slate-500">VS</span>
        </div>

        <GameCard 
          type={roundConfig?.left || null} 
          position="left" 
          isVisible={isRoundActive} 
          onClick={() => handleCardClick('left')}
          isError={errorSide === 'left'}
        />
        
        <GameCard 
          type={roundConfig?.right || null} 
          position="right" 
          isVisible={isRoundActive} 
          onClick={() => handleCardClick('right')}
          isError={errorSide === 'right'}
        />
      </div>

      <div className="mt-4 text-center text-slate-500 text-sm animate-pulse">
        點擊 <span className="text-emerald-400 font-bold">圈圈</span> • 忽略叉叉
      </div>
    </div>
  );
};