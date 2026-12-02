import React, { useState, useCallback, useRef } from 'react';
import './App.css';
import { Timer } from './components/Timer';
import { SessionConfig } from './components/SessionConfig';
import { SoundPanel } from './components/SoundPanel';
import { Stats } from './components/Stats';
import { useTimer } from './hooks/useTimer';
import { useAudio } from './hooks/useAudio';
import { useStats } from './hooks/useStats';
import { addRecord } from './storage';
import { PomodoroRecord } from './types';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

function playChime() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const frequencies = [523, 659, 784];
    frequencies.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.3);
      gain.gain.linearRampToValueAtTime(0.3, ctx.currentTime + i * 0.3 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.3 + 0.8);
      osc.start(ctx.currentTime + i * 0.3);
      osc.stop(ctx.currentTime + i * 0.3 + 0.8);
    });
  } catch {}
}

export default function App() {
  const [duration, setDuration] = useState(25);
  const [reason, setReason] = useState('');
  const [statsRefresh, setStatsRefresh] = useState(0);
  const [activeTab, setActiveTab] = useState<'timer' | 'stats'>('timer');
  const reasonRef = useRef(reason);
  reasonRef.current = reason;
  const durationRef = useRef(duration);
  durationRef.current = duration;

  const handleComplete = useCallback(() => {
    playChime();
    const record: PomodoroRecord = {
      id: generateId(),
      completedAt: Date.now(),
      reason: reasonRef.current,
      durationMinutes: durationRef.current,
    };
    addRecord(record);
    setStatsRefresh(n => n + 1);
  }, []);

  const { timeLeft, state, progress, start, pause, reset } = useTimer(duration, handleComplete);
  const audio = useAudio();
  const stats = useStats(statsRefresh);

  const isActive = state === 'running' || state === 'paused';

  const toggleTheme = () => {
    const root = document.documentElement;
    const cur = root.getAttribute('data-theme') ||
      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch {}
  };

  return (
    <div className="app">
      <header className="site-head">
        <div className="wrap">
          <div className="brand">
            <span className="mark" aria-hidden="true">DSB</span>
            <span>Pomodoro</span>
          </div>
          <div className="head-right">
            <nav className="tabs" aria-label="Views">
              <button
                className={`tab ${activeTab === 'timer' ? 'on' : ''}`}
                aria-current={activeTab === 'timer' ? 'page' : undefined}
                onClick={() => setActiveTab('timer')}
              >
                Timer
              </button>
              <button
                className={`tab ${activeTab === 'stats' ? 'on' : ''}`}
                aria-current={activeTab === 'stats' ? 'page' : undefined}
                onClick={() => setActiveTab('stats')}
              >
                Stats{stats.today > 0 && <span className="count num">{stats.today}</span>}
              </button>
            </nav>
            <button className="theme-btn" type="button" aria-label="Switch colour theme" onClick={toggleTheme}>
              <svg className="i-moon" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" aria-hidden="true">
                <path d="M13.5 9.6A5.8 5.8 0 0 1 6.4 2.5a5.8 5.8 0 1 0 7.1 7.1Z" />
              </svg>
              <svg className="i-sun" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                <circle cx="8" cy="8" r="3.1" />
                <path d="M8 1v1.6M8 13.4V15M15 8h-1.6M2.6 8H1M12.9 3.1l-1.1 1.1M4.2 11.8l-1.1 1.1M12.9 12.9l-1.1-1.1M4.2 4.2 3.1 3.1" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      <main className="app-main wrap">
        {activeTab === 'timer' && (
          <div className="timer-page">
            <div className="timer-side">
              <section>
                <div className="sec-head">
                  <span className="idx">01</span>
                  <h2>Session</h2>
                  <span className="aside num">{duration} min</span>
                </div>
                <SessionConfig
                  duration={duration}
                  reason={reason}
                  disabled={isActive}
                  onDurationChange={v => { setDuration(v); }}
                  onReasonChange={setReason}
                />
              </section>

              <section>
                <div className="sec-head">
                  <span className="idx">02</span>
                  <h2>Sound</h2>
                  <span className="aside">Optional</span>
                </div>
                <SoundPanel
                  selected={audio.selectedSound}
                  isPlaying={audio.isPlaying}
                  volume={audio.volume}
                  onSelect={audio.setSelectedSound}
                  onTogglePlay={audio.togglePlay}
                  onStop={audio.stop}
                  onVolumeChange={audio.setVolume}
                />
              </section>
            </div>

            <div className="timer-main">
              <Timer
                timeLeft={timeLeft}
                state={state}
                progress={progress}
                onStart={start}
                onPause={pause}
                onReset={reset}
              />
            </div>
          </div>
        )}

        {activeTab === 'stats' && (
          <Stats
            today={stats.today}
            week={stats.week}
            month={stats.month}
            year={stats.year}
            recentRecords={stats.recentRecords}
          />
        )}
      </main>

      <footer className="wrap foot">
        <span className="legend">Pomodoro</span>
        <span className="legend">Sessions are kept in this browser only</span>
      </footer>
    </div>
  );
}
