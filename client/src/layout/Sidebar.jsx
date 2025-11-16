import React from 'react'
import { NavLink } from 'react-router-dom'
import { Home, BookOpen, Calendar, PieChart, Bell, User } from 'lucide-react'

const linkClass = ({ isActive }) =>
  "flex items-center gap-3 px-4 py-2 rounded-md " + (isActive ? "bg-[var(--pes-blue)] text-white" : "text-gray-700 hover:bg-blue-50")

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0 card-shadow">
      <div className="p-6">
        <div className="text-[20px] font-semibold flex items-center gap-3">
          <div className="w-10 h-10 rounded-md" style={{ background: 'var(--pes-blue)' }} />
          <div>
            <div className="text-sm">PES</div>
            <div className="text-xs text-gray-500">Student Portal</div>
          </div>
        </div>

        <nav className="mt-8 space-y-1">
          <NavLink to="/" className={linkClass}><Home size={18}/> Dashboard</NavLink>
          <NavLink to="/courses" className={linkClass}><BookOpen size={18}/> Courses</NavLink>
          <NavLink to="/attendance" className={linkClass}><Calendar size={18}/> Attendance</NavLink>
          <NavLink to="/results" className={linkClass}><PieChart size={18}/> Results</NavLink>
          <NavLink to="/timetable" className={linkClass}><Calendar size={18}/> Timetable</NavLink>
          <NavLink to="/announcements" className={linkClass}><Bell size={18}/> Announcements</NavLink>
          <NavLink to="/profile" className={linkClass}><User size={18}/> Profile</NavLink>
        </nav>
      </div>
    </aside>
  )
}
