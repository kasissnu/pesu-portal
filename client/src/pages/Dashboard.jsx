import React, { useEffect, useState } from 'react';
import Card from '../components/Card';
import StatCircle from '../components/StatCircle';
import { api } from '../services/api';
import AnnouncementItem from '../components/AnnouncementItem';
import CourseCard from '../components/CourseCard';


export default function Dashboard() {
  const [courses, setCourses] = useState([]);
  const [announcements, setAnnouncements] = useState([]);
  const [attendanceSummary, setAttendanceSummary] = useState(null);

  useEffect(() => {
    api.getCourses().then(setCourses);
    api.getAnnouncements().then(setAnnouncements);
    api.getAttendance().then(setAttendanceSummary);
  }, []);

  if (!attendanceSummary) return <div>Loading...</div>;

  return (
    <div className="page-fade space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="card-hover">
          <StatCircle percent={attendanceSummary.overall} label="Attendance" />
        </Card>

        <Card className="card-hover">
          <div className="text-sm font-medium mb-2">Upcoming Tests / Assignments</div>
          <ul className="space-y-2 text-sm text-gray-700">
            <li>DBMS ISA-2 — Nov 25, 10:00 AM</li>
            <li>OOPS Assignment — Due Nov 22</li>
            <li>Mechanics Quiz — Nov 21</li>
          </ul>
        </Card>

        <Card className="card-hover">
          <div className="text-sm font-medium mb-2">Announcements</div>
          <div className="max-h-44 overflow-auto pr-2">
            {announcements.map(a => <AnnouncementItem key={a.id} a={a} />)}
          </div>
        </Card>
      </div>

      <Card className="lg:col-span-2">
        <div className="text-sm font-medium mb-4">My Courses</div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {courses.map(c => (
            <CourseCard key={c.id} course={c} />
          ))}
        </div>
      </Card>
    </div>
  );
}
