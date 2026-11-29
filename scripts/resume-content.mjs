// Curated resume; career evidence is archived in docs/resume-source.md.
export const resume = {
  name: 'Josh McVey',
  title: 'Software Engineering Lead | Quality, DevOps & Developer Experience',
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
    'Hands-on software engineering lead with 20+ years across engineering, consulting, and operations. I design test infrastructure, build CI/CD pipelines and developer tools, and own applications through production. I pair AI tool orchestration and retrieval with evaluations and regression checks. Open to senior, staff, principal, and hands-on technical lead roles in the Kansas City area (hybrid or select onsite) or fully remote in the US.',
  skills: [
    {
      group: 'Quality & Reliability',
      items:
        'Lead SDET, test architecture, hardware-in-the-loop (HIL) testing, shift-left testing, testability, test framework design, API, integration, acceptance, and system testing, pytest, Playwright/Puppeteer, Applitools, Selenium, consumer-package testing, BDD/TDD, UAT automation',
    },
    {
      group: 'Software & Integration',
      items:
        'Python, TypeScript, JavaScript, Java, C#, Groovy; REST, GraphQL, OAuth/OIDC, PostgreSQL, Node, FastAPI, uv; typed robot SDKs and full-stack applications',
    },
    {
      group: 'Platform & Delivery',
      items:
        'AWS ECS, GitHub Actions, CI/CD, Docker, Kubernetes / OpenShift, Helm, Datadog; release orchestration, OIDC npm publishing, robot diagnostics',
    },
    {
      group: 'AI & Technical Practice',
      items:
        'LLM tool orchestration, Anthropic APIs, AI evaluations, retrieval-augmented generation (RAG), Amazon Bedrock, agent skills and release tooling; code review and mentoring',
    },
  ],
  experience: [
    {
      company: 'Opentrons Labworks',
      location: 'Remote (HQ: Long Island City, NY)',
      title: 'Lead Software Engineer & Build & Release Manager',
      period: 'Feb 2024 – Present',
      bullets: [
        'Own release pipelines for two robot operating systems and the application suite; built agentic tooling that lets more team members run releases.',
        'Lead software developer on the team building the Opentrons AI platform.',
        'Maintain and evaluate Opentrons AI v1 on AWS ECS with Bedrock and direct model APIs. Implemented bounded LLM tool loops and version-pinned retrieval context with regression tests and CI coverage checks.',
        'Own OAuth/OIDC authentication across web products; developed robot-interaction clients, agent skills, and asynchronous protocol analysis and simulation services.',
        'Added build and release responsibilities in February 2024 while continuing the software development and SDET work below.',
      ],
    },
    {
      company: 'Opentrons Labworks',
      location: 'Remote (HQ: Long Island City, NY)',
      title: 'Senior Developer & SDET',
      period: 'Jun 2021 – Present',
      bullets: [
        'Architect, build, and operate Protocol Library (library.opentrons.com) and Opentrons Accounts, from application design through implementation.',
        'Shortened robot software release cycles with automated test frameworks. Built GitHub Actions and AWS delivery pipelines and enabled OIDC publishing for four npm packages.',
        'Implemented Datadog monitoring and proactive incident detection across cloud services.',
        'Work on hardware-in-the-loop testing and architect pytest/Playwright and Applitools verification across robot APIs, web apps, and packed JavaScript packages; extend serial/log diagnostics and mentor engineers in testing.',
      ],
    },
    {
      company: 'TEKsystems',
      location: 'Remote',
      title: 'Test Automation Architect — Continuous Testing Practice',
      period: 'Aug 2019 – Jun 2021',
      bullets: [
        'Practice architect for continuous testing across client engagements.',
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
        'Hands-on QA strategy and automation consulting on long-term client engagements.',
        'Built frameworks for web, APIs, ETL, mobile, and desktop; BDD/TDD with Cucumber-JVM, JUnit, TestNG, NUnit, and MSTest.',
        'Performance testing with LoadRunner and JMeter; mentored engineers on automation and testing.',
      ],
    },
    {
      company: 'Earlier roles',
      location: 'Kansas / Nebraska',
      title: 'Epiq Systems · Standard Beverage · Target · Independent IT',
      period: '2003 – 2013',
      bullets: [
        'Epiq Systems (2012–2013): C# unit-test and coded-UI automation for web and desktop applications.',
        'Standard Beverage (2009): ASP.NET/VB.NET applications, operations dashboards, and DB2 / SQL Server database design.',
        'Earlier work: operations at Target; nonprofit websites, networks, databases, AV implementation, and end-user training.',
      ],
    },
  ],
  education: [
    {
      school: 'Kansas State University',
      degree: 'B.S., Physical Sciences',
      period: '1996 – 2003',
    },
  ],
  professionalDevelopment:
    'DataCamp AI engineering coursework in progress. Exploring tests as data and deterministic acceptance checks for agent-assisted software delivery.',
  certifications: ['ISTQB Certified Tester, Foundation Level (CTFL)'],
};
