import { useEffect } from 'react'
import { KEYBOARD_CONTROLS } from '../constants'

interface UseKeyboardControlsProps {
	onMoveLeft: () => void
	onMoveRight: () => void
	onMoveDown: () => void
	onRotate: () => void
	onHardDrop: () => void
	onPause: () => void
	onRestart?: () => void
}

export function useKeyboardControls({
	onMoveLeft,
	onMoveRight,
	onMoveDown,
	onRotate,
	onHardDrop,
	onPause,
	onRestart,
}: UseKeyboardControlsProps) {
	useEffect(() => {
		const handleKeyPress = (event: KeyboardEvent) => {
			const key = event.key.toLowerCase()
			
			switch (key) {
				case KEYBOARD_CONTROLS.MOVE_LEFT:
					event.preventDefault()
					onMoveLeft()
					break
				case KEYBOARD_CONTROLS.MOVE_RIGHT:
					event.preventDefault()
					onMoveRight()
					break
				case KEYBOARD_CONTROLS.MOVE_DOWN:
					event.preventDefault()
					onMoveDown()
					break
				case KEYBOARD_CONTROLS.ROTATE:
					event.preventDefault()
					onRotate()
					break
				case KEYBOARD_CONTROLS.HARD_DROP:
					event.preventDefault()
					onHardDrop()
					break
				case KEYBOARD_CONTROLS.PAUSE:
					event.preventDefault()
					onPause()
					break
				case KEYBOARD_CONTROLS.RESTART:
					if (onRestart) {
						event.preventDefault()
						onRestart()
					}
					break
			}
		}

		window.addEventListener('keydown', handleKeyPress)
		return () => window.removeEventListener('keydown', handleKeyPress)
	}, [onMoveLeft, onMoveRight, onMoveDown, onRotate, onHardDrop, onPause, onRestart])
}