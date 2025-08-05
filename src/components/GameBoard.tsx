import { BOARD_WIDTH, BOARD_HEIGHT } from '../constants';
import type { Piece } from '../types';

interface GameBoardProps {
  board: string[][];
  currentPiece: Piece | null;
}

export default function GameBoard({ board, currentPiece }: GameBoardProps) {
  // Create a display board that includes the current piece
  const displayBoard = board.map(row => [...row]);
  
  if (currentPiece) {
    for (let y = 0; y < currentPiece.shape.length; y++) {
      for (let x = 0; x < currentPiece.shape[y].length; x++) {
        if (currentPiece.shape[y][x]) {
          const boardY = currentPiece.position.y + y;
          const boardX = currentPiece.position.x + x;
          if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
            displayBoard[boardY][boardX] = currentPiece.color;
          }
        }
      }
    }
  }

  return (
    <div className="relative">
      <div 
        className="grid gap-[1px] bg-gray-900 p-2 rounded-lg border-2 border-cyan-400 shadow-[0_0_20px_rgba(0,255,255,0.5)]"
        style={{
          gridTemplateColumns: `repeat(${BOARD_WIDTH}, 1fr)`,
          gridTemplateRows: `repeat(${BOARD_HEIGHT}, 1fr)`,
        }}
      >
        {displayBoard.map((row, y) =>
          row.map((cell, x) => (
            <div
              key={`${x}-${y}`}
              className={`w-6 h-6 border border-gray-700 transition-all duration-150 ${
                cell 
                  ? 'shadow-[0_0_10px_rgba(0,255,255,0.8)] border-white' 
                  : 'bg-gray-800 bg-opacity-30'
              }`}
              style={{
                backgroundColor: cell || 'transparent',
                boxShadow: cell 
                  ? `0 0 10px ${cell}, inset 0 0 10px rgba(255,255,255,0.2)` 
                  : 'none',
              }}
            />
          ))
        )}
      </div>
      
      {/* Grid overlay effect */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(rgba(0,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px',
        }}
      />
    </div>
  );
}