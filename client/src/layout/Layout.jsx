import React, { useEffect, useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout(){
  const [dark, setDark] = useState(localStorage.getItem('dark') === 'true')

  useEffect(()=>{
    document.documentElement.classList.toggle('dark', dark)
    localStorage.setItem('dark', dark)
  }, [dark])

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Topbar dark={dark} setDark={setDark} />
        <main className="p-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
