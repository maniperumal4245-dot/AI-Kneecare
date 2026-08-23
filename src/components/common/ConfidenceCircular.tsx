import React from 'react';

interface ConfidenceCircularProps {
  percentage: number; // 0 to 100 or 0 to 1
  label: string;
  size?: number;
  strokeWidth?: number;
  color?: string;
  sublabel?: string;
}

export const ConfidenceCircular: React.FC<ConfidenceCircularProps> = ({
  percentage,
  label,
  size = 80,
  strokeWidth = 7,
  color = '#18B6D9',
  sublabel
}) => {
  const normValue = percentage <= 1 ? Math.round(percentage * 100) : Math.round(percentage);
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (normValue / 100) * circumference;

  // Determine accent color if default
  let ringColor = color;
  if (color === 'auto') {
    if (normValue >= 90) ringColor = '#10B981'; // Emerald
    else if (normValue >= 80) ringColor = '#18B6D9'; // Cyan
    else if (normValue >= 70) ringColor = '#F59E0B'; // Amber
    else ringColor = '#EF4444'; // Red
  }

  return (
    <div className="flex flex-col items-center justify-center text-center p-2" id={`confidence-circular-${label.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}>
      <div className="relative" style={{ width: size, height: size }}>
        <svg className="w-full h-full transform -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#E2E8F0"
            strokeWidth={strokeWidth}
            fill="transparent"
          />
          {/* Progress Ring */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={ringColor}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-base font-bold text-slate-800 tracking-tight leading-none">
            {normValue}%
          </span>
          <span className="text-[10px] text-slate-400 font-medium uppercase mt-0.5">Conf</span>
        </div>
      </div>
      <div className="mt-2 text-center">
        <p className="text-xs font-semibold text-slate-700 leading-tight">{label}</p>
        {sublabel && <p className="text-[11px] text-slate-500 mt-0.5">{sublabel}</p>}
      </div>
    </div>
  );
};
