import { useState, useEffect, useCallback } from 'react'
import GameBoard from './components/GameBoard'
import NextPiece from './components/NextPiece'
import GameStats from './components/GameStats'
import GameOverlay from './components/GameOverlay'
import ControlsLegend from './components/ControlsLegend'
import { useGameLoop } from './hooks/useGameLoop'
import {
	initializeGame,
	isValidPosition,
	placePiece,
	clearLines,
	calculateScore,
	getDropTime,
	rotatePiece,
	tryWallKicks,
	hardDrop,
	getRandomPiece,
	isGameOver,
} from './gameLogic'
import { GAME_CONFIG } from './constants'
import type { GameState } from './types'

function App() {
	const [gameState, setGameState] = useState<GameState>(() => initializeGame())

	const handlePieceDrop = useCallback(() => {
		if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return

		const newPosition = {
			x: gameState.currentPiece.position.x,
			y: gameState.currentPiece.position.y + 1,
		}

		if (isValidPosition(gameState.board, gameState.currentPiece, newPosition)) {
			setGameState(prev => ({
				...prev,
				currentPiece: prev.currentPiece ? {
					...prev.currentPiece,
					position: newPosition,
				} : null,
			}))
		} else {
			// Piece has landed
			const newBoard = placePiece(gameState.board, gameState.currentPiece)
			const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard)
			const points = calculateScore(linesCleared, gameState.level)
			const newLines = gameState.lines + linesCleared
			const newLevel = Math.floor(newLines / GAME_CONFIG.LINES_PER_LEVEL)

			const nextPiece = gameState.nextPiece || getRandomPiece()
			const newNextPiece = getRandomPiece()

			if (isGameOver(clearedBoard, nextPiece)) {
				setGameState(prev => ({
					...prev,
					board: clearedBoard,
					gameOver: true,
				}))
			} else {
				setGameState(prev => ({
					...prev,
					board: clearedBoard,
					currentPiece: nextPiece,
					nextPiece: newNextPiece,
					score: prev.score + points,
					level: newLevel,
					lines: newLines,
				}))
			}
		}
	}, [gameState])

	useGameLoop({
		gameState,
		onUpdate: handlePieceDrop,
		dropTime: getDropTime(gameState.level),
	})

	const handlePieceMove = useCallback((deltaX: number, deltaY: number, _isSoftDrop = false) => {
		if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return

		const newPosition = {
			x: gameState.currentPiece.position.x + deltaX,
			y: gameState.currentPiece.position.y + deltaY,
		}

		if (isValidPosition(gameState.board, gameState.currentPiece, newPosition)) {
			setGameState(prev => ({
				...prev,
				currentPiece: prev.currentPiece ? {
					...prev.currentPiece,
					position: newPosition,
				} : null,
				// Remove the score increment for soft drop
				// score: isSoftDrop ? prev.score + POINTS.SOFT_DROP : prev.score,
			}))
		}
	}, [gameState])

	// Keep this first handleHardDrop function (lines 100-139)
	const handleHardDrop = useCallback(() => {
		if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return
	
		const { newPosition } = hardDrop(gameState.board, gameState.currentPiece)
		// Remove the points calculation for hard drop
		// const points = dropDistance * POINTS.HARD_DROP
	
		// Place piece immediately and handle all game state updates
		const newBoard = placePiece(gameState.board, {
			...gameState.currentPiece,
			position: newPosition,
		})
		const { newBoard: clearedBoard, linesCleared } = clearLines(newBoard)
		const linePoints = calculateScore(linesCleared, gameState.level)
		const newLines = gameState.lines + linesCleared
		const newLevel = Math.floor(newLines / GAME_CONFIG.LINES_PER_LEVEL)
	
		const nextPiece = gameState.nextPiece || getRandomPiece()
		const newNextPiece = getRandomPiece()
	
		if (isGameOver(clearedBoard, nextPiece)) {
			setGameState(prev => ({
				...prev,
				board: clearedBoard,
				gameOver: true,
				// Remove points from hard drop
				score: prev.score + linePoints,
			}))
		} else {
			setGameState(prev => ({
				...prev,
				board: clearedBoard,
				currentPiece: nextPiece,
				nextPiece: newNextPiece,
				// Remove points from hard drop
				score: prev.score + linePoints,
				level: newLevel,
				lines: newLines,
			}))
		}
	}, [gameState])
	
	const handlePieceRotation = useCallback(() => {
		if (!gameState.currentPiece || gameState.gameOver || gameState.paused) return

		const rotatedPiece = rotatePiece(gameState.currentPiece)
		
		if (isValidPosition(gameState.board, rotatedPiece, rotatedPiece.position)) {
			setGameState(prev => ({
				...prev,
				currentPiece: rotatedPiece,
			}))
		} else {
			// Try wall kicks
			const kickedPosition = tryWallKicks(gameState.board, gameState.currentPiece, rotatedPiece)
			if (kickedPosition !== null && kickedPosition !== undefined) {
				setGameState(prev => ({
					...prev,
					currentPiece: {
						...rotatedPiece,
						position: kickedPosition,
					},
				}))
			}
		}
	}, [gameState])

	// DELETE the second handleHardDrop function (lines 160-195)
	// const handleHardDrop = useCallback(() => { ... }, [gameState])

	const handleTogglePause = useCallback(() => {
		if (gameState.gameOver) return

		setGameState(prev => ({ ...prev, paused: !prev.paused }))
	}, [gameState.gameOver])

	const handleGameRestart = useCallback(() => {
		setGameState(initializeGame())
	}, [])

	useEffect(() => {
		const handleKeyPress = (event: KeyboardEvent) => {
			switch (event.key.toLowerCase()) {
				case 'arrowleft':
					event.preventDefault()
					handlePieceMove(-1, 0)
					break
				case 'arrowright':
					event.preventDefault()
					handlePieceMove(1, 0)
					break
				case 'arrowdown':
					event.preventDefault()
					handlePieceMove(0, 1, true)
					break
				case 'arrowup':
					event.preventDefault()
					handlePieceRotation()
					break
				case ' ':
					event.preventDefault()
					handleHardDrop()
					break
				case 'p':
					event.preventDefault()
					handleTogglePause()
					break
			}
		}

		window.addEventListener('keydown', handleKeyPress)
		return () => window.removeEventListener('keydown', handleKeyPress)
	}, [handlePieceMove, handlePieceRotation, handleHardDrop, handleTogglePause])

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-black text-white font-mono">
			{/* Animated blob background */}
			<div className="fixed inset-0 overflow-hidden pointer-events-none">
				{/* Blob 1 */}
				<div 
					className="absolute top-1/4 left-1/4 w-96 h-96 bg-gradient-to-r from-cyan-400/20 to-blue-500/20 rounded-full blur-3xl"
					style={{ 
						animation: 'blob1 20s infinite ease-in-out',
						transform: 'translate(-50%, -50%)'
					}} 
				/>
				
				{/* Blob 2 */}
				<div 
					className="absolute top-3/4 right-1/4 w-80 h-80 bg-gradient-to-r from-magenta-400/20 to-purple-500/20 rounded-full blur-3xl"
					style={{ 
						animation: 'blob2 25s infinite ease-in-out reverse',
						transform: 'translate(50%, 50%)'
					}} 
				/>
				
				{/* Blob 3 */}
				<div 
					className="absolute top-1/2 left-1/2 w-72 h-72 bg-gradient-to-r from-green-400/15 to-teal-500/15 rounded-full blur-3xl"
					style={{ 
						animation: 'blob3 30s infinite ease-in-out',
						transform: 'translate(-50%, -50%)'
					}} 
				/>
				
				{/* Blob 4 */}
				<div 
					className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-gradient-to-r from-yellow-400/10 to-orange-500/10 rounded-full blur-3xl"
					style={{ 
						animation: 'blob4 22s infinite ease-in-out reverse',
						transform: 'translate(-50%, 50%)'
					}} 
				/>
			</div>

			<div className="relative z-10 container mx-auto px-4 py-8">
				<header className="text-center mb-8">
					<h1 className="text-6xl font-bold bg-gradient-to-r from-cyan-400 via-magenta-400 to-green-400 bg-clip-text text-transparent mb-4 tracking-wider shadow-2xl">
						CYBER TETRIS
					</h1>
					<div className="h-1 w-32 mx-auto bg-gradient-to-r from-cyan-400 to-magenta-400 rounded-full shadow-[0_0_10px_rgba(0,255,255,0.8)]" />
				</header>

				<div className="grid grid-cols-1 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
					{/* Left sidebar */}
					<div className="space-y-6">
						<NextPiece nextPiece={gameState.nextPiece} />
						<ControlsLegend />
					</div>

					{/* Game board */}
					<div className="lg:col-span-2 flex justify-center">
						<div className="relative">
							<GameBoard board={gameState.board} currentPiece={gameState.currentPiece} />
							<GameOverlay
								gameOver={gameState.gameOver}
								paused={gameState.paused}
								onRestart={handleGameRestart}
							/>
						</div>
					</div>

					{/* Right sidebar */}
					<div>
						<GameStats
							score={gameState.score}
							level={gameState.level}
							lines={gameState.lines}
						/>
					</div>
				</div>

				<footer className="text-center mt-8 text-gray-400">
					<p className="text-sm">
						Use arrow keys to move • SPACE for hard drop • P to pause
					</p>
				</footer>
			</div>
		</div>
	)
}

export default App