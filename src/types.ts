export interface Position {
	x: number
	y: number
}

export interface Piece {
	shape: readonly (readonly number[])[]
	position: Position
	color: string
	type: TetrominoType
}

export interface GameState {
	board: string[][]
	currentPiece: Piece | null
	nextPiece: Piece | null
	score: number
	level: number
	lines: number
	gameOver: boolean
	paused: boolean
	lastDrop: number
}

export type TetrominoType = 'I' | 'O' | 'T' | 'S' | 'Z' | 'J' | 'L'

export interface GameConfig {
	boardWidth: number
	boardHeight: number
	initialDropTime: number
	levelSpeedIncrease: number
	linesPerLevel: number
}

export interface ScorePoints {
	SINGLE: number
	DOUBLE: number
	TRIPLE: number
	TETRIS: number
	SOFT_DROP: number
	HARD_DROP: number
}

export interface KeyboardControls {
	moveLeft: string
	moveRight: string
	moveDown: string
	rotate: string
	hardDrop: string
	pause: string
	restart: string
}