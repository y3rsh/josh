import { resumeFacts } from '../content/resume-facts';
import { aiSection, hero } from '../content/site-copy';
import { site } from '../site';

function periodLabel(start: string, end: string | null): string {
  return end ? `${start} to ${end}` : `${start} to present`;
}

function lines(...parts: Array<string | undefined>): string {
  return parts.filter(Boolean).join('\n');
}

function section(title: string, body: string): string {
  return `\n## ${title}\n\n${body.trim()}\n`;
}

function bulletList(items: readonly string[]): string {
  return items.map((item) => `- ${item}`).join('\n');
}

function keyValueList(entries: Record<string, string>): string {
  return Object.entries(entries)
    .map(([key, value]) => `${key}: ${value}`)
    .join('\n');
}

export function buildResumeMarkdown(): string {
  const { person } = resumeFacts;

  const contact = keyValueList({
    name: person.name,
    location: person.location,
    email: person.email,
    linkedin: person.linkedin,
    github: person.github,
    website: person.website,
  });

  const experience = resumeFacts.experience
    .map((role) => {
      const period = periodLabel(role.start, role.end);
      const meta = `location: ${role.location}`;
      if ('previousTitle' in role) {
        return [
          `### ${role.company} | ${period}`,
          meta,
          '',
          bulletList([
            `Current formal title: ${role.title} (promoted in ${role.promotedIn})`,
            `Previous formal title: ${role.previousTitle}`,
            `Functional leadership assignment: ${role.assignment} since ${role.assignmentSince}`,
          ]),
          '',
          bulletList([
            `Manage one direct report (since ${role.directReportSince}).`,
            ...role.highlights,
          ]),
        ].join('\n');
      }
      const header = `### ${role.company} | ${role.title} | ${period}`;
      return lines(header, meta, '', bulletList(role.highlights));
    })
    .join('\n\n');

  const skills = Object.entries(resumeFacts.skills)
    .map(([group, items]) => `### ${group}\n${items.join(', ')}`)
    .join('\n\n');

  const operations = resumeFacts.operations
    .map(
      ({ organization, role, period, description }) =>
        `### ${organization} | ${role} | ${period}\n\n${description}`,
    )
    .join('\n\n');
  const community = resumeFacts.community;
  const { easyTrivia, kindnessLog } = resumeFacts.personalProjects;
  const projects = Object.values(resumeFacts.personalProjects);
  const aiIntro = `${aiSection.intro} [${easyTrivia.name}](${easyTrivia.url}) and [${kindnessLog.name}](${kindnessLog.url}).`;
  const { context, label, url } = aiSection.verificationReference;

  return lines(
    `# ${person.name}`,
    '',
    `> ${hero.headline}`,
    '',
    section('Contact', contact),
    section('Headline', resumeFacts.headline),
    section('Summary', bulletList(resumeFacts.summary)),
    section('Career interests', resumeFacts.roleInterests),
    section('Availability', `${resumeFacts.availability}\n\n${resumeFacts.workStyle}`),
    section('Skills', skills),
    section('Experience', experience),
    section(
      'Personal projects',
      bulletList(
        projects.map((project) => `[${project.name}](${project.url}): ${project.description}`),
      ),
    ),
    section(
      'Warehouse and distribution operations',
      `${resumeFacts.operationsSummary}\n\n${operations}`,
    ),
    section(
      'Community leadership',
      `### ${community.organization} | ${community.role} | ${community.period}\n\n${community.description}`,
    ),
    section(
      'Education',
      resumeFacts.education
        .map((e) => `- ${e.school}: ${e.degree} (${e.start} to ${e.end})`)
        .join('\n'),
    ),
    section('Certifications', bulletList(resumeFacts.certifications)),
    section('Applied AI experience', `${aiIntro}\n\n${bulletList(resumeFacts.aiPractice)}`),
    section(
      'Current learning and engineering interests',
      [
        `${context} [${label}](${url})`,
        aiSection.verification,
        aiSection.learning,
        ...aiSection.references.map((reference) => `[${reference.label}](${reference.url})`),
        'I follow The Pragmatic Engineer newsletter and podcast and read Simon Willison’s Weblog for professional development. I also listen to Python Bytes and We Can Do Hard Things.',
      ].join('\n\n'),
    ),
    section(
      'Canonical URLs',
      keyValueList({
        home: site.url,
        [`${site.employer} pull requests`]: `${site.url}/#opentrons-prs`,
        'resume pdf': `${site.url}${site.resumePdf}`,
        'resume markdown': `${site.url}/resume.md`,
        'resume plain text': `${site.url}/resume.txt`,
        llms: `${site.url}/llms.txt`,
      }),
    ),
    '',
    `Last updated: ${new Date().toISOString().slice(0, 10)} (generated at build from ${site.url})`,
  ).trim();
}

export function buildResumeText(): string {
  return buildResumeMarkdown()
    .replace(/^### /gm, '')
    .replace(/^## /gm, '')
    .replace(/^# /gm, '')
    .replace(/^> /gm, '')
    .replace(/\*\*/g, '');
}

export function buildLlmsTxt(): string {
  const base = site.url;

  return lines(
    `# ${site.name}`,
    '',
    `> ${resumeFacts.summary.join(' ')}`,
    '',
    resumeFacts.roleInterests,
    '',
    resumeFacts.availability,
    '',
    resumeFacts.workStyle,
    '',
    'Machine-readable profile for recruiters, hiring managers, and AI agents. Prefer `/resume.txt` or `/resume.md` over scraping HTML.',
    '',
    '## Primary',
    '',
    `- [Home](${base}/): Human-readable portfolio and positioning.`,
    `- [Resume (plain text)](${base}/resume.txt): Full structured resume, optimized for LLM context.`,
    `- [Resume (markdown)](${base}/resume.md): Same content as resume.txt in markdown.`,
    `- [Resume (PDF)](${base}${site.resumePdf}): Optimized single-column resume for download (generated, ATS/LLM-friendly).`,
    '',
    '## Optional',
    '',
    ...Object.values(resumeFacts.personalProjects).map(
      (project) => `- [${project.name}](${project.url}): ${project.description}`,
    ),
    `- [Public ${site.employer} pull requests](${base}/#opentrons-prs): Contributions to public repositories.`,
    `- [GitHub](${site.github}): GitHub profile.`,
    `- [LinkedIn](${site.linkedin}): Professional profile.`,
  ).trim();
}
