import { site } from '../site';
import { resumeFacts } from './resume-facts';

const opentrons = resumeFacts.experience[0];

export const hero = {
  eyebrow: site.professionalHeadline,
  headline: 'I love building great software.',
  subhead:
    'AI helps me write software faster. I’m exploring how test results and production data can help teams decide when it’s ready to ship.',
  lede: `At ${opentrons.company}, I build full-stack products and AI applications, automate releases, and lead quality engineering for robot software.`,
} as const;

export const facets = {
  title: 'What I bring',
  intro: resumeFacts.engineeringApproach,
  items: [
    {
      id: 'product-purpose',
      heading: 'Product decisions',
      body: 'I turn customer workflows into requirements and acceptance criteria. Leading distribution teams taught me to ask who will use a new process and whether they have the time and budget to make it work.',
    },
    {
      id: 'stakeholders',
      heading: 'Technical leadership',
      body: 'I guide projects from architecture through production support. I review code and mentor SDETs and QA engineers across the robot software team.',
    },
    {
      id: 'test-architecture',
      heading: 'Lead SDET & Test Architect',
      body: 'I design test frameworks with pytest and Playwright, check for visual regressions with Applitools, and test JavaScript packages the way customers install them.',
    },
    {
      id: 'integration',
      heading: 'Robot clients & services',
      body: 'I build Python and TypeScript clients that communicate with robots, along with services that analyze and simulate protocols.',
    },
    {
      id: 'robotics',
      heading: 'Hardware testing & diagnostics',
      body: 'I use hardware-in-the-loop tests to check how desktop apps, APIs, and robots work together. When a test fails, I trace it through serial transcripts and robot logs.',
    },
    {
      id: 'platform',
      heading: 'Release engineering',
      body: 'I build CI/CD pipelines with GitHub Actions and AWS. I moved AWS deployments and publishing for four npm packages to short-lived credentials using OIDC.',
    },
  ],
} as const;

export const selectedWork = {
  title: 'Selected engineering work',
  intro: 'Work at Opentrons Robotics and two personal projects.',
  items: [
    {
      heading: 'Protocol Library & Opentrons Accounts',
      body: 'I prioritize features for Protocol Library, build them, and run the site in production. I also operate Opentrons Accounts and manage OAuth/OIDC authentication and authorization across our web products.',
      link: { label: 'Explore Protocol Library', url: 'https://library.opentrons.com' },
    },
    {
      heading: 'Robot software releases',
      body: 'My test frameworks shortened robot software release cycles. I designed AWS build changes that my team and I implemented, saving $60,000 in 2026. We project $100,000 in annual savings.',
      link: {
        label: `Public ${opentrons.company} contributions`,
        url: '#opentrons-prs',
      },
    },
    {
      heading: 'Opentrons AI platform',
      body: 'As a lead developer, I translate scientific workflows into acceptance criteria. I use evaluations and customer feedback to compare accuracy, reliability, and ease of use against engineering effort and operating costs.',
    },
    {
      heading: 'Opentrons AI v1',
      body: 'I maintain v1 on AWS ECS with Amazon Bedrock and direct model APIs. I limited how many tool calls the model can make to generate and simulate protocols, tied retrieval to specific API versions, and tested chained and parallel calls.',
      link: {
        label: 'See the tool orchestration code',
        url: 'https://github.com/Opentrons/opentrons/pull/22474',
      },
    },
    ...Object.values(resumeFacts.personalProjects).map((project) => ({
      heading: project.name,
      body: project.description,
      link: { label: `Visit ${project.name}`, url: project.url },
    })),
  ],
} as const;

export const publicContributions = {
  title: `Public work at ${opentrons.company}`,
  intro:
    'These are my recent public pull requests. Most of my current work is in private repositories.',
} as const;

export type ExperienceRole = {
  company: string;
  title: string;
  period: string;
  accent: string;
  progression?: string;
  summary: string;
  links?: { label: string; url: string }[];
};

