export const hero = {
  eyebrow: 'Software Engineering Lead',
  headline: 'I build systems that help engineering teams ship reliable software.',
  lede: 'With 15+ years in software, I build test infrastructure, CI/CD pipelines, and developer tools that give teams faster feedback and more confidence in releases. At Opentrons, I lead hands-on work across robot software delivery and applied AI, and take projects from design through production support.',
  resumeLabel: 'Download resume (PDF)',
} as const;

export const facets = {
  title: 'What I bring',
  intro:
    'I connect product purpose, people, and engineering. Understanding the business and the people using the software shapes what I build, how I test it, and how I get it into use.',
  items: [
    {
      id: 'product-purpose',
      heading: 'Product & business understanding',
      body: 'I work to understand the whole product: its primary users, their workflows, the business objectives behind it, and the job the software needs to do. I use that context to question assumptions, clarify requirements, and make engineering tradeoffs that support the intended outcome.',
    },
    {
      id: 'stakeholders',
      heading: 'Technical ownership & mentorship',
      body: 'My consulting background helps me turn loosely defined problems into work a team can deliver. I clarify the workflow and constraints, make tradeoffs about reliability and maintenance, and stay hands-on through implementation and troubleshooting. I mentor engineers and share the tools and practices that help them own the work.',
    },
    {
      id: 'test-architecture',
      heading: 'Lead SDET & Test Architect',
      body: 'Quality starts before the code is written. I bring testability and failure modes into design, build automation into development, and carry verification through integration, release, and production. I build pytest/Playwright frameworks, visual regression checks with Applitools, and tests that verify packages as external consumers install them. I focus coverage on software behavior and failure modes that matter to users, so developers get evidence they can act on.',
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
      body: 'I own build and release pipelines for two robot operating systems and the application suite. That includes CI/CD, monitoring, and developer tooling, plus OIDC-based npm publishing without long-lived publish tokens. I work hands-on with engineers across teams to diagnose issues and get software into use.',
    },
  ],
} as const;

export const selectedWork = {
  title: 'Selected engineering work',
  intro: 'Test infrastructure, release tooling, and applications I’ve built.',
  items: [
    {
      heading: 'Cloud applications & identity',
      body: 'I architect, build, and operate Protocol Library and Opentrons Accounts. I own OAuth/OIDC authentication and authorization across web products and use Datadog to detect incidents in the services I support.',
      link: { label: 'Explore Protocol Library', url: 'https://library.opentrons.com' },
    },
    {
      heading: 'Test architecture & robot software delivery',
      body: 'Robot software releases need feedback from hardware, desktop, and API tests. I built automated frameworks that shortened release cycles and own the pipelines for two robot operating systems and the application suite. I also built agentic release tooling so more colleagues can run releases.',
      link: {
        label: 'Public Opentrons contributions',
        url: 'https://github.com/pulls?q=is%3Apr+author%3Ay3rsh+org%3AOpentrons',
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
    {
      heading: 'flex-talk | Open-source developer tooling',
      body: 'I built a typed TypeScript SDK for the Opentrons Flex HTTP API and reusable, framework-independent tools for robot discovery and diagnostics. It’s a personal project exploring how the same interfaces can serve developers and coding agents.',
      link: { label: 'View flex-talk on GitHub', url: 'https://github.com/y3rsh/flex-talk' },
    },
  ],
} as const;

export type ExperienceRole = {
  company: string;
  title: string;
  period: string;
  accent: string;
  summary: string;
  links?: { label: string; url: string }[];
};

export const experience: { title: string; roles: ExperienceRole[] } = {
  title: 'Experience',
  roles: [
    {
      company: 'Opentrons Labworks',
      title: 'Lead Software Engineer and Build & Release Manager',
      period: 'Feb 2024 to present',
      accent: '#6366f1',
      summary:
        'Own build and release pipelines for two robot operating systems and the application suite, alongside lead-level software development on the Opentrons AI platform. Maintain Opentrons AI v1 and own OAuth/OIDC authentication. Added release ownership in February 2024 while continuing the engineering and testing role below.',
      links: [{ label: 'Protocol Library', url: 'https://library.opentrons.com' }],
    },
    {
      company: 'Opentrons Labworks',
      title: 'Senior Developer and SDET',
      period: 'Jun 2021 to present',
      accent: '#3b82f6',
      summary:
        'Work on hardware-in-the-loop testing and architect test automation across on-robot systems, desktop applications, and HTTP APIs; mentor engineers in testing. Build and operate Protocol Library and Opentrons Accounts, with GitHub Actions/AWS CI/CD and Datadog monitoring. Test frameworks shortened robot software release cycles.',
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
      title: 'Epiq Systems, Standard Beverage, Target, independent IT work',
      period: '2003 to 2013',
      accent: '#64748b',
      summary:
        'Automation in C# and Selenium, QA leadership for enterprise web and ETL, retail operations leadership, and nonprofit web and AV implementation. 20+ years across engineering, consulting, and operations.',
    },
  ],
};

export const aiSection = {
  title: 'Engineering with AI',
  intro:
    'My work on Opentrons AI v1 includes evaluations, retrieval improvements, and regression checks for multi-step tool calls. The same quality engineering questions apply to coding agents: what behavior matters, what can we verify deterministically, and what evidence should a reviewer see before accepting a change?',
  learning: [
    'I’m exploring tests as data: humans define expected behavior as structured examples, and a separate harness executes them. The examples give reviewers an executable contract they can inspect and protect when agents change the implementation. I’m interested in where this makes acceptance tests easier to review, generate, and maintain.',
    'I’m taking DataCamp courses in AI engineering and experimenting with agent-assisted test design, code review, and reusable agent skills. I’m interested in how context, model choice, and token budgets affect the cost and maintenance of these workflows. I judge them by the value and reliability of the software they help teams deliver.',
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

export const contactSection = {
  title: 'Let’s talk',
  intro:
    'I’m based in Lawrence, Kansas, and interested in senior, staff, and principal engineering roles, including hands-on technical leadership. I’m looking for Kansas City-area hybrid or fully remote roles across the US and would consider an exceptional onsite role in the Kansas City metro. My focus is quality engineering, test infrastructure, DevOps, developer productivity, platform engineering, and applied AI evaluation and reliability.',
} as const;
