const professionalHeadline =
  'SDET IV | Full-Stack Engineering, DevOps, Developer Experience & Technical Leadership';
const professionalExperience = '25 years of professional experience';
const employer = 'Opentrons Robotics';

export const site = {
  name: 'Josh McVey',
  title: `Josh McVey · ${professionalHeadline}`,
  professionalHeadline,
  professionalExperience,
  employer,
  description: `SDET IV and technical lead at ${employer} with ${professionalExperience}. Open to senior and staff Software Developer in Test and Developer Experience roles, technical product ownership, full-stack engineering, and applied AI.`,
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
