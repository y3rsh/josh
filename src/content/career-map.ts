import { site } from '../site';
import { resumeFacts } from './resume-facts';

export const careerMap = {
  title: site.professionalExperience,
  intro:
    'Distribution operations and consulting shaped how I lead teams and work with customers. Software engineering, quality, and delivery often overlapped in the same job. The internal applications lane highlights reporting and dashboards at Standard Beverage and release tooling at Opentrons Robotics. Applied AI builds on the same work of understanding workflows, engineering reliable systems, and supporting them in production.',
  startYear: 2000,
  endYear: new Date().getFullYear(),
  lanes: [
    {
      id: 'leadership',
      label: 'Leadership & mentoring',
      color: '#ec4899',
      spans: [{ start: site.leadershipSince, end: null }],
    },
    {
      id: 'software',
      label: 'Software engineering',
      color: '#3b82f6',
      spans: [{ start: 2009, end: null }],
    },
    {
      id: 'test-architect',
      label: 'Quality & test automation',
      color: '#14b8a6',
      spans: [{ start: 2009, end: null }],
    },
    {
      id: 'build-release',
      label: 'CI/CD & infrastructure',
      color: '#6366f1',
      spans: [{ start: resumeFacts.ciCdInfrastructureSince, end: null }],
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
      id: 'applied-ai',
      label: 'Applied AI & agents',
      color: '#a855f7',
      spans: [{ start: resumeFacts.agenticAiSince, end: null }],
    },
    {
      id: 'internal-applications',
      label: 'Internal applications & tools',
      color: '#4d7c0f',
      spans: [
        { start: 2009, end: 2009 },
        { start: 2024, end: null },
      ],
    },
    {
      id: 'distribution',
      label: 'Distribution operations',
      color: '#64748b',
      spans: [
        { start: 2000, end: 2003 },
        { start: 2006, end: 2009 },
      ],
    },
  ],
} as const;
