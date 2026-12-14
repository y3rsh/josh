// Curated resume; career evidence is archived in docs/resume-source.md.
export const resume = {
  name: 'Josh McVey',
  title: 'Software Engineer & Technical Lead | Applied AI, Automation & Quality',
  location: 'Lawrence, KS',
  links: [
    {
      label: 'joshmcvey.com',
      url: 'https://joshmcvey.com',
    },
    {
      label: 'yersh13@gmail.com',
      url: 'mailto:yersh13@gmail.com',
    },
    {
      label: 'linkedin.com/in/joshmcvey',
      url: 'https://www.linkedin.com/in/joshmcvey',
    },
    {
      label: 'github.com/y3rsh',
      url: 'https://github.com/y3rsh',
    },
  ],
  summary:
    'Hands-on software engineer and technical lead with 25 years across engineering, consulting, and operations. I build and operate full-stack products and automate workflows. I’m exploring how teams can use test results and production feedback to validate software built with AI. Leadership and mentoring since 2006.',
  skills: [
    {
      group: 'Quality & Reliability',
      items:
        'Lead SDET, test architecture, hardware-in-the-loop (HIL) testing, shift-left testing, testability, test framework design, API, integration, acceptance, and system testing, pytest, Playwright/Puppeteer, Applitools, Selenium, consumer-package testing, BDD/TDD, UAT automation',
    },
    {
      group: 'Software & Integration',
      items:
        'Full-stack and internal applications, systems integration, REST, GraphQL, OAuth/OIDC, PostgreSQL, Node, FastAPI, uv, typed robot SDKs, Python, TypeScript, JavaScript, Java, C#, Groovy',
    },
    {
      group: 'Platform & Delivery',
      items:
        'CI/CD and infrastructure (since 2013), AWS ECS, GitHub Actions, Docker, Kubernetes / OpenShift, Helm, Datadog; release orchestration, OIDC for AWS and npm, robot diagnostics',
    },
    {
      group: 'AI & Technical Practice',
      items:
        'LLM tool orchestration, Anthropic APIs, AI evaluations, retrieval-augmented generation (RAG), Amazon Bedrock, agent skills and release tooling; code review and mentoring',
    },
    {
      group: 'Product & Operations',
      items:
        'Workflow discovery, business requirements, process improvement, dashboards and reporting, prioritization, acceptance criteria, feasibility, evaluation, and tooling adoption',
    },
    {
      group: 'AI Coding Tools',
      items:
        'Started with GitHub Copilot. Now use Grok Build, OpenAI Codex, and Claude Code. Experimenting with Grok Bots and Dots.',
    },
  ],
  experience: [
    {
      company: 'Opentrons Robotics',
      location: 'Remote (HQ: Long Island City, NY)',
      title: 'Software Development Engineer in Test IV (SDET IV)',
      period: 'Company tenure: Jun 2021 to present',
      bullets: [
        'Promoted from Software Development Engineer in Test III (SDET III) in February 2024. Build & Release Manager functional leadership assignment since February 2024.',
        'Manage one direct report (since 2025). Establish quality practices and mentor SDETs and QA engineers across the robot software stack. Built test frameworks that shortened robot software release cycles.',
        'Architect hardware-in-the-loop, pytest, Playwright, and Applitools verification across on-robot systems, desktop applications, APIs, and packaged JavaScript.',
        'Own CI/CD for two robot operating systems and the application suite. Built agentic release tooling and helped engineers adopt it. Secured AWS deployments and publishing for four npm packages with short-lived OIDC credentials.',
        'Proposed and architected AWS build system changes my team and I implemented. Saved $60,000 in 2026, with projected annual savings of $100,000. Led AWS operations reporting improvements.',
        'Own Protocol Library as its full-stack developer, prioritizing improvements based on user and business needs, building features, and operating it in production. Build and operate Opentrons Accounts with Datadog monitoring.',
        'Own OAuth/OIDC authentication and authorization across web products. Built asynchronous protocol analysis and simulation services.',
        'Lead development on the Opentrons AI platform team. Define acceptance criteria from scientific workflows and use evaluations to weigh usability, accuracy, reliability, and cost. Maintain Opentrons AI v1 on AWS ECS with Bedrock and direct model APIs. Built bounded tool loops, version-pinned retrieval, and regression checks.',
      ],
    },
    {
      company: 'TEKsystems',
      location: 'Remote',
      title: 'Test Automation Architect, Continuous Testing Practice',
      period: 'Aug 2019 – Jun 2021',
      bullets: [
        'Practice architect for continuous testing. Adapted automation to client workflows and delivery systems.',
        'Led pytest feature automation for a gaming-engine team of 10 (Python) and browser UAT in Azure DevOps for an energy-sector website team of 5 (JavaScript/TypeScript).',
      ],
    },
    {
      company: 'Rackspace',
      location: 'Remote',
      title: 'Software Developer, Test III (Lead SDET)',
      period: 'Nov 2016 – Aug 2019',
      bullets: [
        'Lead SDET on a dedicated-device web portal spanning customer-facing applications, ETL pipelines, and APIs; wrote and reviewed code across teams.',
        'Automation and services in Python (pytest, requests, Selenium), Java (TestNG, RestAssured), TypeScript (Ava, Puppeteer), and Groovy (Grails, Spock).',
        'Delivery stack: Jenkins, OpenShift/Kubernetes, Helm, Docker, GraphQL, StreamSets, Elasticsearch.',
      ],
    },
    {
      company: 'Xpanxion',
      location: 'Remote / Kearney, NE',
      title: 'Test Architect · Lead Automation Engineer · Automation Test Lead / Manager',
      period: '2009–2012; 2013–2016',
      bullets: [
        'Delivered QA strategy and automation within existing systems on long-term client engagements.',
        'Built frameworks for web, APIs, ETL, mobile, and desktop; BDD/TDD with Cucumber-JVM, JUnit, TestNG, NUnit, and MSTest.',
        'Performance testing with LoadRunner and JMeter; mentored engineers on automation and testing.',
      ],
    },
    {
      company: 'Earlier roles',
      location: 'Kansas / Nebraska',
      title: 'Epiq Systems · Standard Beverage · Independent IT',
      period: '2003 – 2013',
      bullets: [
        'Epiq Systems (2012–2013): C# unit-test and coded-UI automation for web and desktop applications.',
        'Standard Beverage (2009): Worked with departments on internal ASP.NET/VB.NET apps and reporting. Built an operations dashboard with drilldowns and designed DB2 and SQL Server databases.',
        'Independent IT: nonprofit websites, networks, databases, AV implementation, and end-user training.',
      ],
    },
  ],
  operationsSummary:
    'About six years in warehouse and distribution operations, including three in operational leadership at Target.',
  operations: [
    'Target Distribution Center | Group Leader | April 2006 to April 2009. Led frontline teams in a Topeka facility with more than 500 associates. Managed hiring, coaching, and payroll against plan. Rolled out inventory process changes and led the team from last to first in the department on adjusted productivity and quality.',
    'Food Service Warehouse | Warehouse operations | 2000 to 2003. Selected orders and loaded trucks.',
  ],
  community:
    'Lawrence Trail Hawks | Treasurer and Board Member | 2016 to present. Provide volunteer financial stewardship and governance for a local nonprofit trail running organization.',
  education: [
    {
      school: 'Kansas State University',
      degree: 'B.S., Physical Sciences',
      period: '1996 – 2003',
    },
  ],
  personalProjects: [
    {
      description:
        'EasyTrivia (easytrivia.us): Used coding agents to quickly build and launch a trivia site for personal use.',
      url: 'https://easytrivia.us/',
    },
    {
      description: 'Kindness Log (kindnesslog.org): Built a web app for tracking volunteer hours.',
      url: 'https://kindnesslog.org/',
    },
  ],
  professionalDevelopment:
    'Applied AI and agentic experience since 2023. DataCamp AI engineering coursework in progress. I’m exploring tests as data, AI evaluations, and production telemetry to validate software built with agents. Agents can suggest tests and summarize results. People set acceptance criteria and decide when to ship.',
  certifications: ['ISTQB Certified Tester, Foundation Level (CTFL)'],
};
