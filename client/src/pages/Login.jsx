import React from 'react'

export default function Login(){
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-full max-w-md p-8 bg-white rounded-lg card-shadow">
        <h2 className="text-xl font-semibold mb-4">Student Portal (no-auth demo)</h2>
        <div className="space-y-3">
          <input className="w-full p-2 border rounded" placeholder="Email" />
          <input className="w-full p-2 border rounded" placeholder="Password" type="password" />
          <button className="w-full py-2 rounded bg-[var(--pes-blue)] text-white">Login (demo)</button>
        </div>
      </div>
    </div>
  )
}
