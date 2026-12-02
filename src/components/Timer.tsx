import React from 'react';
import { TimerState } from '../types';
import { ProgressRing } from './ProgressRing';

interface Props {
  timeLeft: number; // seconds
  state: TimerState;
  progress: number;
  onStart: () => void;
  onPause: () => void;
  onReset: () => void;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60).toString().padStart(2, '0');
  const s = (seconds % 60).toString().padStart(2, '0');
  return `${m}:${s}`;
}

const LABELS: Record<string, string> = { idle: 'Ready', running: 'Focus', paused: 'Paused', completed: 'Complete' };

export const Timer: React.FC<Props> = ({ timeLeft, state, progress, onStart, onPause, onReset }) => {
  const ringColor =
    state === 'completed' ? 'var(--ok)' : state === 'running' ? 'var(--accent)' : 'var(--ink-3)';
  const labelClass =
    state === 'completed' ? 'done' : state === 'running' ? 'live' : '';

  return (
    <div className="timer-container">
      <ProgressRing progress={progress} color={ringColor}>
        <div className="timer-display" role="timer" aria-live="off">
          <span className="timer-time">{formatTime(timeLeft)}</span>
          <span className={`timer-state-label ${labelClass}`}>{LABELS[state] ?? state}</span>
        </div>
      </ProgressRing>

      <div className="timer-controls">
        {state === 'idle' && (
          <button className="btn btn-primary" onClick={onStart}>Start</button>
        )}
        {state === 'running' && (
          <>
            <button className="btn" onClick={onPause}>Pause</button>
            <button className="btn" onClick={onReset}>Reset</button>
          </>
        )}
        {state === 'paused' && (
          <>
            <button className="btn btn-primary" onClick={onStart}>Resume</button>
            <button className="btn" onClick={onReset}>Reset</button>
          </>
        )}
        {state === 'completed' && (
          <button className="btn btn-primary" onClick={onReset}>New session</button>
        )}
      </div>
    </div>
  );
};
