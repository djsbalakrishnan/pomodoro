import React from 'react';
import { format } from 'date-fns';
import { PomodoroRecord } from '../types';

interface Props {
  today: number;
  week: number;
  month: number;
  year: number;
  recentRecords: PomodoroRecord[];
}

export const Stats: React.FC<Props> = ({ today, week, month, year, recentRecords }) => {
  const cells: [string, number][] = [
    ['Today', today],
    ['This week', week],
    ['This month', month],
    ['This year', year],
  ];

  return (
    <div className="stats-panel">
      <div className="sec-head">
        <span className="idx">01</span>
        <h2>Finished sessions</h2>
        <span className="aside">Stored on this device</span>
      </div>

      <div className="stat-grid">
        {cells.map(([label, value]) => (
          <div key={label}>
            <span className="legend">{label}</span>
            <span className="stat-value">{value}</span>
          </div>
        ))}
      </div>

      <div className="log">
        <div className="sec-head">
          <span className="idx">02</span>
          <h2>Recent</h2>
          <span className="aside num">{recentRecords.length} shown</span>
        </div>

        {recentRecords.length > 0 ? (
          <div>
            {recentRecords.map(r => (
              <div key={r.id} className="arch-row">
                <span className="d">{format(new Date(r.completedAt), 'd MMM yyyy, HH:mm')}</span>
                <span className={`ti ${r.reason ? '' : 'none'}`}>{r.reason || 'No task'}</span>
                <span className="m">{r.durationMinutes} min</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="empty-state">No sessions yet. The first one you finish lands here.</p>
        )}
      </div>
    </div>
  );
};
