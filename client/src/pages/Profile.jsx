import React from 'react'
import Card from '../components/Card'

export default function Profile(){
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      <Card>
        <div className="flex flex-col items-center">
          <div className="w-28 h-28 rounded-full bg-gray-200 mb-3" />
          <div className="font-semibold">Kasissnu Ssinha</div>
          <div className="text-xs text-gray-500">USN: PES2025CS001</div>
        </div>
      </Card>

      <Card className="md:col-span-2">
        <div className="space-y-2">
          <div><span className="text-gray-500">Email:</span> kasissnu@example.com</div>
          <div><span className="text-gray-500">Department:</span> Computer Science</div>
          <div><span className="text-gray-500">Year:</span> 3</div>
        </div>
      </Card>
    </div>
  )
}
