import React from 'react'

export default function StatCircle({ percent = 0, label }) {
  // simple SVG circular progress
  const radius = 36
  const stroke = 6
  const normalizedRadius = radius - stroke * 2
  const circumference = normalizedRadius * 2 * Math.PI
  const strokeDashoffset = circumference - (percent / 100) * circumference

  return (
    <div className="flex items-center gap-4">
      <svg height={radius * 2} width={radius * 2}>
        <defs>
          <linearGradient id="grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="var(--pes-blue)" />
            <stop offset="100%" stopColor="var(--pes-orange)" />
          </linearGradient>
        </defs>
        <circle
          stroke="#E6EEF7"
          fill="transparent"
          strokeWidth={stroke}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <circle
          stroke="url(#grad)"
          fill="transparent"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${circumference} ${circumference}`}
          style={{ strokeDashoffset }}
          r={normalizedRadius}
          cx={radius}
          cy={radius}
        />
        <text x="50%" y="50%" textAnchor="middle" dy="6" fontSize="14" fill="#0f172a">{percent}%</text>
      </svg>
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-gray-500">Overall Attendance</div>
      </div>
    </div>
  )
}
