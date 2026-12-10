export const WORK_TAGS = ['Product', 'Research', 'Analysis', 'AI'] as const;
export type WorkTag = (typeof WORK_TAGS)[number];

export const FLAGSHIP_TITLES = [
  'Market sizing with data provenance',
  'Value chain analysis',
  'Market knowledge graph',
  'Sherpa retrieval pipeline',
  'Health Data Copilot',
] as const;

export const FLAGSHIP_IDS = [
  'e40c2d0c-5918-4f01-8c25-54457d1c3d35',
  '01e24e49-8441-433d-8acd-f66bae37f315',
  '9f618897-9168-43ad-bafd-585d1bb68f31',
  'bc5bde93-ad8a-41c4-be3a-382055d74ecf',
  '94668852-c4da-4d92-85ea-9e275e1ef3e4',
] as const;

const WORK_TAGS_BY_ID: Record<string, WorkTag[]> = {
  '8f3e2279-3f0c-4737-9209-ddf4d2547854': ['Product', 'AI'],
  'd20b1578-b515-4e29-88e7-0ec866504399': ['Product'],
  '4d1d38e4-5fe8-4b8f-9b05-46049011ea76': ['Product', 'AI'],
  '6665081a-dd35-4fe7-ac0a-ec2886cce3b5': ['Product'],
  '35acac9a-c75b-4f11-a023-78d238accf08': ['Product'],
  '9f618897-9168-43ad-bafd-585d1bb68f31': ['Product', 'Analysis', 'AI'],
  'bc5bde93-ad8a-41c4-be3a-382055d74ecf': ['Product', 'Analysis', 'AI'],
  'b33013ab-ce46-4757-8653-049c3a892412': ['Product'],
  '1c04c3aa-d61b-4bc9-9984-74eac1cd0e99': ['Product'],
  'e1f70ba7-585b-4895-b5c4-5ca35136fb77': ['Product'],
  'd7aaaaa5-6892-4586-9d18-2731a9009b3d': ['Product'],
  'd31b5b0b-7055-45d6-ba2a-e857cc7fe859': ['Product'],
  '34f858ee-96a4-4e9e-a30d-f20fb79bff8f': ['Product', 'Research'],
  '94668852-c4da-4d92-85ea-9e275e1ef3e4': ['Product', 'Analysis', 'AI'],
  '01e24e49-8441-433d-8acd-f66bae37f315': ['Analysis', 'Research', 'AI'],
  'e40c2d0c-5918-4f01-8c25-54457d1c3d35': ['Analysis', 'Product', 'AI'],
  '719045d8-21f8-461f-83c9-f2ac91a271b9': ['Product', 'Analysis'],
  'a3dd4a3e-d144-4ee2-bdf1-ead1dbc2e91f': ['Product', 'Analysis'],
  'be82af94-bbe2-42e7-8d00-3fca701dad03': ['Product', 'Analysis'],
  '9091cbf7-5089-47dd-b5e9-831aa5da4c5c': ['Product', 'Analysis'],
  '31339193-fc68-4fa7-a4d8-db496ccf97a8': ['Product', 'Research'],
  '2ac37748-ee57-45ea-87c4-9daf580e0c58': ['Research', 'AI'],
  'b495ab11-29f3-43be-a253-ac9ade03f66d': ['Research'],
  'aa5f8b0c-a5bb-4a7e-a634-c915f75c521d': ['Research', 'Analysis'],
  'a5603511-a9c0-48c5-a14f-8f17e0823890': ['Research', 'Analysis'],
  'f6adecd5-1c59-4a03-9927-09867573c57b': ['Research', 'Analysis'],
  '4ee5efb8-697f-45f3-a083-4d80e612bcec': ['Research', 'Analysis'],
  '96a41220-6c46-43ca-8450-7b65401f0ae6': ['Analysis'],
};

const WORK_TAGS_BY_TITLE: Record<string, WorkTag[]> = {
  'Assessment Content Automation Workflow': ['Product', 'AI'],
  'Group Guidance/Roadmaps': ['Product'],
  'GenAI English Speaking Feature': ['Product', 'AI'],
  'Gamification: Financial Literacy Course': ['Product'],
  'In Stealth Edtech Platform (A/O Levels - B2C)': ['Product'],
  'Market knowledge graph': ['Product', 'Analysis', 'AI'],
  'Sherpa retrieval pipeline': ['Product', 'Analysis', 'AI'],
  'HSEP Florida State University': ['Product'],
  'Gamification System': ['Product'],
  'Course Rating System': ['Product'],
  'Course Validity Date Implementation': ['Product'],
  'Quizards – Bangla Edutainment Platform': ['Product'],
  'Unibiome (France)': ['Product', 'Research'],
  'Health Data Copilot': ['Product', 'Analysis', 'AI'],
  'Value chain analysis': ['Analysis', 'Research', 'AI'],
  'Market sizing with data provenance': ['Analysis', 'Product', 'AI'],
  'Page Loading Time Optimization': ['Product', 'Analysis'],
  'Leads Collection Management': ['Product', 'Analysis'],
  'Certificate Sharing Journey Optimization': ['Product', 'Analysis'],
  'CareerKi – Workforce EdTech': ['Product', 'Analysis'],
  'Teaching at the Right Level (TaRL)': ['Product', 'Research'],
  'IDRC: EdTech Policy Platform for SEA': ['Research', 'AI'],
  'Co-authored book on SMEs digital adoption': ['Research'],
  'World Bank IFC Survey on 10MS Impact': ['Research', 'Analysis'],
  'EdTech Market Thesis & $2Mn from Sequoia': ['Research', 'Analysis'],
  'DAEF: Digital Economy & Sectoral Analysis': ['Research', 'Analysis'],
  '10MS Brand Recall Survey': ['Research', 'Analysis'],
  'Free to Paid Conversion Audit': ['Analysis'],
};

const ALLOWED = new Set<string>(WORK_TAGS);

export function getWorkTagsForTitle(title: string): WorkTag[] {
  return WORK_TAGS_BY_TITLE[title.trim()] ?? [];
}

export function getWorkTagsForProject(project: { id?: string; title: string }): WorkTag[] {
  if (project.id && WORK_TAGS_BY_ID[project.id]) {
    return WORK_TAGS_BY_ID[project.id];
  }
  return getWorkTagsForTitle(project.title);
}

export function workTagAssignments(): [string, WorkTag[]][] {
  return Object.entries(WORK_TAGS_BY_TITLE) as [string, WorkTag[]][];
}

export function validateWorkTags(tags: string[]): string | null {
  if (tags.length < 1 || tags.length > 3) {
    return `expected 1–3 tags, got ${tags.length}`;
  }
  const unknown = tags.filter((tag) => !ALLOWED.has(tag));
  if (unknown.length > 0) {
    return `unknown tag(s): ${unknown.join(', ')}`;
  }
  if (new Set(tags).size !== tags.length) {
    return 'duplicate tags';
  }
  return null;
}
