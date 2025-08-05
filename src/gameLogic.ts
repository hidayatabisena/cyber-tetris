import { BOARD_WIDTH, BOARD_HEIGHT, PIECES, COLORS, TETROMINO_TYPES, POINTS, LINES_PER_LEVEL, INITIAL_DROP_TIME, LEVEL_SPEED_INCREASE } from './constants';
import type { GameState, Piece, Position, TetrominoType } from './types';

export function createEmptyBoard(): string[][] {
  return Array(BOARD_HEIGHT).fill(null).map(() => Array(BOARD_WIDTH).fill(''));
}

export function getRandomPiece(): Piece {
  const type = TETROMINO_TYPES[Math.floor(Math.random() * TETROMINO_TYPES.length)] as TetrominoType;
  return {
    shape: PIECES[type],
    position: { x: Math.floor(BOARD_WIDTH / 2) - Math.floor(PIECES[type][0].length / 2), y: 0 },
    color: COLORS[type],
  };
}

export function rotatePiece(piece: Piece): Piece {
  const rotated = piece.shape[0].map((_, index) =>
    piece.shape.map(row => row[index]).reverse()
  );
  return { ...piece, shape: rotated };
}

export function isValidPosition(board: string[][], piece: Piece, newPosition: Position): boolean {
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const newX = newPosition.x + x;
        const newY = newPosition.y + y;
        
        if (newX < 0 || newX >= BOARD_WIDTH || newY >= BOARD_HEIGHT) {
          return false;
        }
        
        if (newY >= 0 && board[newY][newX]) {
          return false;
        }
      }
    }
  }
  return true;
}

export function placePiece(board: string[][], piece: Piece): string[][] {
  const newBoard = board.map(row => [...row]);
  
  for (let y = 0; y < piece.shape.length; y++) {
    for (let x = 0; x < piece.shape[y].length; x++) {
      if (piece.shape[y][x]) {
        const boardY = piece.position.y + y;
        const boardX = piece.position.x + x;
        if (boardY >= 0 && boardY < BOARD_HEIGHT && boardX >= 0 && boardX < BOARD_WIDTH) {
          newBoard[boardY][boardX] = piece.color;
        }
      }
    }
  }
  
  return newBoard;
}

export function clearLines(board: string[][]): { newBoard: string[][]; linesCleared: number } {
  const newBoard = board.filter(row => row.some(cell => !cell));
  const linesCleared = BOARD_HEIGHT - newBoard.length;
  
  while (newBoard.length < BOARD_HEIGHT) {
    newBoard.unshift(Array(BOARD_WIDTH).fill(''));
  }
  
  return { newBoard, linesCleared };
}

export function calculateScore(linesCleared: number, level: number, isSoftDrop: boolean = false, isHardDrop: boolean = false, dropDistance: number = 0): number {
  let points = 0;
  
  if (linesCleared === 1) points = POINTS.SINGLE;
  else if (linesCleared === 2) points = POINTS.DOUBLE;
  else if (linesCleared === 3) points = POINTS.TRIPLE;
  else if (linesCleared === 4) points = POINTS.TETRIS;
  
  if (isSoftDrop) points += POINTS.SOFT_DROP;
  if (isHardDrop) points += POINTS.HARD_DROP * dropDistance;
  
  return points * (level + 1);
}

export function getDropTime(level: number): number {
  return Math.max(INITIAL_DROP_TIME - (level * LEVEL_SPEED_INCREASE), 50);
}

export function tryWallKicks(board: string[][], piece: Piece, rotatedPiece: Piece): Position | null {
  const wallKicks = [
    { x: 0, y: 0 },   // No kick
    { x: -1, y: 0 },  // Left
    { x: 1, y: 0 },   // Right
    { x: 0, y: -1 },  // Up
    { x: -1, y: -1 }, // Left + Up
    { x: 1, y: -1 },  // Right + Up
  ];
  
  for (const kick of wallKicks) {
    const newPosition = {
      x: piece.position.x + kick.x,
      y: piece.position.y + kick.y,
    };
    
    if (isValidPosition(board, rotatedPiece, newPosition)) {
      return newPosition;
    }
  }
  
  return null;
}

export function hardDrop(board: string[][], piece: Piece): { newPosition: Position; dropDistance: number } {
  let newY = piece.position.y;
  let dropDistance = 0;
  
  while (isValidPosition(board, piece, { x: piece.position.x, y: newY + 1 })) {
    newY++;
    dropDistance++;
  }
  
  return {
    newPosition: { x: piece.position.x, y: newY },
    dropDistance,
  };
}

export function isGameOver(board: string[][], piece: Piece): boolean {
  return !isValidPosition(board, piece, piece.position);
}

export function initializeGame(): GameState {
  return {
    board: createEmptyBoard(),
    currentPiece: getRandomPiece(),
    nextPiece: getRandomPiece(),
    score: 0,
    level: 0,
    lines: 0,
    gameOver: false,
    paused: false,
    lastDrop: Date.now(),
  };
}