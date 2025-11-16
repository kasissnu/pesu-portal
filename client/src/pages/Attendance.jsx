import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Card from '../components/Card';

export default function Attendance() {
  const [attendance, setAttendance] = useState(null);

  useEffect(() => {
    api.getAttendance().then(setAttendance);
  }, []);

  if (!attendance) return <>Loading...</>;

  return (
    <div className="space-y-6">
      <Card>
        <div className="text-xl font-semibold">
          Overall Attendance: {attendance.overall}%
        </div>
      </Card>

      <Card>
        <h3 className="font-medium mb-2">Subject Breakdown</h3>
        {attendance.subjects.map(subject => (
          <div key={subject.name} className="flex justify-between py-2">
            <span>{subject.name}</span>
            <span>{subject.percent}%</span>
          </div>
        ))}
      </Card>
    </div>
  );
}
