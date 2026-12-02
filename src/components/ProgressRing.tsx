import React from 'react';

interface Props {
  progress: number; // 0 to 1
  strokeWidth?: number;
  color?: string; // any CSS colour, normally a brand token like var(--accent)
  children?: React.ReactNode;
}

const SIZE = 300;

export const ProgressRing: React.FC<Props> = ({
  progress,
  strokeWidth = 4,
  color = 'var(--ink)',
  children,
}) => {
  const radius = (SIZE - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - progress);

  return (
    <div className="ring-wrap">
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
        <circle className="ring-track" cx={SIZE / 2} cy={SIZE / 2} r={radius} strokeWidth={1} />
        <circle
          className="ring-arc"
          cx={SIZE / 2}
          cy={SIZE / 2}
          r={radius}
          strokeWidth={strokeWidth}
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ stroke: color }}
        />
      </svg>
      <div className="ring-body">{children}</div>
    </div>
  );
};
