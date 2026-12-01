# Resume Source of Truth

Aggregated, checked-in record of every fact about Josh McVey's career, pulled
from two sources **as they are**:

1. **The website** — `src/content/resume-facts.ts`, `src/content/site-copy.ts`,
   `src/content/career-map.ts`.
2. **The LinkedIn PDF export** — the previous `public/resume.pdf` (6-page
   LinkedIn export), decoded and transcribed here verbatim.

This document is the input. The optimized, download-facing resume ("v2") is
generated from `scripts/resume-content.mjs` into `public/resume.pdf`. When facts
change, update this file first, then reconcile `scripts/resume-content.mjs`.

---

## 1. Website data (current)

### Identity
- Name: Josh McVey
- Location: Lawrence, Kansas, United States
- Email: yersh13@gmail.com
- LinkedIn: https://www.linkedin.com/in/joshmcvey
- GitHub: https://github.com/y3rsh
- Website: https://joshmcvey.com

### Positioning (site)
- Eyebrow: Build & Release Manager · Lead SDET · Full Stack · Platform · AI-augmented delivery
- Headline (facts): Lead SDET, Build & Release manager, and process operator. 20+ years across QA strategy, test automation architecture, SDET, platform engineering, and software delivery.

### Summary (site)
- Lead SDET at Opentrons. Not the deepest expert in any single stack — the person who reads the situation, finds creative paths when resources are lean, and improves how the work gets done between idea and production.
- Improves CI/CD, release cadence, test strategy, and cross-team coordination by leveraging relationships and understanding the motivations and incentives underneath them.
- Manages Build & Release for two robot OSes and the full Opentrons application suite while cutting versions, tags, and deployments alongside the team.
- Owns Protocol Library, Opentrons Accounts, and authentication/authorization across web products; full-stack contributor on Opentrons AI.
- Early adopter of AI tools — daily user, writes Cursor skills, project rules, and workflows that make AI operational for the team.

### Target roles (site)
- Lead SDET and platform engineering
- Build & Release management and Developer Experience
- Consulting and trusted-advisor engagements for process repair

### Good fit (site)
- Process improvement across release pipelines, test strategy, and cross-team handoffs
- Brittle or missing test infrastructure
- Making AI-assisted development operational for a team
- Hard problems where relationships, motivations, and incentives are part of the solution
- One person who does architectural thinking and implementation

### Not a fit (site)
- Raw scaling problems on massive distributed systems as the primary mandate

### Skills (site)
- Leadership: Build & Release management, Team standups, Cross-team release coordination
- Delivery: CI/CD, GitHub Actions, AWS, Release tagging and deployment
- Engineering: Python, TypeScript, Java, pytest, OAuth/OIDC, GraphQL, Docker, Kubernetes/OpenShift, Helm
- Quality: SDET, Test automation architecture, API testing, BDD/TDD, UAT automation
- Observability: Datadog
- AI: Cursor skills and rules, AI-assisted feature delivery, OpenAI/Amplify integrations

### How I work with AI (site)
- I have been energized by learning and using AI tools. Staying on top of the rapid changes is a challenge — I keep up by reading and listening to podcasts. Faster iteration demands sharper taste, and I iterate fast on real work.
- In practice that means Cursor, Claude Code, Warp, skills, rules, and repeatable workflows that stay useful as the models change. It shows up in shipping: Opentrons AI features, robot interaction clients in TypeScript and Python, and the glue scripts that keep releases and tests honest. I treat AI as infrastructure for thinking and execution, then harden what works into production code.
- Early adopter — picks up new AI tools the day they ship and folds them into real development work.
- Uses AI tools daily in production development work, not as a demo.
- Writes Cursor skills, project rules, and repeatable workflows that survive model changes.
- Shipped Opentrons AI features and TypeScript/Python robot interaction clients.

### Certifications (site)
- CTFL (ISTQB Certified Tester Foundation Level)

### Education (site)
- Kansas State University — BS, Physical Sciences (1996–2003)

### Career lanes (site career map, 2003–2026)
- Consulting: 2003–2006, 2009–2016, 2019–2021
- Leadership and mentoring: continuous from 2006 to the present, beginning in distribution operations and continuing through consulting and engineering.
- Test architecture: 2009–2026
- Build & Release / platform: 2016–2019, 2021–2026

