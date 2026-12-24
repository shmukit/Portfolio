import { Project } from '../types/project';

export const MONCHO_SIZING_ID = 'e40c2d0c-5918-4f01-8c25-54457d1c3d35';
export const MONCHO_CHAIN_ID = '01e24e49-8441-433d-8acd-f66bae37f315';
export const MONCHO_GRAPH_ID = '9f618897-9168-43ad-bafd-585d1bb68f31';
export const MONCHO_SHERPA_ID = 'bc5bde93-ad8a-41c4-be3a-382055d74ecf';

const sharedLinks = {
  company: 'Moncho',
  companyUrl: 'https://www.moncho.ai',
  companyLabel: 'Moncho.ai',
  isUnlocked: true,
  published: true,
  phase: 'Scale',
} as const;

type Overlay = Partial<Project> & {
  id: string;
  title: string;
  year: number;
  role: string;
  company: string;
};

const sizing: Overlay = {
  id: MONCHO_SIZING_ID,
  title: 'Market sizing with data provenance',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 1,
  category: 'Market Intelligence',
  projectType: 'Market Sizing',
  description:
    'A market size is only useful if you know what was counted. Farm sales and household spend are different money flows. Each published size names the method, the source, and which money flow it measures. As of December 2026: 7 countries, 98+ sectors, 18k+ products, 86k+ size cards.',
  situation:
    'Ask how big potato is in Bangladesh and people mean different things: the farm, the factory, the shop, or imports at the border. Mixing those into one headline makes the number unusable.',
  task:
    '- Name what is being counted before any math.\n- Pick a method the evidence can support. Keep farm sales, household spend, and import value separate.\n- If a sourced price is missing, there is no size yet. A person publishes. Only a reviewed size goes live.',
  result:
    '- 7 beta countries: Bangladesh, Australia, Malaysia, Singapore, UAE, Qatar, Saudi Arabia.\n- 98+ sectors and 18k+ products.\n- 86k+ size cards, each with method, source, and what is counted (December 2026). A card is one published reading of a size.',
  tags: [
    'market sizing',
    'data provenance',
    'sizing methods',
    'official statistics',
    'trade data',
    'human-in-the-loop',
  ],
  contributions: [
    {
      type: 'Method',
      contribution:
        'One method per size. Farm sales, household spend, and import value stay separate.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Pipeline',
      contribution:
        'Software prepares the research. A person publishes. A draft stays unpublished until that review.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Coverage',
      contribution:
        'Reused cleaned facts across 7 countries instead of starting from a new chat each time.',
      value_chain_position: 'downstream',
    },
  ],
  keyResults: [
    {
      label: 'Countries (beta)',
      value: '7',
      category: 'Coverage',
      description: 'Bangladesh, Australia, Malaysia, Singapore, UAE, Qatar, Saudi Arabia.',
    },
    {
      label: 'Sectors',
      value: '98+',
      category: 'Coverage',
      description: 'Live on moncho.ai/sectors, December 2026.',
    },
    {
      label: 'Products',
      value: '18k+',
      category: 'Coverage',
      description: 'On the public graph, December 2026.',
    },
    {
      label: 'Size cards',
      value: '86k+',
      category: 'Coverage',
      description: 'Each card has a method, a source, and what is counted. The count is not 86k independent market studies. Public open data from published sources.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/sectors',
  projectLabel: 'Sector library',
  reportUrl: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-2-market-sizing-engine-v2',
  reportLabel: 'Sizing pipeline blog',
  demoUrl: 'https://www.moncho.ai',
  demoLabel: 'Moncho.ai',
};

const chain: Overlay = {
  id: MONCHO_CHAIN_ID,
  title: 'Value chain analysis',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 2,
  category: 'Market Intelligence',
  projectType: 'Value Chain Analysis',
  description:
    'A value chain follows a product through its nodes. A node is an economic transformative activity. Each node records what goes in, what comes out, who does the work, and, when we have it, that node’s contribution to the market size of the sector. Products can carry trade codes, retail codes, or both.',
  situation:
    'Listing the well-known companies in a sector does not tell you what each of them actually does. A grower, a processor, and a retailer occupy different nodes. The map has to say that, and leave gaps empty when the evidence stops.',
  task:
    '- Split the chain into nodes: grow, process, sell.\n- On each node: inputs, outputs, skills, firms, and that node’s contribution to the sector’s market size if a published size exists.\n- Products can carry more than one code (trade codes, retail codes). Bangladesh: 5,800+ exporters with HS trade codes.\n- Leave gaps visible. Do not invent a missing processor to complete the picture.',
  result:
    '- 204+ published chain maps, node by node.\n- 9k+ organizations.\n- 8k+ listed product prices (December 2026). Products can carry a trade code, a retail code, or another classification.',
  tags: [
    'value chain',
    'economic activities',
    'capabilities',
    'HS',
    'GPC/GS1',
    'human-in-the-loop',
  ],
  contributions: [
    {
      type: 'Method',
      contribution:
        'Break the chain into nodes such as grow, process, and sell.',
      value_chain_position: 'upstream',
    },
    {
      type: 'What each node records',
      contribution:
        'On each node: inputs, outputs, skills, firms, and that node’s contribution to the sector’s market size when we have it.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Classifications',
      contribution:
        'HS, GPC/GS1, and other product codes can sit on the same product.',
      value_chain_position: 'downstream',
    },
  ],
  keyResults: [
    {
      label: 'Value chains',
      value: '204+',
      category: 'Coverage',
      description: 'Published chain maps on moncho.ai, December 2026.',
    },
    {
      label: 'Organizations',
      value: '9k+',
      category: 'Coverage',
      description: 'On the public graph, December 2026.',
    },
    {
      label: 'Bangladesh exporters with trade codes',
      value: '5,800+',
      category: 'Bangladesh',
      description: 'Bangladesh exporters with HS product codes (May 2026).',
    },
    {
      label: 'Listed product prices',
      value: '8k+',
      category: 'Coverage',
      description: 'Listed fees from operator pages. Empty stays empty.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/sectors',
  projectLabel: 'Sector library',
  reportUrl: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-1',
  reportLabel: 'Organization mapping blog',
  demoUrl: 'https://www.moncho.ai',
  demoLabel: 'Moncho.ai',
};

const graph: Overlay = {
  id: MONCHO_GRAPH_ID,
  title: 'Market knowledge graph',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 3,
  category: 'Market Intelligence',
  projectType: 'Knowledge Graph',
  description:
    'One shared map of countries, sectors, firms, products, prices, trade, chains, and skills. Market sizing, chain maps, and Sherpa all read it.',
  situation:
    'A chat answer is gone the next day. A PDF keeps the document, and the next person still cannot query it as a shared market map. We map product codes and named skills. Know-how is not on this map yet.',
  imageUrl: '/images/projects/moncho-ontology.jpg',
  task:
    '- Define the kinds of things and how they link: countries, sectors, firms, products, prices, trade, chains, skills.\n- Join products to public codes (trade codes, retail codes, and others).\n- Put named skills on chain nodes. Know-how, as Hausmann uses it, is not modeled yet.\n- Nothing goes live until a person publishes it.',
  result:
    '- 451k+ sourced facts across 7 countries.\n- 758+ named markets inside sectors.\n- Empty prices stay empty (December 2026). Named skills sit on the map. Know-how does not, yet.',
  tags: [
    'knowledge graph',
    'market model',
    'capabilities',
    'product classifications',
    'ontology',
    'human-in-the-loop',
  ],
  contributions: [
    {
      type: 'Ontology',
      contribution:
        'One shared map: countries, sectors, firms, products, prices, trade, chains, and skills.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Skills and codes',
      contribution:
        'Named skills sit on chain nodes. Products join trade codes, retail codes, and others. Know-how is named and is not modeled yet.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Product surfaces',
      contribution:
        'Public maps, the analyst workbench, and Sherpa share the same graph.',
      value_chain_position: 'downstream',
    },
  ],
  keyResults: [
    {
      label: 'Market facts',
      value: '451k+',
      category: 'Coverage',
      description: 'Sourced observations on the public graph, December 2026.',
    },
    {
      label: 'Named markets',
      value: '758+',
      category: 'Coverage',
      description: 'Named markets inside sectors, December 2026.',
    },
    {
      label: 'Model',
      value: 'One graph',
      category: 'Architecture',
      description: 'Countries, sectors, firms, products, prices, trade, value chains, and skills. Know-how is not stored as its own record yet.',
    },
    {
      label: 'Publish gate',
      value: 'Human review',
      category: 'Governance',
      description: 'Software prepares. A person publishes. Drafts are not live data.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/about',
  projectLabel: 'How the model works',
  reportUrl: 'https://www.moncho.ai/blog/why-moncho-ai-raison-d-etre',
  reportLabel: 'Why Moncho',
  demoUrl: 'https://www.moncho.ai',
  demoLabel: 'Moncho.ai',
};

const sherpa: Overlay = {
  id: MONCHO_SHERPA_ID,
  title: 'Sherpa retrieval pipeline',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 4,
  category: 'Market Intelligence',
  projectType: 'AI Research Assistant',
  description:
    'Ask a market question. Sherpa answers from reviewed facts, with sources. It will not invent a dollar.',
  situation:
    'Ordinary chat looks the market up on the open web every time. The number often changes. Fees appear with no source.',
  task:
    '- Understand the question, pull reviewed evidence, then write.\n- Prefer a published size when one matches.\n- Show sources. Say when the evidence is not enough.',
  result:
    '- Live at moncho.ai/sherpa.\n- Uses the same graph as sizing and value chains.\n- Drafts stay labeled. If the evidence is not enough, the answer says so.',
  tags: [
    'sherpa',
    'retrieval',
    'provenance',
    'evals',
    'agentic workflow',
    'human-in-the-loop',
  ],
  contributions: [
    {
      type: 'Retrieval',
      contribution:
        'Retrieve reviewed facts before writing an answer.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Guardrails',
      contribution:
        'Prefer published sizes. Refuse a number the facts cannot support.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Ops',
      contribution:
        'Keep sources, quality checks, and cost visible when models change.',
      value_chain_position: 'downstream',
    },
  ],
  keyResults: [
    {
      label: 'Answer path',
      value: 'Retrieve, then write',
      category: 'Method',
      description: 'Reads reviewed facts. Does not guess from the open web.',
    },
    {
      label: 'Published sizes',
      value: 'Preferred',
      category: 'Provenance',
      description: 'Uses a matching published size and shows the source.',
    },
    {
      label: 'Unsupported dollars',
      value: 'Refused',
      category: 'Guardrail',
      description: 'No invented fee. If the evidence is not enough, the answer says so.',
    },
    {
      label: 'Interface',
      value: 'Ask Sherpa',
      category: 'Product',
      description: 'moncho.ai/sherpa, on the same graph as sizing and value chains.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/sherpa',
  projectLabel: 'Ask Sherpa',
  reportUrl: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-3-sherpa-pipeline',
  reportLabel: 'Sherpa pipeline blog',
  demoUrl: 'https://www.moncho.ai/sherpa',
  demoLabel: 'Ask Sherpa',
  createdAt: '2026-12-11T00:00:00.000Z',
  updatedAt: '2026-12-11T00:00:00.000Z',
  collaborators: [],
};

export const MONCHO_OVERLAYS: Overlay[] = [sizing, chain, graph, sherpa];

const overlayById = new Map(MONCHO_OVERLAYS.map((overlay) => [overlay.id, overlay]));

export function applyMonchoDisplay(projects: Project[]): Project[] {
  const seen = new Set<string>();
  const next = projects.map((project) => {
    seen.add(project.id);
    const overlay = overlayById.get(project.id);
    if (!overlay) return project;
    return {
      ...project,
      ...overlay,
      keyResults: overlay.keyResults,
    };
  });

  const hasMonchoCore = [MONCHO_SIZING_ID, MONCHO_CHAIN_ID, MONCHO_GRAPH_ID].some((id) =>
    seen.has(id)
  );
  if (hasMonchoCore && !seen.has(MONCHO_SHERPA_ID)) {
    const sherpaOverlay = overlayById.get(MONCHO_SHERPA_ID);
    if (sherpaOverlay) next.push(sherpaOverlay as Project);
  }

  return next;
}
