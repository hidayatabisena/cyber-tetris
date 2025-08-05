import { Component, ErrorInfo, ReactNode } from 'react'

interface Props {
	children: ReactNode
}

interface State {
	hasError: boolean
	error?: Error
}

export class ErrorBoundary extends Component<Props, State> {
	constructor(props: Props) {
		super(props)
		this.state = { hasError: false }
	}

	static getDerivedStateFromError(error: Error): State {
		return { hasError: true, error }
	}

	componentDidCatch(error: Error, errorInfo: ErrorInfo) {
		console.error('Game error:', error, errorInfo)
	}

	render() {
		if (this.state.hasError) {
			return (
				<div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
					<div className="text-center">
						<h1 className="text-4xl font-bold mb-4">Game Error</h1>
						<p className="text-gray-400 mb-4">Something went wrong. Please refresh the page.</p>
						<button 
							className="px-4 py-2 bg-cyan-500 text-white rounded hover:bg-cyan-600"
							onClick={() => window.location.reload()}
						>
							Refresh Page
						</button>
					</div>
				</div>
			)
		}

		return this.props.children
	}
}