import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import CourseCard from '../components/CourseCard';

export default function Courses() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    api.getCourses().then(setCourses);
  }, []);

  return (
    <div>
      <h2 className="text-xl font-semibold mb-4">Courses</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {courses.map(course => (
          <CourseCard key={course.id} course={course} />
        ))}
      </div>
    </div>
  );
}
