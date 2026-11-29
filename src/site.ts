const professionalTitle = 'Lead Software Engineer';
const professionalHeadline = `${professionalTitle} | Quality, DevOps & Developer Experience`;
const professionalExperience = '25 years of professional experience';

export const site = {
  name: 'Josh McVey',
  title: `Josh McVey · ${professionalHeadline}`,
  professionalTitle,
  professionalHeadline,
  professionalExperience,
  description: `${professionalTitle} with ${professionalExperience} across engineering, consulting, and operations. Quality engineering, DevOps, and applied AI.`,
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
