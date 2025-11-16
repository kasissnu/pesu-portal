import React from 'react'
import { Search, Bell, Moon, Sun } from 'lucide-react'

export default function Topbar({ dark, setDark }){
  return (
    <header className="flex items-center justify-between px-6 py-3 border-b topbar-bg">
      <div className="flex items-center gap-4">
        <div className="text-lg font-semibold text-[var(--pes-blue)]">Dashboard</div>
        <div className="relative">
          <input placeholder="Search courses, announcements..." className="pl-10 pr-4 py-2 rounded-lg border bg-white" />
          <div className="absolute left-3 top-2.5 text-gray-400"><Search size={16} /></div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <button onClick={()=>setDark(!dark)} className="p-2 rounded-full hover:bg-gray-100">
          {dark ? <Sun size={18}/> : <Moon size={18}/>}
        </button>
        <button className="p-2 rounded-full hover:bg-gray-100"><Bell size={18}/></button>
        <div className="w-9 h-9 rounded-full bg-gray-200" />
      </div>
    </header>
  )
}
