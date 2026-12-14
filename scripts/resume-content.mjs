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
    'I bring 25 years of professional experience across engineering, consulting, and operations. I build full-stack products and AI applications, automate releases, and lead quality engineering for robot software. I’ve led teams and mentored colleagues since 2006.',
  skills: [
    {
      group: 'Quality & Reliability',
      items:
        'Lead SDET, Test Architect, hardware-in-the-loop (HIL) testing, shift-left testing, API, integration, acceptance and system testing, pytest, Playwright, Puppeteer, Applitools, Selenium, BDD/TDD, UAT automation',
    },
    {
      group: 'Software & Integration',
      items:
        'Full-stack and internal applications, systems integration, REST, GraphQL, OAuth/OIDC, PostgreSQL, Node, FastAPI, uv, typed robot SDKs, Python, TypeScript, JavaScript, Java, C#, Groovy',
    },
    {
      group: 'Platform & Delivery',
      items:
        'CI/CD and infrastructure (since 2013), AWS ECS, GitHub Actions, Docker, Kubernetes / OpenShift, Helm, Datadog, release orchestration, OIDC for AWS and npm, robot diagnostics',
    },
    {
      group: 'AI & Technical Practice',
      items:
        'LLM tool orchestration, Anthropic APIs, AI evaluations, retrieval-augmented generation (RAG), Amazon Bedrock, agent skills and release tooling, code review and mentoring',
    },
    {
      group: 'Product & Operations',
      items:
        'Workflow discovery, business requirements, process improvement, dashboards and reporting, prioritization, acceptance criteria, feasibility, evaluation, and tooling adoption',
    },
    {
      group: 'AI Coding Tools',
      items:
        'Grok Build, OpenAI Codex, and Claude Code. Started with GitHub Copilot in 2023. Experimenting with Grok Bots and Dots.',
    },
  ],
  experience: [
    {
      company: 'Opentrons Robotics',
      location: 'Remote (HQ: Long Island City, NY)',
      title: 'Software Development Engineer in Test IV (SDET IV)',
      period: 'Jun 2021 to present',
      bullets: [
        'Promoted from Software Development Engineer in Test III (SDET III) in February 2024, when I also took on Build & Release Manager responsibilities. I’ve managed one direct report since 2025.',
        'Set quality standards and mentor SDETs and QA engineers. Built pytest and Playwright frameworks that shortened robot software release cycles.',
        'Design hardware-in-the-loop tests for robots, desktop apps, and APIs. Check for visual regressions with Applitools and test JavaScript packages as customers install them.',
        'Own CI/CD for two robot operating systems and the application suite. Built tools that use AI agents to help more engineers run releases.',
        'Designed and helped implement AWS build changes that saved $60,000 in 2026. Projected annual savings are $100,000. Led improvements to AWS operations reporting.',
        'Moved AWS deployments and publishing for four npm packages to short-lived OIDC credentials.',
        'Own Protocol Library from feature prioritization through production support. Build and operate Opentrons Accounts with Datadog monitoring. Manage OAuth/OIDC authentication and authorization across web products.',
        'Built asynchronous services for protocol analysis and simulation.',
        'Lead development on the Opentrons AI platform team. Translate scientific workflows into acceptance criteria and use evaluations to weigh accuracy, usability, reliability, and cost.',
        'Maintain Opentrons AI v1 on AWS ECS with Amazon Bedrock and direct model APIs. Built bounded tool loops for protocol generation and simulation, version-pinned retrieval, and regression tests for chained and parallel calls.',
      ],
    },
    {
      company: 'TEKsystems',
      location: 'Remote',
      title: 'Test Automation Architect, Continuous Testing Practice',
      period: 'Aug 2019 – Jun 2021',
      bullets: [
        'Led Python test automation with pytest for a ten-person game engine team.',
        'Led browser acceptance testing in Azure DevOps for a five-person team building an energy company’s website with JavaScript and TypeScript.',
      ],
    },
    {
      company: 'Rackspace',
      location: 'Remote',
      title: 'Software Developer, Test III (Lead SDET)',
      period: 'Nov 2016 – Aug 2019',
      bullets: [
        'Led testing for a dedicated-device portal and reviewed code across customer-facing applications, ETL pipelines, and APIs.',
        'Built automation and services in Python, Java, TypeScript, and Groovy using pytest, Selenium, TestNG, RestAssured, Puppeteer, Grails, and Spock.',
        'Worked with Jenkins, OpenShift, Kubernetes, Helm, Docker, GraphQL, StreamSets, and Elasticsearch.',
      ],
    },
    {
      company: 'Xpanxion',
      location: 'Remote / Kearney, NE',
      title: 'Test Architect · Lead Automation Engineer · Automation Test Lead / Manager',
      period: '2009–2012; 2013–2016',
      bullets: [
        'Advised clients on QA strategy and mentored engineers on test automation.',
        'Built test frameworks for web, API, ETL, mobile, and desktop applications using Cucumber-JVM, JUnit, TestNG, NUnit, and MSTest.',
        'Tested performance with LoadRunner and JMeter.',
      ],
    },
    {
      company: 'Earlier roles',
      location: 'Kansas / Nebraska',
      title: 'Epiq Systems · Standard Beverage · Independent IT',
      period: '2003 – 2013',
      bullets: [
        'Automated unit and UI tests in C# for web and desktop applications at Epiq Systems (2012–2013).',
        'Built internal ASP.NET and VB.NET applications, reports, and an operations dashboard at Standard Beverage (2009). Designed DB2 and SQL Server databases.',
        'Set up websites, networks, databases, and AV systems for nonprofits and trained staff as an independent contractor.',
      ],
    },
  ],
  operationsSummary:
    'About six years in distribution, including three leading frontline teams at Target.',
  operations: [
    'Target Distribution Center | Group Leader | April 2006 to April 2009. Led my team from last to first in the department on adjusted productivity and quality. Managed hiring, coaching, and payroll and introduced inventory process changes at a Topeka facility with over 500 associates.',
    'Food Service Warehouse | Warehouse operations | 2000 to 2003. Selected orders and loaded trucks.',
  ],
  community:
    'Lawrence Trail Hawks | Treasurer and Board Member | 2016 to present. Oversee the nonprofit trail running club’s finances.',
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
        'EasyTrivia (easytrivia.us) — Built and launched a personal trivia site with coding agents.',
      url: 'https://easytrivia.us/',
    },
    {
      description: 'Kindness Log (kindnesslog.org) — Built a web app for tracking volunteer hours.',
      url: 'https://kindnesslog.org/',
    },
  ],
  professionalDevelopment:
    'I’m taking AI engineering courses on DataCamp and exploring tests as data. I’m interested in how acceptance tests, AI evaluations, and production telemetry can guide coding agents. People set the criteria, review ambiguous results, and decide when to ship.',
  certifications: ['ISTQB Certified Tester, Foundation Level (CTFL)'],
};
