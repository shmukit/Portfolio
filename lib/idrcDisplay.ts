import { Project } from '../types/project';
import { generateSlug } from './projectSlug';

export const IDRC_PROJECT_ID = '2ac37748-ee57-45ea-87c4-9daf580e0c58';

const contributions = [
  {
    type: 'Research',
    contribution: 'Studying internal and external factors that shape secondary STM teachers’ digital-tool and AI adoption in Bangladesh.',
    value_chain_position: 'upstream' as const,
  },
  {
    type: 'TPD Frameworks',
    contribution: 'Designed teacher-professional-development assessment criteria for CPD, classroom preparation, and related teacher-facing EdTech.',
    value_chain_position: 'upstream' as const,
  },
  {
    type: 'Tech Platform',
    contribution: 'Prototyped a multi-stakeholder platform so teachers, policymakers, and vendors can evaluate TPD-oriented EdTech.',
    value_chain_position: 'downstream' as const,
  },
];

const keyResults = [
  {
    label: 'Research focus',
    value: 'Secondary STM teachers',
    category: 'TPD',
    description: 'Internal and external factors influencing digital tools and AI adoption in Bangladesh, within the SA/SEA EmpowerED cohort.',
  },
  {
    label: 'Geography',
    value: 'SA / SEA',
    category: 'Scale',
    description: 'Bangladesh lead; cohort also includes Sri Lanka, Vietnam, Cambodia, and the Philippines.',
  },
  {
    label: 'Current status',
    value: 'Research ongoing',
    category: 'Development',
    description: 'Field evidence and TPD/AI-adoption analysis still in progress.',
  },
];

export const IDRC_DISPLAY: Partial<Project> = {
  category: 'TPD & Teacher AI Adoption',
  projectType: 'TPD Research',
  description:
    'IDRC-funded Co-PI research on what drives secondary STM teachers to adopt digital tools and AI in Bangladesh and South/Southeast Asia, with TPD-centered frameworks and a platform for assessing teacher-facing EdTech.',
  situation:
    'Teacher-training systems and ministries in South and Southeast Asia lacked evidence on internal and external factors shaping secondary science, technology, and mathematics (STM) teachers’ use of digital tools and AI, and had no shared way to assess TPD-oriented EdTech.',
  task:
    '- Led Bangladesh research on teacher professional development (TPD) and AI adoption among secondary STM teachers.\n- Designed assessment frameworks with teachers as a primary stakeholder group, including continuous professional development and classroom-preparation tools.\n- Prototyped a platform for teachers, policymakers, and vendors to evaluate teacher-facing EdTech against those frameworks.',
  result:
    'TPD and teacher-AI-adoption research ongoing across the EmpowerED cohort; assessment platform prototyped for evaluating teacher-facing EdTech.',
  tags: [
    'TPD',
    'teacher professional development',
    'AI adoption',
    'STM teachers',
    'EdTech',
    'IDRC',
  ],
  contributions: contributions as Project['contributions'],
  keyResults,
};

export function applyIdrcDisplay(project: Project): Project {
  const isIdrc =
    project.id === IDRC_PROJECT_ID ||
    generateSlug(project.title ?? '') === 'idrc-edtech-policy-platform-for-sea';
  if (!isIdrc) {
    return project;
  }
  return {
    ...project,
    ...IDRC_DISPLAY,
  };
}
