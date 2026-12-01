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
  description: `Hands-on software engineer and technical lead at ${employer}. Full-stack engineering, software quality, DevOps, developer experience, product ownership, and applied AI.`,
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  portrait: '/josh-mcvey.webp',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
