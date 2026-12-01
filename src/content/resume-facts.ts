import { site } from '../site';

const ciCdInfrastructureSince = 2013;
const engineeringApproach =
  'I start by talking with the people who do the work and understanding what the business needs. I use that context to choose a solution, then build, test, and run it. I use feedback from users, tests, and production to see whether it made the work easier.';

/** Structured resume facts for machine-readable exports (resume.txt, llms.txt). */
export const resumeFacts = {
  agenticAiSince: 2023,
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
    `Hands-on software development engineer in test (SDET IV) and technical lead with ${site.professionalExperience} across engineering, consulting, and operations. I own full-stack products and internal tools from discovery through production support. My applied AI work pairs tool orchestration and retrieval with evaluations and regression checks.`,
    engineeringApproach,
    `Leadership and mentoring since ${site.leadershipSince} across distribution operations, consulting, and engineering.`,
  ],
  availability:
    'Open to full-time onsite or hybrid roles in Lawrence, Topeka, and greater Kansas City, and full-time, fully remote roles throughout the US. Occasional business travel is welcome.',
  workStyle:
    'I enjoy meeting customers and teammates face to face to understand their needs, solve problems together, and build relationships.',
  roleInterests:
    'I’m interested in hands-on Staff or Principal engineering, applied AI, technical product ownership, and business systems engineering. I’m open to established or newly created roles where I can make decisions about what to build and own the result in production.',
  businessTechnology: [
    'I want to work directly with owners and operations teams to build custom internal applications and dashboards, connect existing systems and data, and automate repetitive work such as document processing and reporting. AI-assisted development gives smaller teams more room to build around workflows that rely on spreadsheets, manual handoffs, or costly SaaS. I choose tools based on what will improve the work and measure the result in time, cost, or service quality.',
    'I’m open to being the first dedicated software engineer, joining a small technical team, or owning a portfolio of internal systems. I’m interested in small and midsize, family-owned, and regional businesses, including manufacturing, distribution, construction, engineering, healthcare, professional services, insurance, finance, agriculture, retail, and other service industries. I’m also open to nonprofits and other mission-driven organizations.',
  ],
  targetRoles: [
    'Staff Software Developer in Test (SDET)',
    'Staff Developer Experience',
    'Staff and principal software engineering, software engineering generalist roles, and hands-on technical leadership',
    'Quality engineering, test architecture, staff-level product verification, and test infrastructure',
    'DevOps, CI/CD, build and release, platform engineering, and developer experience',
    'Applied AI engineering, agentic systems, AI applications, evaluations, reliability, and AI-enabled engineering workflows',
    'Technical Product Owner, Technical Product Manager, AI Product Manager, Product Engineer, AI Product Builder, and hybrid engineering and product ownership roles',
    'Business Systems Engineering, internal tools and applications, systems integration, and business process automation',
    'AI Solutions Engineering, intelligent automation, and AI enablement and adoption',
    'Technology innovation and digital transformation roles focused on operational efficiency',
  ],
  skills: {
    product: [
      'User workflows and business requirements',
      'Prioritization',
      'Acceptance criteria and measurable outcomes',
      'Feasibility and tradeoff analysis',
      'Evaluation-driven iteration',
      'Developer tooling adoption',
      'Internal workflow discovery and process improvement',
    ],
    technicalPractice: [
      'Architecture',
      'Code review',
      'Mentoring',
      'Production support',
      'Cross-team troubleshooting',
    ],
    delivery: [
      `CI/CD and infrastructure (since ${ciCdInfrastructureSince})`,
      'GitHub Actions',
      'AWS ECS',
      'OIDC for AWS deployments and npm publishing',
      'Release orchestration',
    ],
    engineering: [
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
    quality: [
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
      'Consumer-package testing',
      'Protocol analysis and simulation',
      'Robot serial diagnostics',
      'BDD/TDD',
      'UAT automation',
    ],
    observability: ['Datadog'],
    ai: [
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
      'Cursor',
      'OpenAI Codex',
      'Claude Code',
      'GitHub Copilot (prior experience)',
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
        'Establish quality engineering practices and mentor SDETs and QA engineers across the robot software stack. Design and implement automated test frameworks that shortened robot software release cycles.',
        'Architect hardware-in-the-loop, pytest, Playwright, and Applitools verification across on-robot systems, desktop applications, APIs, and packaged JavaScript.',
        'Own CI/CD for two robot operating systems and the application suite. Built GitHub Actions and AWS pipelines and agentic release tooling. Treat developers as customers of internal tooling. Identify release pain points, prioritize improvements, and help colleagues adopt tooling that lets more of them run releases.',
        'Improved release security by moving AWS deployment jobs and publishing workflows for four npm packages to short-lived credentials through OIDC.',
        'Proposed and architected changes to AWS build systems and helped my team implement them. The changes saved $60,000 in 2026, with projected savings of $100,000 annually. Led improvements to AWS operations reporting.',
        'Own Protocol Library (https://library.opentrons.com) as its full-stack developer. Prioritize improvements based on user and business needs, choose technical approaches, build features, and operate the product in production. Build and operate Opentrons Accounts and implement Datadog monitoring and incident detection.',
        'Own OAuth/OIDC authentication and authorization across web products.',
        'Lead software development on the team building the Opentrons AI platform. Translate scientific workflows and customer intent into requirements, acceptance criteria, and measurable outcomes. Compare approaches for usability, accuracy, reliability, effort, and cost, and use evaluations and feedback to guide iteration. Maintain and evaluate Opentrons AI v1 on AWS ECS with Amazon Bedrock and direct model APIs.',
        'Implemented bounded LLM tool loops, version-pinned retrieval context, regression tests, and CI coverage checks for Opentrons AI v1.',
        'Built asynchronous protocol analysis and simulation services; extended robot tooling with serial diagnostics and diagnostic-log archives.',
      ],
    },
    {
      company: 'TEKsystems',
      title: 'Test Automation Architect (Practice Architect, Continuous Testing)',
      start: '2019-08',
      end: '2021-06',
      location: 'Remote',
      highlights: [
        'Adapted testing and automation to client workflows and delivery systems. Led pytest automation for a gaming engine team of 10.',
        'Led browser UAT in Azure DevOps for energy-sector .com testing with a team of 5.',
      ],
    },
    {
      company: 'Rackspace',
      title: 'Software Developer, Test III',
      start: '2016-11',
      end: '2019-08',
      location: 'Remote',
      highlights: [
        'Lead SDET on dedicated-device web portal.',
        'Customer-facing web apps, ETL, and APIs.',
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
        'Long-term QA strategy and automation consulting; two tenures, December 2009–November 2012 and July 2013–November 2016.',
        'Frameworks for web, API, ETL, mobile, and desktop.',
        'BDD/TDD with Cucumber, JUnit, TestNG; performance with JMeter and LoadRunner.',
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
        'At Standard Beverage in 2009, worked with departments on reporting and internal web applications. Built an operations dashboard with drilldowns for executives and operations managers.',
        'Nonprofit web, AV, and database work as independent contractor.',
      ],
    },
  ],
  operationsSummary:
    'About six years in warehouse and distribution operations, including three years leading frontline teams at Target. That work gave me firsthand experience with staffing, payroll constraints, and the day-to-day needs of the people using operational systems.',
  operations: [
    {
      organization: 'Target Distribution Center',
      role: 'Group Leader',
      period: 'April 2006 to April 2009',
      description:
        'Managed hiring, coaching, and performance in a Topeka distribution center with more than 500 associates. Managed payroll against plan and rolled out inventory process changes. Led the team from last to first in the department on adjusted productivity and quality.',
    },
    {
      organization: 'Food Service Warehouse',
      role: 'Warehouse operations',
      period: '2000 to 2003',
      description: 'Selected orders and loaded trucks.',
    },
  ],
  community: {
    organization: 'Lawrence Trail Hawks',
    role: 'Treasurer and Board Member',
    period: '2016 to present',
    description:
      'Provide volunteer financial stewardship and governance for a local nonprofit trail running organization.',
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
  aiPractice: [
    'Builds AI applications and tooling, including as a lead software developer on the Opentrons AI platform team.',
    'Implemented bounded LLM tool orchestration in Opentrons AI v1 with regression tests for chained and parallel tool calls.',
    'Improved Opentrons AI v1 retrieval context with version-pinned documentation, curated routing metadata, and CI coverage checks.',
    'Builds reusable agent skills for protocol authoring and verification, plus agentic release workflows.',
  ],
} as const;

export type ResumeFacts = typeof resumeFacts;
