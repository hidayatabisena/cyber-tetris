import React from 'react';
import type { Piece } from '../types';

interface NextPieceProps {
  nextPiece: Piece | null;
}

export default function NextPiece({ nextPiece }: NextPieceProps) {
  if (!nextPiece) return null;

  return (
    <div className="bg-gray-900 bg-opacity-80 p-4 rounded-lg border border-cyan-400 shadow-[0_0_15px_rgba(0,255,255,0.3)]">
      <h3 className="text-cyan-400 font-bold mb-3 text-center tracking-wider">NEXT</h3>
      <div className="flex justify-center">
        <div 
          className="grid gap-[1px] bg-gray-800 p-2 rounded"
          style={{
            gridTemplateColumns: `repeat(${nextPiece.shape[0].length}, 1fr)`,
            gridTemplateRows: `repeat(${nextPiece.shape.length}, 1fr)`,
          }}
        >
          {nextPiece.shape.map((row, y) =>
            row.map((cell, x) => (
              <div
                key={`${x}-${y}`}
                className={`w-4 h-4 border border-gray-700 transition-all duration-300 ${
                  cell ? 'shadow-[0_0_8px_rgba(0,255,255,0.6)] animate-pulse' : ''
                }`}
                style={{
                  backgroundColor: cell ? nextPiece.color : 'transparent',
                  boxShadow: cell 
                    ? `0 0 8px ${nextPiece.color}, inset 0 0 8px rgba(255,255,255,0.2)` 
                    : 'none',
                }}
              />
            ))
          )}
        </div>
      </div>
    </div>
  );
}