export const experience: { title: string; roles: ExperienceRole[] } = {
  title: 'Experience',
  roles: [
    {
      company: opentrons.company,
      title: opentrons.title,
      period: 'Jun 2021 to present',
      accent: '#3b82f6',
      progression: `In ${opentrons.promotedIn}, I was promoted from ${opentrons.previousTitle} and took on ${opentrons.assignment} responsibilities.`,
      summary: `I own CI/CD for two robot operating systems and the application suite. I built tools that use AI agents to help more engineers run releases. I’ve managed one direct report since ${opentrons.directReportSince}.`,
      links: [{ label: 'Protocol Library', url: 'https://library.opentrons.com' }],
    },
    {
      company: 'TEKsystems',
      title: 'Test Automation Architect',
      period: 'Aug 2019 to Jun 2021',
      accent: '#f59e0b',
      summary:
        'I led pytest automation for a ten-person game engine team and browser acceptance testing in Azure DevOps for a five-person team building an energy company’s website.',
    },
    {
      company: 'Rackspace',
      title: 'Software Developer, Test III',
      period: 'Nov 2016 to Aug 2019',
      accent: '#ef4444',
      summary:
        'As lead SDET for a dedicated-device portal, I wrote and reviewed code for customer-facing applications, data pipelines, and APIs.',
    },
    {
      company: 'Xpanxion',
      title: 'Test Architect / Lead Automation Engineer',
      period: '2009–2012 and 2013–2016',
      accent: '#a855f7',
      summary:
        'I advised clients on test strategy, built automation frameworks for web, mobile, desktop, API, and ETL systems, and tested performance with JMeter and LoadRunner.',
    },
    {
      company: 'Earlier roles',
      title: 'Epiq Systems, Standard Beverage, independent IT work',
      period: '2003 to 2013',
      accent: '#64748b',
      summary:
        'I built an operations dashboard at Standard Beverage and C# test automation at Epiq Systems. As an independent contractor, I set up websites, databases, and AV systems for nonprofits.',
    },
  ],
};

export const aiSection = {
  title: 'Engineering with AI',
  intro: `I started with GitHub Copilot in ${resumeFacts.agenticAiSince}. I now use Grok Build, OpenAI Codex, and Claude Code at work and on personal projects like`,
  projects: resumeFacts.personalProjects,
  verificationReference: {
    context:
      'shows how agents can investigate differences between a new implementation and a production API.',
    label: 'Anthropic’s Messages API migration to Rust',
    url: 'https://www.anthropic.com/research/migrating-api-to-rust',
  },
  verification: resumeFacts.aiValidationInterest,
  learning:
    'I’m experimenting with Grok Bots and Dots. I’m also taking AI engineering courses on DataCamp and exploring tests as data. The idea is to write examples people can review and a test runner can execute.',
  references: [
    {
      label: 'Thoughtworks Technology Radar on tests as data',
      url: 'https://www.thoughtworks.com/en-us/radar/techniques/tests-as-data-over-tests-as-code',
    },
    {
      label: 'Matteo Vaccari on tests as data',
      url: 'https://martinfowler.com/articles/tests-as-data.html',
    },
  ],
} as const;

export const readingAndListening = {
  title: 'What I read and listen to',
  items: [
    {
      label: 'The Pragmatic Engineer Newsletter',
      url: 'https://newsletter.pragmaticengineer.com/',
      description: 'Gergely Orosz on software engineering and engineering leadership.',
    },
    {
      label: 'The Pragmatic Engineer Podcast',
      url: 'https://newsletter.pragmaticengineer.com/podcast',
      description: 'Gergely Orosz in conversation with engineers and engineering leaders.',
    },
    {
      label: 'Simon Willison’s Weblog',
      url: 'https://simonwillison.net/',
      description: 'Writing on large language models, coding agents, and AI security.',
    },
    {
      label: 'Machine Gods',
      url: 'https://machinegods.beehiiv.com/',
      description: 'Kevin Roose and Casey Newton on AI.',
    },
    {
      label: 'Pivot',
      url: 'https://podcasting.voxmedia.com/show/pivot',
      description: 'Kara Swisher and Scott Galloway on technology, business, and politics.',
    },
    {
      label: 'Python Bytes',
      url: 'https://pythonbytes.fm/',
      description: 'Short episodes on Python news, packages, and developer tools.',
    },
    {
      label: 'We Can Do Hard Things',
      url: 'https://wecandohardthingspodcast.com/',
      description:
        'Glennon Doyle, Abby Wambach, and Amanda Doyle on relationships and everyday challenges.',
    },
  ],
} as const;

export const contactSection = {
  title: 'Let’s talk',
  intro: resumeFacts.roleInterests,
  availability: `${resumeFacts.availability} ${resumeFacts.workStyle}`,
} as const;
