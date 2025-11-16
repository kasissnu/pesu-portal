import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import Card from '../components/Card';
import TimetableGrid from '../components/TimetableGrid';

export default function Timetable() {
  const [slots, setSlots] = useState([]);

  useEffect(() => {
    api.getTimetable().then(setSlots);
  }, []);

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-4">Timetable</h2>
      <TimetableGrid slots={slots} />
    </Card>
  );
}
