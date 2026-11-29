export const site = {
  name: 'Josh McVey',
  title: 'Josh McVey · Software Engineering Lead | Quality, DevOps & Developer Experience',
  description:
    'Josh McVey builds test infrastructure, CI/CD pipelines, developer tools, and applied AI systems. Hands-on software engineering lead based in Lawrence, Kansas.',
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
