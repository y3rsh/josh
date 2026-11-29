const professionalHeadline =
  'SDET IV | Full-Stack Engineering, DevOps, Developer Experience & Technical Leadership';
const professionalExperience = '25 years of professional experience';

export const site = {
  name: 'Josh McVey',
  title: `Josh McVey · ${professionalHeadline}`,
  professionalHeadline,
  professionalExperience,
  description: `SDET IV and technical lead with ${professionalExperience}. Full-stack engineering, DevOps, developer experience, and applied AI.`,
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
