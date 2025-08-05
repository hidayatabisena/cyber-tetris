export const GAME_CONFIG = {
	BOARD_WIDTH: 10,
	BOARD_HEIGHT: 20,
	INITIAL_DROP_TIME: 1000,
	LEVEL_SPEED_INCREASE: 50,
	LINES_PER_LEVEL: 10,
} as const

export const COLORS = {
	I: '#00f0ff',
	O: '#ffff00',
	T: '#ff00cc',
	S: '#39ff14',
	Z: '#ff1493',
	J: '#0080ff',
	L: '#ff8c00',
} as const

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
} as const

export const TETROMINO_TYPES: (keyof typeof PIECES)[] = ['I', 'O', 'T', 'S', 'Z', 'J', 'L']

export const POINTS = {
	SINGLE: 100,
	DOUBLE: 300,
	TRIPLE: 500,
	TETRIS: 800,
	SOFT_DROP: 1,
	HARD_DROP: 2,
} as const

export const KEYBOARD_CONTROLS = {
	MOVE_LEFT: 'arrowleft',
	MOVE_RIGHT: 'arrowright',
	MOVE_DOWN: 'arrowdown',
	ROTATE: 'arrowup',
	HARD_DROP: ' ',
	PAUSE: 'p',
	RESTART: 'r',
} as const