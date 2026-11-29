import { site } from '../site';
import { resumeFacts } from './resume-facts';

const opentrons = resumeFacts.experience[0];

export const hero = {
  eyebrow: site.professionalHeadline,
  headline: 'I build verification into software for the AI era.',
  lede: `I bring ${site.professionalExperience} across engineering, consulting, and operations. At ${opentrons.company}, I lead quality engineering for robot software and own systems through production. I want teams to be able to verify what they ship, with tests and production monitoring that give engineers and agents useful feedback.`,
  resumeLabel: 'Download resume (PDF)',
} as const;

export const facets = {
  title: 'What I bring',
  intro: resumeFacts.engineeringApproach,
  items: [
    {
      id: 'product-purpose',
      heading: 'Product & business understanding',
      body: 'I work to understand the whole product: its primary users, their workflows, the business objectives behind it, and the job the software needs to do. I use that context to question assumptions, clarify requirements, and make engineering tradeoffs that support the intended outcome.',
    },
    {
      id: 'stakeholders',
      heading: 'Technical ownership & mentorship',
      body: 'My consulting and distribution operations background helps me turn loosely defined problems into work a team can deliver. I take ownership from discovery and architecture through implementation, testing, release, and production support. I work independently when a system needs a clear owner and collaborate across teams when delivery depends on shared decisions.',
    },
    {
      id: 'test-architecture',
      heading: 'Lead SDET & Test Architect',
      body: 'I establish quality practices and mentor SDETs and QA engineers across the robot software stack. I design and build pytest and Playwright frameworks, Applitools visual checks, and tests for packages as consumers install them. The goal is actionable feedback throughout development and greater confidence in each release.',
    },
    {
      id: 'integration',
      heading: 'Applications & integration',
      body: 'Full-stack engineering, AI applications, cloud services, and OAuth/OIDC authentication. I build the Opentrons AI platform, robot-interaction tools, and the services that connect them. I connect the pieces, understand how they fail together, and stay involved after the code ships.',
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
  intro: 'Test infrastructure, release tooling, and applications I’ve built.',
  items: [
    {
      heading: 'Cloud applications & identity',
      body: 'I own Protocol Library and Opentrons Accounts from architecture through production, along with authentication and authorization across web products. I proposed and architected changes to our AWS build systems and helped my team implement them. The changes saved $60,000 in 2026, with projected savings of $100,000 annually. I also led improvements to AWS operations reporting.',
      link: { label: 'Explore Protocol Library', url: 'https://library.opentrons.com' },
    },
    {
      heading: 'Test architecture & robot software delivery',
      body: 'Robot software releases need feedback from hardware, desktop, and API tests. I built automated frameworks that shortened release cycles and own the pipelines for two robot operating systems and the application suite. I also built agentic release tooling so more colleagues can run releases.',
      link: {
        label: `Public ${opentrons.company} contributions`,
        url: '#opentrons-prs',
      },
    },
    {
      heading: 'AI applications, tooling & infrastructure',
      body: 'I’m a lead software developer on the team building the Opentrons AI platform. I also maintain Opentrons AI v1, including model/API upgrades, evaluations, and retrieval-augmented generation (RAG). In v1, I implemented bounded, multi-step LLM tool execution for protocol generation and simulation, and improved retrieval context with version-pinned API docs, curated routing metadata, and CI coverage checks. I maintain the v1 infrastructure and application framework using AWS ECS, Amazon Bedrock, and direct model APIs.',
      link: {
        label: 'LLM tool orchestration implementation',
        url: 'https://github.com/Opentrons/opentrons/pull/22474',
      },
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
        'Practice architect for continuous testing. Led pytest automation for a gaming engine team of ten and browser-based UAT in Azure DevOps for energy-sector .com work with a team of five.',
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
        'Built C# test automation, developed applications and reporting tools for business operations, and implemented web and AV systems for nonprofits.',
    },
  ],
};

export const aiSection = {
  title: 'Engineering with AI',
  intro: `I’ve worked with AI and agents since ${resumeFacts.agenticAiSince}. My work on Opentrons AI v1 includes evaluations, retrieval improvements, and regression checks for multi-step tool calls.`,
  verification:
    'As agents make code cheaper to write, I focus on specifying the behavior we want and giving agents clear constraints for how their code should fit the system. Acceptance tests, code review, and production telemetry help us see whether a change does what we intended. They also give agents concrete feedback to act on in the next pass.',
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
    'I want to compare these workflows on real work and see what improves quality and delivery time at a reasonable cost. As teams build software factories, the work includes defining product behavior, shaping how the stack supports it, and deciding what evidence is needed to ship. My experience building products, verifying software, and running production systems helps me connect those decisions.',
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
      description: 'Kevin Roose and Casey Newton on AI, in partnership with NPR.',
    },
    {
      label: 'Pivot',
      url: 'https://podcasting.voxmedia.com/show/pivot',
      description: 'Kara Swisher and Scott Galloway on technology, business, and politics.',
    },
  ],
} as const;

export const contactSection = {
  title: 'Let’s talk',
  intro:
    'I’m based in Lawrence, Kansas, and interested in senior, staff, and principal engineering roles, including hands-on technical leadership.',
  roleInterests: resumeFacts.roleInterests,
  availability: `${resumeFacts.availability} ${resumeFacts.workStyle}`,
} as const;
