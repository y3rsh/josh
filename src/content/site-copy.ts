import { site } from '../site';
import { resumeFacts } from './resume-facts';

const opentrons = resumeFacts.experience[0];
const personalProject = resumeFacts.personalProject;

export const hero = {
  eyebrow: site.professionalHeadline,
  headline: 'I build software and make it dependable.',
  lede: `I bring ${site.professionalExperience} across engineering, consulting, and operations. At ${opentrons.company}, I build full-stack products and AI applications, automate releases, and lead quality engineering for robot software. I enjoy improving how teams work as much as building the tools they use.`,
} as const;

export const facets = {
  title: 'What I bring',
  intro: resumeFacts.engineeringApproach,
  items: [
    {
      id: 'product-purpose',
      heading: 'Product ownership & engineering',
      body: 'I use customer workflows and business goals to clarify requirements, prioritize improvements, and decide how to validate them. Consulting taught me to get up to speed in unfamiliar client systems. Leading frontline distribution teams taught me to consider staffing, budgets, and what it takes for a new process to stick.',
    },
    {
      id: 'stakeholders',
      heading: 'Technical ownership & mentorship',
      body: 'I take ownership from discovery and architecture through implementation, testing, release, and production support. I work independently when a system needs a clear owner and collaborate across teams when delivery depends on shared decisions.',
    },
    {
      id: 'test-architecture',
      heading: 'Lead SDET & Test Architect',
      body: 'I establish quality practices and mentor SDETs and QA engineers across the robot software stack. I design and build pytest and Playwright frameworks, Applitools visual checks, and tests for packages as consumers install them. The goal is actionable feedback throughout development and greater confidence in each release.',
    },
    {
      id: 'integration',
      heading: 'Internal applications & systems integration',
      body: 'At Standard Beverage, I worked with departments to build internal web applications, reporting tools, and an operations dashboard. At Opentrons Robotics, I own Protocol Library and web authentication, and I’ve built services for protocol analysis and simulation.',
    },
    {
      id: 'robotics',
      heading: 'Robot software & reliability',
      body: 'Hardware-in-the-loop testing and test architecture across robot hardware, on-robot systems, desktop applications, and HTTP APIs. I build Python and TypeScript robot-interaction clients, protocol analysis and simulation services, and diagnostics with serial transcripts and log archives. I work across these boundaries to verify behavior and diagnose failures.',
    },
    {
      id: 'platform',
      heading: 'Build, release & platform',
      body: 'I own build and release pipelines for two robot operating systems and the application suite. I improved security in the AWS deployment and npm publishing workflows I own by moving them to short-lived credentials through OIDC. I work with engineers across teams to diagnose release issues.',
    },
  ],
} as const;

export const selectedWork = {
  title: 'Selected engineering work',
  intro: 'Applications, internal tools, and test infrastructure I’ve built and supported.',
  items: [
    {
      heading: 'Cloud applications & identity',
      body: 'I own Protocol Library as a full-stack developer. I use what users and the business need to prioritize improvements, choose technical approaches, build features, and keep it running in production. I also own Opentrons Accounts and authentication and authorization across web products.',
      link: { label: 'Explore Protocol Library', url: 'https://library.opentrons.com' },
    },
    {
      heading: 'Internal tooling & robot software delivery',
      body: 'I own the release pipelines for two robot operating systems and the application suite. I work with developers to find bottlenecks and help them adopt agentic tools so more of them can run releases. The test frameworks I built shortened release cycles. AWS build changes I proposed and helped implement saved $60,000 in 2026, with projected annual savings of $100,000. I also led improvements to AWS operations reporting.',
      link: {
        label: `Public ${opentrons.company} contributions`,
        url: '#opentrons-prs',
      },
    },
    {
      heading: 'AI applications, tooling & infrastructure',
      body: 'I’m a lead software developer on the team building the Opentrons AI platform. I turn scientific workflows and customer intent into requirements, acceptance criteria, and measurable outcomes. I compare technical approaches and weigh usability, accuracy, reliability, engineering effort, and operating cost, and use evaluations and feedback to guide iteration. I also maintain Opentrons AI v1, including model/API upgrades, evaluations, and retrieval-augmented generation (RAG). In v1, I implemented bounded, multi-step LLM tool execution for protocol generation and simulation, and improved retrieval context with version-pinned API docs, curated routing metadata, and CI coverage checks. I maintain the v1 infrastructure and application framework using AWS ECS, Amazon Bedrock, and direct model APIs.',
      link: {
        label: 'LLM tool orchestration implementation',
        url: 'https://github.com/Opentrons/opentrons/pull/22474',
      },
    },
    {
      heading: personalProject.name,
      body: personalProject.description,
      link: { label: 'Play EasyTrivia', url: personalProject.url },
    },
  ],
} as const;

