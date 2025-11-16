import React from 'react'

export default function TimetableGrid({ slots = [] }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      {slots.map((s, i) => (
        <div key={i} className="p-3 rounded-lg bg-white card-shadow">
          <div className="text-xs text-gray-500">{s.day} • {s.period}</div>
          <div className="mt-2 font-semibold">{s.course}</div>
        </div>
      ))}
    </div>
  )
}
