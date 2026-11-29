export const careerMap = {
  title: '20+ years of overlapping experience',
  intro:
    'The timeline shows when I worked in each area. The overlap reflects how often writing software, testing it, and getting it into production were part of the same job. Applied AI is the newest area.',
  startYear: 2003,
  endYear: new Date().getFullYear(),
  lanes: [
    {
      id: 'software',
      label: 'Software engineering',
      color: '#3b82f6',
      spans: [{ start: 2009, end: null }],
    },
    {
      id: 'consulting',
      label: 'Consulting',
      color: '#f59e0b',
      spans: [
        { start: 2003, end: 2006 },
        { start: 2009, end: 2012 },
        { start: 2013, end: 2016 },
        { start: 2019, end: 2021 },
      ],
    },
    {
      id: 'leadership',
      label: 'Leadership & mentoring',
      color: '#ec4899',
      spans: [
        { start: 2006, end: 2012 },
        { start: 2019, end: 2021 },
        { start: 2024, end: null },
      ],
    },
    {
      id: 'test-architect',
      label: 'Quality & test automation',
      color: '#14b8a6',
      spans: [
        { start: 2009, end: 2021 },
        { start: 2021, end: null },
      ],
    },
    {
      id: 'build-release',
      label: 'CI/CD, platform & tooling',
      color: '#6366f1',
      spans: [
        { start: 2016, end: 2019 },
        { start: 2021, end: null },
      ],
    },
    {
      id: 'applied-ai',
      label: 'Applied AI & agents',
      color: '#a855f7',
      spans: [{ start: 2026, end: null }],
    },
  ],
} as const;
