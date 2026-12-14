const professionalHeadline =
  'Software Engineer & Technical Lead | Applied AI, Automation & Quality';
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
  description:
    'Josh McVey builds full-stack products and AI applications at Opentrons Robotics, where he leads quality engineering and automates robot software releases.',
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  portrait: '/josh-mcvey.webp',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
