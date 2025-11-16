import React from 'react'

export default function AnnouncementItem({ a }) {
  return (
    <div className="p-3 rounded-md bg-white card-shadow mb-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="font-medium">{a.title}</div>
          <div className="text-xs text-gray-500">{a.category} • {a.date}</div>
        </div>
        {a.isNew && <div className="text-xs bg-[var(--pes-orange)] text-white px-2 py-1 rounded">NEW</div>}
      </div>
    </div>
  )
}