export const publicContributions = {
  title: `Public work at ${opentrons.company}`,
  intro: `These pull requests show my contributions to public ${opentrons.company} repositories. Most of my day-to-day work now takes place in private repositories.`,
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
      period: 'Company tenure: Jun 2021 to present',
      accent: '#3b82f6',
      progression: `Promoted from ${opentrons.previousTitle} in ${opentrons.promotedIn}. Took on the ${opentrons.assignment} functional leadership assignment in ${opentrons.assignmentSince}.`,
      summary: `I’ve managed one direct report since ${opentrons.directReportSince}. I mentor SDETs and QA engineers across the robot software stack and built test frameworks that shortened robot software release cycles. I own CI/CD for two robot operating systems and the application suite, run Protocol Library in production, own OAuth/OIDC authentication and authorization, and lead development work on the Opentrons AI platform.`,
      links: [{ label: 'Protocol Library', url: 'https://library.opentrons.com' }],
    },
    {
      company: 'TEKsystems',
      title: 'Test Automation Architect',
      period: 'Aug 2019 to Jun 2021',
      accent: '#f59e0b',
      summary:
        'Practice architect for continuous testing across client engagements. Adapted automation to each team’s delivery systems, leading pytest work for a gaming engine team of ten and browser-based UAT in Azure DevOps for an energy-sector website team of five.',
    },
    {
      company: 'Rackspace',
      title: 'Software Developer, Test III',
      period: 'Nov 2016 to Aug 2019',
      accent: '#ef4444',
      summary:
        'Lead SDET on a dedicated-device web portal across customer-facing apps, ETL, and APIs. Python, Java, TypeScript, Jenkins, OpenShift, Docker, GraphQL, Elasticsearch.',
    },
    {
      company: 'Xpanxion',
      title: 'Test Architect / Lead Automation Engineer',
      period: '2009–2012 and 2013–2016',
      accent: '#a855f7',
      summary:
        'Hands-on QA strategy and automation consulting on long-term engagements. Built frameworks for web, API, ETL, mobile, and desktop; BDD/TDD with Cucumber, JUnit, TestNG; performance work with JMeter and LoadRunner.',
    },
    {
      company: 'Earlier roles',
      title: 'Epiq Systems, Standard Beverage, independent IT work',
      period: '2003 to 2013',
      accent: '#64748b',
      summary:
        'At Standard Beverage, I worked with departments to redesign reporting and build internal web applications, including a dashboard with drilldowns for operations managers. I also built C# test automation at Epiq Systems and implemented web, database, and AV systems for nonprofits as an independent contractor.',
    },
  ],
};

export const aiSection = {
  title: 'Engineering with AI',
  intro: `I’ve worked with AI and agents since ${resumeFacts.agenticAiSince}. My work on Opentrons AI v1 includes evaluations, retrieval improvements, and regression checks for multi-step tool calls.`,
  perspective:
    'Building EasyTrivia made me want to see what else a small team or an individual engineer can take on with coding agents. I’m interested in bringing that speed to organizations and building AI tools people can use responsibly in their day-to-day work.',
  verification:
    'In the validation workflows I want to build, people define acceptable behavior, review ambiguous results, and decide when a change is ready to ship. Models can suggest test cases and summarize the evidence. I build reusable agent skills around clear requirements, and I’m interested in using repeatable evaluations, acceptance tests, and production feedback to see whether results stay consistent as prompts and models change.',
  verificationReference: {
    context:
      'Anthropic’s Messages API migration to Rust is one example. The team compared the new implementation against the existing production API and turned observed differences into feedback Claude could act on.',
    label: 'Migrating our Messages API to Rust',
    url: 'https://www.anthropic.com/research/migrating-api-to-rust',
  },
  tooling:
    'I started with GitHub Copilot and later switched to Cursor. Today I use Cursor, OpenAI Codex, and Claude Code at work and on personal projects.',
  learning: [
    'I’m exploring tests as data: humans define expected behavior as structured examples, and a separate harness executes them. The examples give reviewers an executable contract they can inspect and protect when agents change the implementation. I’m interested in where this makes acceptance tests easier to review, generate, and maintain.',
    'I’m taking DataCamp courses in AI engineering and experimenting with agent-assisted test design, code review, and reusable agent skills. For measurable goals, I’m interested in hill-climbing loops that try a change, measure the result, and keep improvements. When the goal is still taking shape, I’m interested in open-ended exploration with human review.',
    'At work and in personal experiments, I’m exploring where AI helps me move from understanding a problem and defining requirements to prototyping, implementation, and validation. I want to shorten the time it takes to deliver a reliable solution and measure what changes in quality, delivery time, and cost.',
  ],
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
