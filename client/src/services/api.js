const API_BASE = 'http://localhost:3001/api';

async function fetchJSON(url, options = {}) {
  const res = await fetch(API_BASE + url, {
    headers: { 'Content-Type': 'application/json' },
    ...options
  });
  return res.json();
}

export const api = {
  getCourses: () => fetchJSON('/courses'),
  getCourse: (id) => fetchJSON(`/courses/${id}`),
  getAnnouncements: () => fetchJSON('/announcements'),
  getAttendance: () => fetchJSON('/attendance'),
  getResults: () => fetchJSON('/results'),
  getTimetable: () => fetchJSON('/timetable'),
};
