import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { api } from '../services/api';
import Card from '../components/Card';

export default function CourseDetail() {
  const { id } = useParams();
  const [course, setCourse] = useState(null);

  useEffect(() => {
    api.getCourse(id).then(setCourse);
  }, [id]);

  if (!course) return <>Loading...</>;

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-semibold">{course.title}</h2>
      <div className="text-sm text-gray-500">{course.code}</div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="font-medium mb-3">Materials</h3>
          <p>Coming soon…</p>
        </Card>

        <Card>
          <h3 className="font-medium mb-3">Faculty</h3>
          <div className="text-sm">{course.faculty}</div>
        </Card>
      </div>
    </div>
  );
}
