import React from 'react';
import { SoundOption } from '../types';
import { SOUND_OPTIONS } from '../hooks/useAudio';

interface Props {
  selected: SoundOption;
  isPlaying: boolean;
  volume: number;
  onSelect: (s: SoundOption) => void;
  onTogglePlay: () => void;
  onStop: () => void;
  onVolumeChange: (v: number) => void;
}

export const SoundPanel: React.FC<Props> = ({
  selected, isPlaying, volume, onSelect, onTogglePlay, onStop, onVolumeChange,
}) => {
  return (
    <div className="sound-panel">
      <div className="spec-row">
        <span className="config-label" id="snd-label">Background sound</span>
        <div className="chips" role="group" aria-labelledby="snd-label">
          {SOUND_OPTIONS.map(s => (
            <button
              key={s.id}
              className={`chip ${selected === s.id ? 'on' : ''}`}
              aria-pressed={selected === s.id}
              onClick={() => onSelect(s.id)}
            >
              {s.label}
            </button>
          ))}
        </div>

        {selected !== 'none' && (
          <div className="sound-controls">
            <button className="btn btn-sm" onClick={onTogglePlay}>
              {isPlaying ? 'Pause' : 'Play'}
            </button>
            <button className="btn btn-sm" onClick={onStop}>Stop</button>
            <div className="volume-row">
              <label className="config-label" htmlFor="vol">Vol</label>
              <input
                id="vol"
                type="range"
                className="volume-slider"
                min={0}
                max={1}
                step={0.01}
                value={volume}
                onChange={e => onVolumeChange(parseFloat(e.target.value))}
              />
              <span className="num" style={{ fontSize: 12, minWidth: 34, textAlign: 'right' }}>
                {Math.round(volume * 100)}
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
