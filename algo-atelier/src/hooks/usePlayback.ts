'use client';

import { useState, useCallback, useRef, useEffect } from 'react';
import { SortStep } from '@/lib/algorithms/bubble-sort';

export interface PlaybackState {
  currentStepIndex: number;
  isPlaying: boolean;
  speed: number; // multiplier (0.5, 1, 2, 4)
  steps: SortStep[];
}

export interface PlaybackActions {
  play: () => void;
  pause: () => void;
  next: () => void;
  previous: () => void;
  restart: () => void;
  setSpeed: (speed: number) => void;
  setSteps: (steps: SortStep[]) => void;
  goToStep: (index: number) => void;
}

export function usePlayback(initialSteps: SortStep[] = []): [PlaybackState, PlaybackActions] {
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [steps, setSteps] = useState<SortStep[]>(initialSteps);

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const isPlayingRef = useRef(isPlaying);
  const speedRef = useRef(speed);
  const currentStepIndexRef = useRef(currentStepIndex);

  // Keep refs in sync
  useEffect(() => {
    isPlayingRef.current = isPlaying;
  }, [isPlaying]);

  useEffect(() => {
    speedRef.current = speed;
  }, [speed]);

  useEffect(() => {
    currentStepIndexRef.current = currentStepIndex;
  }, [currentStepIndex]);

  const clearIntervalIfExists = useCallback(() => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  }, []);

  const play = useCallback(() => {
    if (isPlaying) return;
    if (currentStepIndexRef.current >= steps.length - 1) return;

    setIsPlaying(true);
    clearIntervalIfExists();

    intervalRef.current = setInterval(() => {
      setCurrentStepIndex(prev => {
        const next = prev + 1;
        if (next >= steps.length - 1) {
          clearIntervalIfExists();
          setIsPlaying(false);
          return steps.length - 1;
        }
        return next;
      });
    }, 1000 / speedRef.current);
  }, [steps.length, clearIntervalIfExists]);

  const pause = useCallback(() => {
    setIsPlaying(false);
    clearIntervalIfExists();
  }, [clearIntervalIfExists]);

  const next = useCallback(() => {
    setCurrentStepIndex(prev => Math.min(prev + 1, steps.length - 1));
  }, [steps.length]);

  const previous = useCallback(() => {
    setCurrentStepIndex(prev => Math.max(prev - 1, 0));
  }, []);

  const restart = useCallback(() => {
    setCurrentStepIndex(0);
    pause();
  }, [pause]);

  const goToStep = useCallback((index: number) => {
    setCurrentStepIndex(Math.max(0, Math.min(index, steps.length - 1)));
  }, [steps.length]);

  const handleSetSteps = useCallback((newSteps: SortStep[]) => {
    setSteps(newSteps);
    setCurrentStepIndex(0);
    pause();
  }, [pause]);

  const handleSetSpeed = useCallback((newSpeed: number) => {
    setSpeed(newSpeed);
    if (isPlaying) {
      pause();
      play();
    }
  }, [isPlaying, play, pause]);

  // Cleanup on unmount
  useEffect(() => {
    return () => clearIntervalIfExists();
  }, [clearIntervalIfExists]);

  // Pause when steps change
  useEffect(() => {
    if (isPlaying && currentStepIndex >= steps.length - 1) {
      pause();
    }
  }, [steps.length, currentStepIndex, isPlaying, pause]);

  return [
    {
      currentStepIndex,
      isPlaying,
      speed,
      steps,
    },
    {
      play,
      pause,
      next,
      previous,
      restart,
      setSpeed: handleSetSpeed,
      setSteps: handleSetSteps,
      goToStep,
    },
  ];
}