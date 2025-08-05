import { useEffect, useRef, useCallback } from 'react';
import type { GameState } from '../types';

interface UseGameLoopProps {
  gameState: GameState;
  onUpdate: () => void;
  dropTime: number;
}

export function useGameLoop({ gameState, onUpdate, dropTime }: UseGameLoopProps) {
  const requestRef = useRef<number>();
  const previousTimeRef = useRef<number>();
  const lastDropRef = useRef<number>(Date.now());

  const animate = useCallback((time: number) => {
    if (previousTimeRef.current !== undefined) {
      if (!gameState.paused && !gameState.gameOver) {
        const now = Date.now();
        if (now - lastDropRef.current >= dropTime) {
          onUpdate();
          lastDropRef.current = now;
        }
      }
    }
    previousTimeRef.current = time;
    requestRef.current = requestAnimationFrame(animate);
  }, [gameState.paused, gameState.gameOver, dropTime, onUpdate]);

  useEffect(() => {
    requestRef.current = requestAnimationFrame(animate);
    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [animate]);

  useEffect(() => {
    lastDropRef.current = Date.now();
  }, [gameState.paused]);
}