---

## 2. LinkedIn PDF export (verbatim transcription)

### Contact (from PDF)
- 1235 Stone Creek Dr, Lawrence KS, 66049
- 785-213-8975 (Mobile)
- yersh13@gmail.com
- www.linkedin.com/in/joshmcvey (LinkedIn)
- joshmcvey.com (Personal)
- github.com/y3rsh (Portfolio)

### Top Skills (from PDF)
- Leadership
- Project Management
- Solution Architecture

### Certifications (from PDF)
- CTFL

### Headline (from PDF)
Senior Software Engineer | AI Infrastructure & Platform | Full-Stack to DevOps | Lab Robotics

### Summary (from PDF)
I build and ship things end to end. At Opentrons I manage the build and release team responsible for two robot operating systems and the full application suite and I'm hands on, doing the work alongside them. Every version, every tag, every deployment. I'm also the full-stack developer on Opentrons AI and the Protocol Library, and I own authentication and authorization across all web products.

That range is real and deliberate. I manage people, processes, and I write code. I work closely with product and design. I've designed OAuth/OIDC auth architecture, built AI-driven robot interaction tooling with TypeScript/Python clients, and influenced product strategy for where AI fits in Opentrons products. I can lead a team standup, run an architecture conversation with a CTO, ship a new feature on Opentrons AI, mentor folks on their API testing, and cut a release.

I use AI tools constantly and treat that as a core part of how I work. I build skills, rules, and workflows that make AI more effective in my daily development practice. I'm always pushing that further as the tooling evolves.

I'm moving toward customer-facing engineering roles where the job is making AI actually work in production -- real implementation and adoption in technical environments where the stakes are real. If that's the problem you're trying to solve, I'd like to talk.

### Experience (from PDF)

**Opentrons Labworks Inc.** — 4 years 11 months (as of export)

- *Lead Software Engineer and Build & Release Manager* — February 2024 – Present (2 years 3 months) — Queens, New York, United States
  - Continuing my role as Lead Software Developer and SDET, I also lead efforts to improve software delivery across the organization—driving more efficient, timely, and high-quality releases for all our products, platforms, and packages. This includes streamlining processes, enhancing test automation, and fostering cross-team collaboration to ensure excellence at every stage of the release lifecycle.

- *Senior Developer and SDET* — June 2021 – Present (4 years 11 months) — Queens, New York, United States
  - At Opentrons, I lead the architecture, development, and management of our core cloud infrastructure and services, including full ownership of the Protocol Library web platform https://library.opentrons.com and Opentrons Accounts. I serve as project manager, architect, and lead developer—balancing strategic vision with hands-on execution.
  - Cloud platform ownership: Designing and evolving scalable, secure web services that power critical parts of the Opentrons ecosystem
  - Release cycle optimization: Architecting and implementing robust testing frameworks and automated processes to drive faster, reliable robot software releases
  - CI/CD automation: Leveraging GitHub Actions and AWS to build seamless continuous integration and deployment pipelines, boosting developer productivity and deployment agility
  - Monitoring & reliability: Utilizing Datadog for detailed performance monitoring and proactive incident detection to maintain high availability and system health
  - Cross-functional collaboration: Partnering closely with product, QA, and engineering teams to ensure smooth, coordinated releases and rapid issue resolution
  - Leadership & problem solving: Guiding teams through complex technical challenges while fostering a culture of continuous improvement and quality focus
  - My role combines deep technical expertise with strategic leadership, contributing directly to the innovation and operational excellence that drives Opentrons' success in automated biologics robotics.

