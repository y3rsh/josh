import { site } from '../site';

const agenticAiSince = 2023;
const ciCdInfrastructureSince = 2013;
const engineeringApproach =
  'I ask the people doing the work what slows them down. I check my assumptions from design through production using their feedback, test results, and live system data.';

/** Structured resume facts for machine-readable exports (resume.txt, llms.txt). */
export const resumeFacts = {
  agenticAiSince,
  ciCdInfrastructureSince,
  person: {
    name: site.name,
    location: 'Lawrence, Kansas, United States',
    email: site.email,
    linkedin: site.linkedin,
    github: site.github,
    website: site.url,
  },
  headline: site.professionalHeadline,
  engineeringApproach,
  summary: [
    `I bring ${site.professionalExperience} across engineering, consulting, and operations. At ${site.employer}, I build full-stack products and AI applications, automate releases, and lead quality engineering for robot software.`,
    engineeringApproach,
    `I’ve led teams and mentored colleagues since ${site.leadershipSince}.`,
  ],
  availability:
    'I’m open to full-time roles onsite or hybrid in Lawrence, Topeka, or greater Kansas City. I’m also open to fully remote roles anywhere in the US.',
  workStyle:
    'I welcome occasional business travel and value face-to-face time with customers and teammates.',
  roleInterests:
    'I’m looking for hands-on engineering and technical leadership roles, including staff and principal positions. I’m interested in responsible AI adoption, software quality, developer experience, platform engineering, and technical product ownership.',
  personalProjects: {
    easyTrivia: {
      name: 'EasyTrivia',
      url: 'https://easytrivia.us/',
      description: 'I used coding agents to build and launch a personal trivia site.',
    },
    kindnessLog: {
      name: 'Kindness Log',
      url: 'https://kindnesslog.org/',
      description: 'I built a web app for tracking volunteer hours.',
    },
  },
  skills: {
    Product: [
      'User workflows and business requirements',
      'Prioritization',
      'Acceptance criteria and measurable outcomes',
      'Feasibility and tradeoff analysis',
      'Developer tooling adoption',
      'Process improvement',
    ],
    'Technical practice': [
      'Architecture',
      'Code review',
      'Mentoring',
      'Production support',
      'Cross-team troubleshooting',
    ],
    Delivery: [
      `CI/CD and infrastructure (since ${ciCdInfrastructureSince})`,
      'GitHub Actions',
      'AWS ECS',
      'OIDC for AWS deployments and npm publishing',
      'Release orchestration',
    ],
    Engineering: [
      'Python',
      'TypeScript',
      'Java',
      'pytest',
      'FastAPI',
      'uv',
      'Typed robot SDKs',
      'OAuth/OIDC',
      'GraphQL',
      'Systems integration across APIs, data, and identity',
      'Internal applications, dashboards, and reporting',
      'Docker',
      'Kubernetes/OpenShift',
      'Helm',
    ],
    Quality: [
      'Lead SDET',
      'Test architecture',
      'Hardware-in-the-loop (HIL) testing',
      'Shift-left testing',
      'Testability',
      'Test framework design',
      'API testing',
      'Integration and system testing',
      'Acceptance testing',
      'Playwright',
      'Applitools visual regression',
      'Testing published packages',
      'Protocol analysis and simulation',
      'Robot serial diagnostics',
      'BDD/TDD',
      'UAT automation',
    ],
    Observability: ['Datadog'],
    'Applied AI': [
      'LLM tool orchestration',
      'Anthropic API integration',
      'AI evaluations',
      'Retrieval-augmented generation (RAG)',
      'Version-pinned retrieval context',
      'Amazon Bedrock',
      'Direct model APIs',
      'Agent skill authoring',
      'Agentic release tooling',
    ],
    'AI Coding Tools': [
      'Grok Build',
      'OpenAI Codex',
      'Claude Code',
      `GitHub Copilot (started in ${agenticAiSince})`,
    ],
  },
  experience: [
    {
      company: site.employer,
      title: 'Software Development Engineer in Test IV (SDET IV)',
      previousTitle: 'Software Development Engineer in Test III (SDET III)',
      promotedIn: 'February 2024',
      assignment: 'Build & Release Manager',
      assignmentSince: 'February 2024',
      directReportSince: 2025,
      start: '2021-06',
      end: null,
      location: 'Remote / Long Island City, NY (company HQ)',
      highlights: [
        'Set quality standards and mentor SDETs and QA engineers. Built test frameworks that shortened robot software release cycles.',
        'Design hardware-in-the-loop tests for robots, desktop apps, and APIs. Test JavaScript packages as customers install them.',
        'Own CI/CD for two robot operating systems and the application suite. Built release tools with AI agents and helped more engineers run releases.',
        'Moved AWS deployments and publishing for four npm packages to short-lived OIDC credentials.',
        'Designed and helped implement AWS build changes that saved $60,000 in 2026. Projected annual savings are $100,000. Led improvements to AWS operations reporting.',
        'Own Protocol Library (https://library.opentrons.com) from feature prioritization through production support. Build and operate Opentrons Accounts with Datadog monitoring and incident detection.',
        'Manage OAuth/OIDC authentication and authorization across web products.',
        'Lead development on the Opentrons AI platform team. Translate scientific workflows into acceptance criteria and use evaluations to weigh accuracy, usability, reliability, effort, and cost.',
        'Maintain Opentrons AI v1 on AWS ECS with Amazon Bedrock and direct model APIs. Built bounded tool loops for protocol generation and simulation and regression tests for chained and parallel calls.',
        'Improved v1 retrieval with version-pinned API documentation, curated routing metadata, and CI coverage checks.',
        'Build reusable agent skills for protocol authoring and verification.',
        'Built asynchronous protocol analysis and simulation services and added serial diagnostics and log archives to robot tooling.',
      ],
    },
    {
      company: 'TEKsystems',
      title: 'Test Automation Architect (Practice Architect, Continuous Testing)',
      start: '2019-08',
      end: '2021-06',
      location: 'Remote',
      highlights: [
        'Led pytest automation for a ten-person game engine team.',
        'Led browser acceptance testing in Azure DevOps for a five-person team building an energy company’s website.',
      ],
    },
    {
      company: 'Rackspace',
      title: 'Software Developer, Test III',
      start: '2016-11',
      end: '2019-08',
      location: 'Remote',
      highlights: [
        'Led test engineering for a dedicated-device portal spanning customer-facing applications, ETL pipelines, and APIs.',
        'Python, Java, TypeScript, Jenkins, OpenShift, Docker, GraphQL, Elasticsearch.',
      ],
    },
    {
      company: 'Xpanxion',
      title: 'Test Architect / Lead Automation Engineer',
      start: '2009-12',
      end: '2016-11',
      location: 'Remote',
      highlights: [
        'Advised clients on QA strategy during two tenures, December 2009–November 2012 and July 2013–November 2016.',
        'Built test frameworks for web, API, ETL, mobile, and desktop applications.',
        'Used Cucumber, JUnit, and TestNG for BDD/TDD and JMeter and LoadRunner for performance testing.',
      ],
    },
    {
      company: 'Epiq Systems, Standard Beverage, self-employed',
      title: 'Earlier software, QA, and IT roles',
      start: '2003-05',
      end: '2013-07',
      location: 'Kansas / Nebraska / remote',
      highlights: [
        'C# and Selenium automation, QA leadership for enterprise web and ETL.',
        'Built internal web applications and an operations dashboard for executives and managers at Standard Beverage in 2009.',
        'Set up websites, AV systems, and databases for nonprofits as an independent contractor.',
      ],
    },
  ],
  operationsSummary:
    'I spent about six years in distribution, including three leading frontline teams at Target.',
  operations: [
    {
      organization: 'Target Distribution Center',
      role: 'Group Leader',
      period: 'April 2006 to April 2009',
      description:
        'I led my team from last to first in the department on adjusted productivity and quality. At a Topeka facility with over 500 associates, I managed hiring, coaching, and payroll and introduced inventory process changes.',
    },
    {
      organization: 'Food Service Warehouse',
      role: 'Warehouse operations',
      period: '2000 to 2003',
      description: 'I selected orders and loaded trucks.',
    },
  ],
  community: {
    organization: 'Lawrence Trail Hawks',
    role: 'Treasurer and Board Member',
    period: '2016 to present',
    description: 'I volunteer as treasurer for this local nonprofit trail running club.',
  },
  education: [
    {
      school: 'Kansas State University',
      degree: 'BS, Physical Sciences',
      start: '1996',
      end: '2003',
    },
  ],
  certifications: ['CTFL (ISTQB Certified Tester Foundation Level)'],
  aiValidationInterest:
    'I’m exploring how acceptance tests, AI evaluations, and production telemetry can guide coding agents. Agents can suggest tests and summarize results. People set the criteria, review ambiguous results, and decide when to ship.',
} as const;

export type ResumeFacts = typeof resumeFacts;
