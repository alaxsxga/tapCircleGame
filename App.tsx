import React, { useState } from 'react';
import { GameSession } from './components/GameSession';
import { Button } from './components/Button';
import { GameState } from './types';
import { Play, RotateCcw, MousePointer2, Info, Timer } from 'lucide-react';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const [finalScore, setFinalScore] = useState(0);
  const [highScore, setHighScore] = useState(0);

  const startGame = () => {
    setGameState('playing');
  };

  const endGame = (score: number) => {
    setFinalScore(score);
    if (score > highScore) {
      setHighScore(score);
    }
    setGameState('finished');
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col items-center justify-center p-4">
      
      {/* START SCREEN */}
      {gameState === 'start' && (
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 text-center space-y-8 animate-pop-in">
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400 pb-2">
              圈圈反應王
            </h1>
            <p className="text-slate-400 text-lg">快節奏反應挑戰</p>
          </div>

          <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700/50 text-left space-y-4">
            <div className="flex items-start space-x-3">
              <MousePointer2 className="text-emerald-400 shrink-0 mt-1" size={20} />
              <p className="text-slate-300">盡快點擊 <strong className="text-emerald-400">圈圈</strong>。</p>
            </div>
            <div className="flex items-start space-x-3">
              <div className="text-rose-500 font-bold shrink-0 mt-1 w-5 text-center">X</div>
              <p className="text-slate-300">避開 <strong className="text-rose-500">叉叉</strong>。</p>
            </div>
            <div className="flex items-start space-x-3">
              <Info className="text-cyan-400 shrink-0 mt-1" size={20} />
              <p className="text-slate-300">每回合間會有 <strong className="text-white">0.5秒</strong> 的延遲。</p>
            </div>
            <div className="flex items-start space-x-3">
              <Timer className="text-orange-400 shrink-0 mt-1" size={20} />
              <p className="text-slate-300">總共二十秒，時間內盡量點擊圈圈。</p>
            </div>
          </div>

          <Button onClick={startGame} size="lg" className="w-full group">
            <span className="flex items-center justify-center gap-2">
              開始遊戲 <Play size={20} className="group-hover:translate-x-1 transition-transform" />
            </span>
          </Button>

          {highScore > 0 && (
             <div className="text-sm text-slate-500 font-medium">
               本次最高分：<span className="text-emerald-400">{highScore}</span>
             </div>
          )}
        </div>
      )}

      {/* GAME SESSION */}
      {gameState === 'playing' && (
        <GameSession onGameOver={endGame} />
      )}

      {/* GAME OVER SCREEN */}
      {gameState === 'finished' && (
        <div className="max-w-md w-full bg-slate-800 p-8 rounded-3xl shadow-2xl border border-slate-700 text-center space-y-8 animate-pop-in">
          <div className="space-y-2">
            <h2 className="text-3xl font-bold text-white">時間到！</h2>
            <div className="py-8">
               <div className="text-slate-400 text-sm uppercase tracking-widest font-semibold mb-2">最終得分</div>
               <div className="text-7xl font-black text-emerald-400 drop-shadow-lg">{finalScore}</div>
            </div>
            
            {finalScore === highScore && finalScore > 0 && (
              <div className="inline-block px-4 py-1 bg-yellow-500/20 text-yellow-300 rounded-full text-sm font-bold border border-yellow-500/50">
                創新高紀錄！
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 gap-4">
             <Button onClick={startGame} className="w-full">
              <span className="flex items-center justify-center gap-2">
                再玩一次 <RotateCcw size={18} />
              </span>
            </Button>
            <Button variant="secondary" onClick={() => setGameState('start')} className="w-full">
              主選單
            </Button>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;