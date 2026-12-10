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
    expect(assignments.length).toBe(27);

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
      { id: 'd', title: 'Analyst Dashboard & Data Terminal' },
      { id: 's', title: 'Agentic Search, Data Automation & HITL Pipelines' },
      { id: 'm', title: 'Moncho.ai Public Platform & CMS (admin)' },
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
});
