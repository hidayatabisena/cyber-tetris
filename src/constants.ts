export const BOARD_WIDTH = 10;
export const BOARD_HEIGHT = 20;

export const COLORS = {
  I: '#00f0ff', // Cyan
  O: '#ffff00', // Yellow
  T: '#ff00cc', // Magenta
  S: '#39ff14', // Neon Green
  Z: '#ff1493', // Hot Pink
  J: '#0080ff', // Electric Blue
  L: '#ff8c00', // Orange
};

export const PIECES = {
  I: [
    [0, 0, 0, 0],
    [1, 1, 1, 1],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
  ],
  O: [
    [1, 1],
    [1, 1],
  ],
  T: [
    [0, 1, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  S: [
    [0, 1, 1],
    [1, 1, 0],
    [0, 0, 0],
  ],
  Z: [
    [1, 1, 0],
    [0, 1, 1],
    [0, 0, 0],
  ],
  J: [
    [1, 0, 0],
    [1, 1, 1],
    [0, 0, 0],
  ],
  L: [
    [0, 0, 1],
    [1, 1, 1],
    [0, 0, 0],
  ],
};

export const TETROMINO_TYPES: (keyof typeof PIECES)[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

export const INITIAL_DROP_TIME = 1000;
export const LEVEL_SPEED_INCREASE = 50;
export const LINES_PER_LEVEL = 10;

export const POINTS = {
  SINGLE: 100,
  DOUBLE: 300,
  TRIPLE: 500,
  TETRIS: 800,
  SOFT_DROP: 1,
  HARD_DROP: 2,
};