**TEKsystems** — *Test Automation Architect* — August 2019 – June 2021 (1 year 11 months) — Remote
- Practice Architect - Continuous Testing (https://www.teksystems.com/en/devops-agile#our-capabilities)
- Gaming Engine feature testing using pytest. Led a team of 10. Python.
- .com testing in the Energy sector. UAT in browser tests in Azure DevOps. Leading a team of 5. JavaScript/TypeScript.

**Rackspace** (the #1 managed cloud company) — *Software Developer - Test III* — November 2016 – August 2019 (2 years 10 months) — Remote
- Lead software developer contributing to multiple teams. Lead SDET on the dedicated device web portal. Contribute by writing code, reviewing code, planning, researching, and leading. Products include customer facing web applications, ETL processes, and APIs.
- Python (pytest, requests, selenium, click), Java (testng, selenium, restAssured), JavaScript & TypeScript (Ava, Puppeteer), Groovy (Grails, Spock), Jenkins, OpenShift (Kubernetes), Helm, Docker, Git, GraphQL, StreamSets Data Collector, Elasticsearch.

**Xpanxion** — 3 years 5 months
- *Test Architect* — July 2016 – November 2016 (5 months) — Remote
- *Lead Automation Engineer* — July 2013 – July 2016 (3 years 1 month) — Remote
  - Hands on QA strategy and automation consultant. Typical engagements are long-term and strategic.
  - 5 years of Selenium experience in C# and Java.
  - 4 years of agile experience working with experienced agile practitioners and mentoring new agile practitioners. SCRUM and Kanban.
  - Authored multiple frameworks to implement or enhance automated testing for web browsers, web services, ETL, mobile, and desktop projects.
  - Experienced with many tools for SDLC process and quality practice: JIRA, Confluence, TFS, Rally, Bugzilla, SharePoint, Quality Center.
  - Performance Testing and Monitoring with LoadRunner, JMeter, custom packages, Visual Studio.
  - Implementing and sustaining BDD and TDD strategies using Cucumber-JVM, JBehave, JUnit, TestNG, NUnit, MSTest.
  - CI/CD tools: TFS, Git, SVN, Jenkins, Bamboo, uDeploy, Microsoft build tools, Chef.
  - Databases: Oracle, SQL Server, DB2, MySQL, PostgreSQL, MongoDB, Solr.
  - Languages/tools: Java, C#, Python, Groovy, SoapUI, QTP (UFT), RestAssured, Sikuli, CodedUI, and many others.
- *Automation Test Lead, Manager* — December 2009 – November 2012 (3 years) — Kearney, NE
  - Establish Automation Frameworks for engagements.
  - Directed Quality Assurance for the entire business unit of Xpanxion's second largest client.
  - Planned, guided, and reviewed all QA team members and deliverables for multiple projects.
  - Ensured deliverable quality across client/Xpanxion/third-party contracting personnel.
  - Heavily involved in recruiting, interviewing, onboarding, training, and mentoring of individual employees and teams.
  - Served as Lead Quality Assurance Analyst on customer facing enterprise web applications, multifaceted ETL, and database projects.
  - Created automation scripts (Selenium, QTP, SoapUI, CodedUI).
  - Completed web application performance and measurement effort (Fiddler and LoadRunner).
  - Composed and delivered performance reviews. Created and reviewed onboarding and training curriculum.
  - Provided technical consulting on tools and QA strategies to clients.

**Epiq Systems** — *Software Automation Engineer* — November 2012 – July 2013 (9 months) — Kansas City, Kansas
- Extensive automation with C# in unit test and coded UI framework on web and desktop applications.

**Standard Beverage** — *Junior Software Developer* — April 2009 – December 2009 (9 months) — Lawrence, Kansas
- One of only 5 team members providing development and support services to an organization with over 300 employees. Provided internal customer service and employee training. Exposed to many areas of IT.
- ASP.NET (VB.NET code-behind) web application for input and analysis of product market penetration.
- Company-wide redesign of reporting.
- Consulted with each department to create web applications and/or spreadsheets to meet business needs.
- Operations Dashboard web application tying operations metrics to dashboards and drilldown tools for VPs and operations managers.
- Performance enhancement to existing code on the IBM iSeries in RPGIV. SQL performance tuning. Database designer and manager for all application databases on DB2 and Microsoft SQL Server 2008.

**Target** — *Group Leader* — April 2006 – April 2009 (3 years 1 month) — Topeka, Kansas
- Rapidly promoted in recognition of exceptional performance as a leader. Directed all aspects of departmental operational technical functions for a facility employing over 500 associates. Primary role was performance management of the team including hiring, performance reviews, coaching, and disciplinary action up through termination.
- Improved team performance from worst in the department to leading the department in base-adjusted productivity and quality.
- Consistently underspent payroll budget plan by 5%–25%.
- Rolled out numerous technical changes in processes and procedures within proprietary inventory management and tracking systems.
- Liaison with development team for payroll and performance-tracking web applications.
- Created database-driven spreadsheets tracking everything from vacation calendars to budgets.
- Served as facility representative and participant during executive recruitment and interviews.
- Planned, organized, and implemented the Distribution Center summer picnic for 500 team members and families.

**Self Employed** — *Information Technology and Media Implementation Specialist* — May 2003 – April 2006 (3 years)
- Managed and created multiple websites, intranets, and information strategies for non-profit organizations. Implemented networks and audio-visual systems. Developed contact databases. Created video presentations and training. Trained end-users on implemented technologies.

### Education (from PDF)
- Kansas State University — BS, Physical Sciences · (1996 – 2003)

---

## 3. Reconciliation notes

- Dates: the site rounds Xpanxion to "2009 to 2016"; the PDF splits it into
  Lead Automation Engineer (2013–2016) plus Automation Test Lead/Manager
  (2009–2012), with a separate Epiq Systems stint (2012–2013) in between.
- Opentrons HQ is Long Island City, NY (the old LinkedIn PDF labeled it "Queens, New York"); Josh works remote from Lawrence, KS. v2 uses "Long Island City, NY".
- The site's public headline emphasizes Build & Release + Lead SDET + platform;
  the LinkedIn summary leans toward "making AI work in production." v2 keeps the
  Build & Release / SDET / platform core and foregrounds the AI-in-production
  angle, since both are current and true.


## 4. October 2026 positioning update

The earlier website snapshots above are historical source material. Current presentation leads with hands-on software engineering, systems integration, robotics software, and platform. Lead SDET and test architecture remain supporting technical capabilities.

User-confirmed preferences: Lawrence, Kansas; remote work with approximately 15–40% travel; selectively exploring senior/staff/principal IC opportunities. Industry interests are targets, not claims of domain experience.

The archived LinkedIn description explicitly says the February 2024 responsibilities continue the existing development/SDET role. Both original date ranges remain open; the website and PDF now explain this overlap. Xpanxion is presented as two tenures rather than uninterrupted employment.


## Testing positioning correction

Josh confirmed that testing is a central engineering strength: shifting quality left and making sure systems work from start to finish. Lead SDET and Test Architect should remain visible in top-line positioning, with testability, automation, and verification integrated across the delivery lifecycle. The full-stack and systems work complements this depth. Cross-stack robot test architecture and mentoring are supported by the original website copy.

## Product and business positioning

Josh confirmed that the website and resume should emphasize understanding the whole product: its purpose, primary users and their workflows, business objectives, software objectives, and stakeholders. This understanding connects people and development processes to engineering decisions and software delivery. The resume summary and skills now reflect this emphasis alongside Lead SDET and Test Architect positioning.

## November 2026 homepage direction

Josh wants the homepage to express a particular interest in AI engaging with the physical world, building on his work at Opentrons. He is interested in hands-on, customer-facing engineering: working directly with customer teams on implementation and troubleshooting, developing deep expertise in a product, and connecting customer needs with hardware and software teams. Forward-deployed, field applications, and solutions engineering describe this desired work; they are target roles, not claimed prior job titles or customer deployment experience. Existing Lead SDET and Test Architect positioning, Lawrence location, and remote/travel preferences remain applicable.

### AI application development emphasis

Josh confirmed that he is a primary, lead-level software developer on the team building the Opentrons AI platform, in addition to maintaining Opentrons AI v1 and creating AI applications, projects, and tooling. Present that work alongside robot software testing and build and release in the homepage opening and resume positioning. Use “Opentrons AI platform” as the product wording. Describe it as active development; do not imply a release, sole authorship, or that the previously documented v1 infrastructure and implementation details also apply to the platform.

### Balanced engineering positioning (November 11, 2026)

Josh confirmed that his work includes hardware-in-the-loop testing and asked to balance AI engineering with testing and build and release of robot software. The opening should give these responsibilities comparable prominence. Keep Lead SDET and Test Architect visible and describe hardware-in-the-loop testing explicitly. His lead-level development role on the Opentrons AI platform remains current, alongside release ownership for two robot operating systems and the application suite. This supersedes the earlier preference for an AI-first headline; customer-facing implementation and work connecting software to physical systems remain interests.

## AI product delivery update (October 2026)

Josh maintains and assists the team with the Opentrons AI v1 product: conducting evaluations, upgrading models and API usage, and enhancing retrieval-augmented generation (RAG). He provides the product infrastructure and framework, including AWS ECS, Amazon Bedrock, and direct model API calls.

Josh also built agentic tooling that enables delegation of robot software and operating-system release pipelines to a broader team, including colleagues with less technical experience who can conduct the release process.

## Public contribution evidence update (October 22, 2026)

Evidence and claim boundaries are recorded in [the public contribution review](public-contributions-resume-review-2026-10-22.md).

- Implemented bounded multi-round LLM tool orchestration for protocol generation and simulation, with regression tests for chained and parallel tool calls (Opentrons/opentrons #22474).
- Improved retrieval context with version-pinned API documentation, curated document-routing metadata, and CI coverage checks (#21732).
- Built an asynchronous FastAPI protocol-evaluation service with analysis and simulation in version-specific Python environments (Opentrons/protocol-evaluation #1–3).
- Extended robot tooling with FTDI serial diagnostics, persistent transcripts, diagnostic archives, and agent review workflows (Opentrons/flex-testing-agent #1, #3, #4).
- Modernized verification with pytest/Playwright, Applitools visual regression, and consumer-style testing of four packed JavaScript packages (#20727, #20630, #21217).
- Implemented OIDC npm Trusted Publishing for four packages and hardened AI application authentication, feedback sanitization, and error handling (#22014, #21141, #22558, #22557).
- Personal project flex-talk provides a typed TypeScript robot SDK, portable agent tools with JSON-schema inputs, and reusable agent skills. Do not imply company-wide adoption or a current MCP implementation.

The streaming PR (#20908) closed without merging; the Golden Studio harness (#22535) is an informational prototype. Neither is presented as a shipped production accomplishment. Existing AWS ECS, Bedrock, and agentic release-tooling claims remain based on Josh's earlier confirmation.

## November 29, 2026 career direction

This update supersedes earlier targeting and travel preferences. Josh targets
senior, staff, principal, and hands-on technical lead roles in quality engineering,
test architecture and infrastructure, DevOps and release engineering, developer
experience, platform engineering, and applied AI and its evaluation and reliability.
Based in Lawrence, he prioritizes Kansas City-area hybrid and fully remote US roles
and would consider an exceptional onsite role in the Kansas City metro. Field
deployment, extensive travel, and physical equipment servicing are outside his
current search.

Lead with hands-on software engineering and ownership through production. Quality
engineering, automation, release systems, and developer productivity are the
foundation. Keep official titles and overlapping Opentrons dates as recorded.
Lead SDET, test architecture, and hardware-in-the-loop testing remain demonstrated
capabilities. Applied AI experience includes active development on the Opentrons
AI platform, evaluations and retrieval for v1, and agentic release tooling.

DataCamp AI engineering coursework is in progress. Current exploration includes
tests as data, human-owned acceptance criteria, deterministic verification,
agent-assisted test design and review, reusable skills, context and model selection,
and the economics of agent-assisted delivery. Software factories and multi-agent
architectures are areas of interest. The brief supplies no specific course titles,
completed credentials, or verified cost and productivity figures.

References for tests as data:

- [Thoughtworks Technology Radar](https://www.thoughtworks.com/en-us/radar/techniques/tests-as-data-over-tests-as-code)
- [Matteo Vaccari, Tests as data](https://martinfowler.com/articles/tests-as-data.html)

## Portfolio refinement brief

Use **Opentrons Robotics** as Josh's employer name in public portfolio and
résumé copy to make its robotics focus clear. Keep official product names,
such as **Opentrons AI** and **Opentrons Accounts**, and GitHub identifiers as
published. Earlier excerpts preserve the wording of their original sources.

Josh takes a whole-system approach that starts with understanding what the
business needs and how people use the software. He draws on experience building,
testing, and running software to find ways to work with AI agents, verify their
work, and use signals from tests and production to improve what teams build.

Josh wants the portfolio to emphasize verification in the AI era. As AI lets
teams work at higher levels of abstraction, he wants them to consider what they
can verify, what they can observe in production, and what the system costs to
build and run. He is interested in how test results, regressions, and telemetry
can guide agents as they investigate problems and propose improvements for
human review. One example he follows is
[Anthropic's Messages API migration to Rust](https://www.anthropic.com/research/migrating-api-to-rust).

As agents make code cheaper to write, Josh wants to focus on specifying product
behavior and engineering constraints, then verifying the result with tests,
review, and production signals. He is interested in experimenting with both
hill-climbing loops for measurable goals and open-ended exploration for problems
that are still taking shape. He wants to compare workflows on quality, delivery
time, and cost. His experience building products, verifying software, and running
production systems helps him work across product and stack decisions as teams
adopt software factories.

Josh follows Gergely Orosz's [The Pragmatic Engineer newsletter](https://newsletter.pragmaticengineer.com/)
and [podcast](https://newsletter.pragmaticengineer.com/podcast) and reads
[Simon Willison’s Weblog](https://simonwillison.net/). He also follows
[Machine Gods](https://machinegods.beehiiv.com/),
[Pivot](https://podcasting.voxmedia.com/show/pivot),
[Python Bytes](https://pythonbytes.fm/), and
[We Can Do Hard Things](https://wecandohardthingspodcast.com/).

Josh uses **SDET IV | Full-Stack Engineering, DevOps, Developer Experience &
Technical Leadership** as his professional headline and describes his career
as **25 years of professional experience**
across engineering, consulting, and operations. His formal title at Opentrons
Robotics is SDET IV. Staff engineering remains among his target roles.

Josh confirmed continuous CI/CD and infrastructure experience from 2013 to
the present.

Most of Josh's current day-to-day work at Opentrons Robotics is in private
repositories. His public portfolio highlights visible Opentrons Robotics pull
requests and omits the personal open-source showcase.

Josh joined Opentrons Robotics in June 2021 as Software Development Engineer in
Test III (SDET III) and confirmed his promotion to Software Development Engineer
in Test IV (SDET IV) in February 2024. The archived LinkedIn export dates the
Build & Release Manager functional leadership assignment to February 2024. The
titles in that export are historical profile wording.

Josh confirmed that he began managing one direct report at Opentrons Robotics in 2025.

Josh owns AWS deployment and npm publishing workflows and improved their
security by moving them to short-lived credentials through OIDC. The npm work
covered four packages.

Josh proposed and architected changes to the AWS build systems and helped his
team implement them. The changes saved $60,000 in 2026, with projected savings
of $100,000 annually. Josh also led improvements to AWS operations
reporting.

Quality engineering has been foundational throughout his time at Opentrons
Robotics. Josh establishes testing practices, architects and implements automated testing, and
guides SDETs and QA engineers across the robot software stack. He owns release
pipelines for two robot operating systems and the application suite, and owns
full-stack work on Protocol Library from architecture and implementation through
deployment, maintenance, and production operations. His scope also includes
OAuth/OIDC authentication and authorization and applied AI engineering.

Josh dates his broader AI and agentic experience to 2023. The dated Opentrons
AI examples above document specific work within that broader experience.
He started with GitHub Copilot, then adopted Cursor and later added OpenAI
Codex and Claude Code. He currently uses Cursor, OpenAI Codex, and Claude Code
at work and on personal projects. GitHub Copilot is prior experience.

Josh worked as a Group Leader at the Target Distribution Center in Topeka from
April 2006 to April 2009. The archived export documents hiring, coaching,
performance management, and improvements in team productivity and quality.
Josh confirmed distribution operations experience from 2000 to 2003. This
corresponds to the approximately three years previously recorded at Food Service
Warehouse, where he selected orders and loaded trucks. The exact months and
formal title are unverified. Together these roles represent about six years in
warehouse and distribution operations, including three in management.

Josh has served as Treasurer and Board Member of the Lawrence Trail Hawks since
2016, providing volunteer financial stewardship and governance for the local
nonprofit trail running organization.

Current search preferences supersede those above. Josh is open to full-time
onsite or hybrid roles in Lawrence, Topeka, and greater Kansas City, plus
full-time, fully remote US roles. Occasional business travel is welcome. Josh
enjoys working face to face with customers and teammates to understand their
needs, solve problems together, and build working relationships.
Travel-intensive and field deployment positions are outside his search.
Josh targets staff and principal engineering and hands-on technical leadership.
For software testing and developer experience, he is targeting Staff Software
Developer in Test (SDET) and Staff Developer Experience roles.
Josh is open to emerging job titles, especially hands-on product engineering,
developer experience, and staff-level product verification. He is interested
in helping teams build software factories where engineers guide agents with
acceptance criteria, tests, and production feedback, and review the evidence
before shipping changes.

## Product ownership and hands-on product building

Josh gives equal weight to software engineering and technical leadership
(including quality architecture, DevOps, platform engineering, and developer
experience), applied AI engineering, and technical product ownership and product
engineering. He is open to Technical Product Owner, Technical Product Manager,
AI Product Manager, Product Engineer, AI Product Builder, and hybrid roles.
He particularly values the autonomy to understand a customer or business
problem and design, build, validate, and deliver a solution. He is also open to
dedicated technical product management and ownership roles. These are career
interests. His formal employment titles are recorded above.

- Protocol Library: as its full-stack owner, Josh understands user and business
  needs, prioritizes improvements, chooses technical approaches, implements
  changes, and maintains the product in production.
- Opentrons AI: Josh translates scientific workflows and customer intent into
  requirements, acceptance criteria, and measurable outcomes. He assesses
  feasibility and architectural options, weighs usability, reliability,
  accuracy, engineering effort, and operating cost, and uses evaluation results
  and feedback to guide iteration.
- Internal engineering products: Josh identifies developer pain points, sets
  priorities, builds and supports tooling, helps colleagues adopt it, and
  assesses reliability and business impact. Existing examples include agentic
  release tooling, shorter release cycles, and documented AWS savings.
- Consulting and about six years in warehouse and distribution operations,
  including three years of operational leadership at Target, inform how Josh
  interprets business constraints and delivers practical improvements.
- At work, in personal experiments, and through ongoing DataCamp AI engineering
  coursework, Josh is developing ways to use AI across discovery, requirements,
  prototyping, implementation, and validation so useful solutions reach
  production sooner.

## December 1, 2026 business technology focus

Josh wants to bring the same hands-on engineering, applied AI, technical
leadership, and product ownership to business systems and internal software.
He is interested in working directly with owners, leaders, and operations teams
to understand frontline work, decide where software or AI can help, and own
solutions from discovery through production support and improvement. Potential
work includes custom applications and dashboards, systems and data integration,
and automation for documents, reporting, and repetitive data processing. He
wants to measure the results in terms of time, cost, and operational outcomes
and build systems that stay secure, reliable, and maintainable. He sees
AI-assisted development as a way for small teams to take on more of this work
while applying sound engineering judgment.

Josh is open to becoming a company's first dedicated software engineer,
joining a small technical team, or independently owning a portfolio of internal
systems. He is interested in newly created roles, including at organizations
that have relied on spreadsheets, manual workflows, disconnected systems, or
costly SaaS. Potential employers include small and midsize, family-owned, and
regional businesses in manufacturing, distribution, construction, engineering,
healthcare, professional and financial services, insurance, agriculture, retail,
and other service industries, as well as nonprofits and mission-driven
organizations. These are employment interests.

Relevant experience includes leading frontline teams, managing payroll against
plan, and rolling out inventory process changes at Target. In 2009, Josh
consulted with departments at Standard Beverage and built internal applications,
operational dashboards, and reporting tools. His Xpanxion and TEKsystems work
involved delivering testing and automation within client systems. His current
Opentrons Robotics work includes owning Protocol Library and web identity
systems, improving AWS reporting, and helping engineers adopt internal release
tools through his Build & Release Manager assignment, which began in 2024.
The AWS savings figures and Opentrons AI v1 work remain documented above.
