import React from 'react';

interface GameOverlayProps {
  gameOver: boolean;
  paused: boolean;
  onRestart: () => void;
}

export default function GameOverlay({ gameOver, paused, onRestart }: GameOverlayProps) {
  if (!gameOver && !paused) return null;

  return (
    <div className="absolute inset-0 bg-black bg-opacity-80 flex items-center justify-center z-10 backdrop-blur-sm">
      <div className="text-center">
        {gameOver ? (
          <>
            <h2 className="text-6xl font-bold text-red-400 mb-4 animate-pulse tracking-wider shadow-[0_0_20px_rgba(255,0,0,0.8)]">
              GAME OVER
            </h2>
            <button
              onClick={onRestart}
              className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-3 px-8 rounded-lg text-xl transition-all duration-300 shadow-[0_0_20px_rgba(0,255,255,0.5)] hover:shadow-[0_0_30px_rgba(0,255,255,0.8)] transform hover:scale-105"
            >
              RESTART
            </button>
          </>
        ) : (
          <h2 className="text-6xl font-bold text-cyan-400 animate-pulse tracking-wider shadow-[0_0_20px_rgba(0,255,255,0.8)]">
            PAUSED
          </h2>
        )}
        <p className="text-gray-300 mt-4 text-lg">
          {gameOver ? 'Press RESTART to play again' : 'Press P to resume'}
        </p>
      </div>
    </div>
  );
}