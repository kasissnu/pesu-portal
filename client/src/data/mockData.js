export const courses = [
  { id: 'dbms', code: 'CS301', title: 'Database Management Systems', faculty: 'Dr. A. Rao' },
  { id: 'dsa', code: 'CS201', title: 'Data Structures & Algorithms', faculty: 'Prof. B. Kumar' },
  { id: 'os', code: 'CS302', title: 'Operating Systems', faculty: 'Dr. C. Sharma' }
]

export const announcements = [
  { id: 1, title: 'Special Topics Final Timetable Posted', category: 'Exam', date: '2025-11-25', isNew: true },
  { id: 2, title: 'Hackathon 25: Innovate, Create, Conquer!', category: 'Club', date: '2025-11-20', isNew: false },
  { id: 3, title: 'ECE 1st Sem ISA-1 Timetable Released', category: 'Academic', date: '2025-11-15', isNew: false }
]

export const attendanceSummary = {
  overall: 82,
  subjects: [
    { name: 'DBMS', percent: 88, missed: 2 },
    { name: 'DSA', percent: 72, missed: 5 },
    { name: 'OS', percent: 91, missed: 1 }
  ],
  calendar: {
    // simple map YYYY-MM-DD => 'P'|'A'
    '2025-11-10': 'P',
    '2025-11-11': 'A',
    '2025-11-12': 'P'
  }
}

export const results = [
  { subject: 'DBMS', isa1: 22, isa2: 24, isa3: 20, final: 66 },
  { subject: 'DSA', isa1: 18, isa2: 20, isa3: 16, final: 54 },
  { subject: 'OS', isa1: 24, isa2: 23, isa3: 25, final: 72 }
]

export const timetable = [
  { day: 'Mon', period: '8:00 - 9:00', course: 'DBMS' },
  { day: 'Mon', period: '9:00 - 10:00', course: 'DSA' },
  { day: 'Tue', period: '10:00 - 11:00', course: 'OS' },
]
