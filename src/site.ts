const professionalHeadline =
  'SDET IV | Full-Stack Engineering, DevOps, Developer Experience & Technical Leadership';
const professionalExperience = '25 years of professional experience';
const leadershipSince = 2006;
const employer = 'Opentrons Robotics';

export const site = {
  name: 'Josh McVey',
  title: `Josh McVey · ${professionalHeadline}`,
  professionalHeadline,
  professionalExperience,
  leadershipSince,
  employer,
  description: `SDET IV and technical lead at ${employer} with ${professionalExperience}. Leadership and mentoring since ${leadershipSince}. Open to Staff Software Developer in Test and Staff Developer Experience roles, technical product ownership, full-stack engineering, and applied AI.`,
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  portrait: '/josh-mcvey.webp',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
