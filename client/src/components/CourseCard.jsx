import React from 'react'
import { Link } from 'react-router-dom'

export default function CourseCard({ course }) {
  return (
    <div className="p-4 border rounded-xl bg-white hover-glow cursor-pointer">
      <div className="flex items-start justify-between">
        <div>
          <div className="text-sm text-gray-500">{course.code}</div>
          <div className="text-lg font-semibold">{course.title}</div>
          <div className="text-xs text-gray-500 mt-1">Faculty: {course.faculty}</div>
        </div>
        <div className="flex flex-col gap-2">
          <Link to={`/courses/${course.id}`} className="text-xs px-3 py-1 rounded-md border">View</Link>
        </div>
      </div>
    </div>
  )
}
