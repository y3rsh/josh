export const site = {
  name: 'Josh McVey',
  title: 'Josh McVey · Software Engineering Lead | Quality, DevOps & Developer Experience',
  description:
    'Josh McVey leads quality engineering, builds CI/CD and developer tools, and owns full-stack applications and applied AI systems. Based in Lawrence, Kansas.',
  url: 'https://joshmcvey.com',
  email: 'yersh13@gmail.com',
  github: 'https://github.com/y3rsh',
  linkedin: 'https://www.linkedin.com/in/joshmcvey',
  resumePdf: '/resume.pdf',
} as const;

export type Site = typeof site;
