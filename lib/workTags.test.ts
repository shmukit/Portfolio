import { describe, expect, it } from 'vitest';
import { readFileSync } from 'fs';
import { resolve } from 'path';
import { decorateProjects, pinFlagshipProjects } from './displayProjects';
import {
  FLAGSHIP_TITLES,
  getWorkTagsForProject,
  getWorkTagsForTitle,
  validateWorkTags,
  workTagAssignments,
} from './workTags';
import { Project } from '../types/project';

describe('work tags', () => {
  it('assigns 1–3 allowed tags to every mapped project', () => {
    const assignments = workTagAssignments();
    expect(assignments.length).toBe(28);

    for (const [title, tags] of assignments) {
      const error = validateWorkTags(tags);
      expect(error, `${title}: ${error}`).toBeNull();
    }
  });

  it('returns no tags for an unknown title', () => {
    expect(getWorkTagsForTitle('Not a real project')).toEqual([]);
  });

  it('covers every title in projects.json', () => {
    const raw = readFileSync(resolve(process.cwd(), 'data/projects.json'), 'utf8');
    const projects = JSON.parse(raw) as { id: string; title: string }[];
    const mapped = new Set(workTagAssignments().map(([title]) => title));

    expect(projects.map((project) => project.title).sort()).toEqual([...mapped].sort());
    for (const project of projects) {
      expect(getWorkTagsForProject(project).length).toBeGreaterThan(0);
      expect(getWorkTagsForTitle(project.title)).toEqual(getWorkTagsForProject(project));
    }
  });

  it('pins flagships first without dropping the rest', () => {
    const projects = [
      { id: 'a', title: 'Assessment Content Automation Workflow' },
      { id: 'h', title: 'Health Data Copilot' },
      { id: 'd', title: 'Value chain analysis' },
      { id: 's', title: 'Market sizing with data provenance' },
      { id: 'm', title: 'Market knowledge graph' },
      { id: 'p', title: 'Sherpa retrieval pipeline' },
      { id: 'g', title: 'Group Guidance/Roadmaps' },
    ] as Project[];

    const pinned = pinFlagshipProjects(projects);
    expect(pinned.map((p) => p.title)).toEqual([
      ...FLAGSHIP_TITLES,
      'Assessment Content Automation Workflow',
      'Group Guidance/Roadmaps',
    ]);
  });

  it('fixes role typos and attaches work tags', () => {
    const decorated = decorateProjects([
      {
        id: 'stealth',
        title: 'In Stealth Edtech Platform (A/O Levels - B2C)',
        year: 2025,
        role: 'Consulant',
        company: 'mPower',
      },
      {
        id: 'idrc',
        title: 'IDRC: EdTech Policy Platform for SEA',
        year: 2025,
        role: 'Consultant X Co-PI',
        company: 'mPower x IDRC',
      },
    ]);

    expect(decorated[0].role).toBe('Consultant');
    expect(decorated[0].workTags).toEqual(['Product']);
    expect(decorated[1].role).toBe('Consultant & Co-PI');
    expect(decorated[1].workTags).toEqual(['Research', 'AI']);
  });

  it('applies TPD / teacher AI framing to the IDRC project', () => {
    const decorated = decorateProjects([
      {
        id: '2ac37748-ee57-45ea-87c4-9daf580e0c58',
        title: 'IDRC: EdTech Policy Platform for SEA',
        year: 2025,
        role: 'Consultant & Co-PI',
        company: 'mPower x IDRC',
        description: 'stale policy copy',
      },
    ]);

    expect(decorated[0].category).toBe('TPD & Teacher AI Adoption');
    expect(decorated[0].description).toMatch(/TPD/i);
    expect(decorated[0].description).toMatch(/AI/i);
    expect(decorated[0].tags).toEqual(expect.arrayContaining(['TPD', 'AI adoption', 'STM teachers']));
  });

  it('resolves tags by id when the title differs', () => {
    expect(
      getWorkTagsForProject({
        id: '6665081a-dd35-4fe7-ac0a-ec2886cce3b5',
        title: 'Gamification Financial Literacy',
      })
    ).toEqual(['Product']);
  });

  it('adds AI to the requested flagship projects', () => {
    expect(getWorkTagsForTitle('Health Data Copilot')).toEqual(['Product', 'Analysis', 'AI']);
    expect(getWorkTagsForTitle('GenAI English Speaking Feature')).toEqual(['Product', 'AI']);
    expect(getWorkTagsForTitle('Unibiome (France)')).toEqual(['Product', 'Research']);
    expect(getWorkTagsForTitle('10MS Brand Recall Survey')).toEqual(['Research', 'Analysis']);
  });

  it('replaces the three Moncho engineering cards with method-led work', () => {
    const decorated = decorateProjects([
      {
        id: 'e40c2d0c-5918-4f01-8c25-54457d1c3d35',
        title: 'Agentic Search, Data Automation & HITL Pipelines',
        year: 2026,
        role: 'AI/Backend Engineer',
        company: 'Moncho',
        description: 'stale agentic rag copy',
      },
      {
        id: '01e24e49-8441-433d-8acd-f66bae37f315',
        title: 'Analyst Dashboard & Data Terminal',
        year: 2026,
        role: 'Full Stack Engineer',
        company: 'Moncho',
      },
      {
        id: '9f618897-9168-43ad-bafd-585d1bb68f31',
        title: 'Moncho.ai Public Platform & CMS (admin)',
        year: 2025,
        role: 'Lead Full Stack Engineer',
        company: 'Moncho',
      },
    ]);

    expect(decorated.map((project) => project.title)).toEqual([
      'Market sizing with data provenance',
      'Value chain analysis',
      'Market knowledge graph',
      'Sherpa retrieval pipeline',
    ]);
    expect(decorated[0].role).toBe('Founder');
    expect(decorated[0].description).toMatch(/data provenance/);
    expect(decorated[0].description).toMatch(/86k\+ size cards/);
    expect(decorated[1].description).toMatch(/economic activity|GPC\/GS1/i);
    expect(decorated[2].description).toMatch(/shared market model|skills/i);
    expect(decorated[2].imageUrl).toBe('/images/projects/moncho-ontology.jpg');
    expect(decorated[3].id).toBe('bc5bde93-ad8a-41c4-be3a-382055d74ecf');
    expect(decorated[0].workTags).toEqual(['Analysis', 'Product', 'AI']);
    expect(decorated[1].workTags).toEqual(['Analysis', 'Research', 'AI']);
    expect(decorated[3].workTags).toEqual(['Product', 'Analysis', 'AI']);
  });
});
