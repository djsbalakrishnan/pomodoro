import React from 'react';

interface Props {
  duration: number;
  reason: string;
  disabled: boolean;
  onDurationChange: (v: number) => void;
  onReasonChange: (v: string) => void;
}

const DURATIONS = [15, 20, 25, 30, 45, 60];

export const SessionConfig: React.FC<Props> = ({
  duration, reason, disabled, onDurationChange, onReasonChange,
}) => {
  return (
    <div className="session-config">
      <div className="spec-row">
        <span className="config-label" id="dur-label">Duration, minutes</span>
        <div className="chips" role="group" aria-labelledby="dur-label">
          {DURATIONS.map(d => (
            <button
              key={d}
              className={`chip ${duration === d ? 'on' : ''}`}
              aria-pressed={duration === d}
              onClick={() => onDurationChange(d)}
              disabled={disabled}
            >
              {d}
            </button>
          ))}
          <input
            type="number"
            className="field mini"
            value={duration}
            min={1}
            max={120}
            disabled={disabled}
            aria-label="Custom duration in minutes"
            onChange={e => {
              const v = parseInt(e.target.value, 10);
              if (v > 0 && v <= 120) onDurationChange(v);
            }}
          />
        </div>
      </div>

      <div className="spec-row">
        <label className="config-label" htmlFor="task">Task, optional</label>
        <input
          id="task"
          type="text"
          className="field"
          placeholder="What is this session for"
          value={reason}
          disabled={disabled}
          onChange={e => onReasonChange(e.target.value)}
          maxLength={120}
        />
      </div>
    </div>
  );
};
