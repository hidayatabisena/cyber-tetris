import React from 'react';

interface GameStatsProps {
  score: number;
  level: number;
  lines: number;
}

export default function GameStats({ score, level, lines }: GameStatsProps) {
  return (
    <div className="space-y-4">
      <div className="bg-gray-900 bg-opacity-80 p-4 rounded-lg border border-magenta-400 shadow-[0_0_15px_rgba(255,0,204,0.3)]">
        <h3 className="text-magenta-400 font-bold mb-2 tracking-wider">SCORE</h3>
        <p className="text-2xl font-mono text-white font-bold tracking-wider">
          {score.toLocaleString()}
        </p>
      </div>
      
      <div className="bg-gray-900 bg-opacity-80 p-4 rounded-lg border border-green-400 shadow-[0_0_15px_rgba(57,255,20,0.3)]">
        <h3 className="text-green-400 font-bold mb-2 tracking-wider">LEVEL</h3>
        <p className="text-2xl font-mono text-white font-bold tracking-wider">
          {level}
        </p>
      </div>
      
      <div className="bg-gray-900 bg-opacity-80 p-4 rounded-lg border border-yellow-400 shadow-[0_0_15px_rgba(255,255,0,0.3)]">
        <h3 className="text-yellow-400 font-bold mb-2 tracking-wider">LINES</h3>
        <p className="text-2xl font-mono text-white font-bold tracking-wider">
          {lines}
        </p>
      </div>
    </div>
  );
}