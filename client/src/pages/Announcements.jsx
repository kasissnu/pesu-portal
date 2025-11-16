import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import AnnouncementItem from '../components/AnnouncementItem';
import Card from '../components/Card';

export default function Announcements() {
  const [announcements, setAnnouncements] = useState([]);

  useEffect(() => {
    api.getAnnouncements().then(setAnnouncements);
  }, []);

  return (
    <Card>
      <h2 className="text-xl font-semibold mb-4">Announcements</h2>
      {announcements.map(a => (
        <AnnouncementItem key={a.id} a={a} />
      ))}
    </Card>
  );
}
