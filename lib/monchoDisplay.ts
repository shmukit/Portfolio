import { Project } from '../types/project';

export const MONCHO_SIZING_ID = 'e40c2d0c-5918-4f01-8c25-54457d1c3d35';
export const MONCHO_CHAIN_ID = '01e24e49-8441-433d-8acd-f66bae37f315';
export const MONCHO_GRAPH_ID = '9f618897-9168-43ad-bafd-585d1bb68f31';
export const MONCHO_SHERPA_ID = 'bc5bde93-ad8a-41c4-be3a-382055d74ecf';

const sharedLinks = {
  company: 'Moncho',
  companyUrl: 'https://www.moncho.ai',
  company_url: 'https://www.moncho.ai',
  companyLabel: 'Moncho.ai',
  company_label: 'Moncho.ai',
  isUnlocked: true,
  is_unlocked: true,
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
  order_index: 1,
  category: 'Market Intelligence',
  projectType: 'Market Sizing',
  project_type: 'Market Sizing',
  description:
    'Market sizing with data provenance. Farm sales are not household spend. The method follows the evidence: reported sales, volume times a sourced price, value added, spend, or import value. As of December 2026: 7 countries, 98+ sectors, 18k+ products, 86k+ size cards.',
  situation:
    '“How big is the market?” is not one number. Potato in Bangladesh can mean the farm, the factory, the shop, or the border. Mixing those, or mixing methods, is how a size becomes unusable.',
  task:
    '- Name what is being counted before any math.\n- Pick the method the evidence can support. We consolidated the usual menu: reported sales, volume times a sourced price, value added, household spend, import value, capacity, and a few others. Do not mix them into one headline.\n- If a sourced price is missing, there is no size yet. An analyst publishes.',
  result:
    '- 7 beta countries: Bangladesh, Australia, Malaysia, Singapore, UAE, Qatar, Saudi Arabia.\n- 98+ sectors and 18k+ products.\n- 86k+ size cards, each with method, source, and what is counted (December 2026).',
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
        'One method per size, from a consolidated menu. Farm sales, household spend, and import value stay separate.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Pipeline',
      contribution:
        'AI prepares the research. An analyst publishes. A draft is not a live size.',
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
      description: 'Each card has a method, a source, and what is counted. Public open data, not private client files.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/sectors',
  project_url: 'https://www.moncho.ai/sectors',
  projectLabel: 'Sector library',
  project_label: 'Sector library',
  reportUrl: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-2-market-sizing-engine-v2',
  report_url: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-2-market-sizing-engine-v2',
  reportLabel: 'Sizing pipeline blog',
  report_label: 'Sizing pipeline blog',
  demoUrl: 'https://www.moncho.ai',
  demo_url: 'https://www.moncho.ai',
  demoLabel: 'Moncho.ai',
  demo_label: 'Moncho.ai',
};

const chain: Overlay = {
  id: MONCHO_CHAIN_ID,
  title: 'Value chain analysis',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 2,
  order_index: 2,
  category: 'Market Intelligence',
  projectType: 'Value Chain Analysis',
  project_type: 'Value Chain Analysis',
  description:
    'Value chain maps broken into economic activity nodes. Each node holds input and output products, skills, firms, and the size captured at that step. Product codes can be HS, GPC/GS1, or another classification.',
  situation:
    'A pile of company names is a logo wall. Growers, processors, and retailers do different jobs. A chain has to say what happens at each step, not only who has a logo.',
  task:
    '- Break the chain into economic activity nodes, by transformation.\n- On each node: input products, output products, skills and capabilities, organizations, and the size or value captured there.\n- Product classifications are pluggable: HS, GPC/GS1, and others. Bangladesh: 5,800+ exporters with HS product codes.\n- Leave gaps visible. Do not fill a hole with a weak entry.',
  result:
    '- 204+ value chains, walked node by node.\n- 9k+ organizations.\n- 8k+ listed product prices (December 2026). Products can carry HS, GPC/GS1, or another code.',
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
        'Break the chain into economic activity nodes, not a logo wall.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Node contents',
      contribution:
        'On each node: input products, output products, skills and capabilities, organizations, and the size captured there.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Classifications',
      contribution:
        'Not HS-only. HS, GPC/GS1, and other product classifications can sit on the same product.',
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
      label: 'BD exporters with HS',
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
  project_url: 'https://www.moncho.ai/sectors',
  projectLabel: 'Sector library',
  project_label: 'Sector library',
  reportUrl: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-1',
  report_url: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-1',
  reportLabel: 'Organization mapping blog',
  report_label: 'Organization mapping blog',
  demoUrl: 'https://www.moncho.ai',
  demo_url: 'https://www.moncho.ai',
  demoLabel: 'Moncho.ai',
  demo_label: 'Moncho.ai',
};

const graph: Overlay = {
  id: MONCHO_GRAPH_ID,
  title: 'Market knowledge graph',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 3,
  order_index: 3,
  category: 'Market Intelligence',
  projectType: 'Knowledge Graph',
  project_type: 'Knowledge Graph',
  description:
    'A shared market model for the relationships among countries, sectors, firms, products, prices, trade, value chains, and skills. Sizing, chain maps, and Sherpa all read it.',
  situation:
    'Chat and PDFs forget. The next person starts the market over. Growth Lab work talks about capabilities, product classifications, and know-how. We map the first two. Know-how is not a node on this graph yet.',
  imageUrl: '/images/projects/moncho-ontology.jpg',
  image_url: '/images/projects/moncho-ontology.jpg',
  task:
    '- Define the types and the links: countries, sectors, firms, products, prices, trade, value chains, skills and capabilities.\n- Join products to classifications (HS, GPC/GS1, and others).\n- Put skills and capabilities on chain nodes. Know-how, as Hausmann uses it, is not modeled yet.\n- Keep new records off the live map until an analyst publishes.',
  result:
    '- 451k+ market facts across 7 countries.\n- 758+ landscapes.\n- Empty prices stay empty (December 2026). Skills and capabilities sit on the map. Know-how does not, yet.',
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
        'One shared market model: countries, sectors, firms, products, prices, trade, value chains, and skills.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Growth Lab terms',
      contribution:
        'Skills and capabilities sit on chain nodes. Products join HS, GPC/GS1, and other classifications. Know-how is named, not modeled yet.',
      value_chain_position: 'upstream',
    },
    {
      type: 'Product surfaces',
      contribution:
        'Public maps, the analyst terminal, and Sherpa share the same graph.',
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
      label: 'Landscapes',
      value: '758+',
      category: 'Coverage',
      description: 'Market homes inside sectors, December 2026.',
    },
    {
      label: 'Model',
      value: 'One graph',
      category: 'Architecture',
      description: 'Countries, sectors, firms, products, prices, trade, value chains, and skills. Know-how is not a node yet.',
    },
    {
      label: 'Publish gate',
      value: 'HITL',
      category: 'Governance',
      description: 'AI prepares. Analysts publish. Drafts are not live data.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/about',
  project_url: 'https://www.moncho.ai/about',
  projectLabel: 'How the model works',
  project_label: 'How the model works',
  reportUrl: 'https://www.moncho.ai/blog/why-moncho-ai-raison-d-etre',
  report_url: 'https://www.moncho.ai/blog/why-moncho-ai-raison-d-etre',
  reportLabel: 'Why Moncho',
  report_label: 'Why Moncho',
  demoUrl: 'https://www.moncho.ai',
  demo_url: 'https://www.moncho.ai',
  demoLabel: 'Moncho.ai',
  demo_label: 'Moncho.ai',
};

const sherpa: Overlay = {
  id: MONCHO_SHERPA_ID,
  title: 'Sherpa retrieval pipeline',
  year: 2026,
  role: 'Founder',
  ...sharedLinks,
  orderIndex: 4,
  order_index: 4,
  category: 'Market Intelligence',
  projectType: 'AI Research Assistant',
  project_type: 'AI Research Assistant',
  description:
    'Ask a market question. Sherpa answers from reviewed facts, with sources. It will not invent a dollar.',
  situation:
    'Ordinary chat rebuilds a market from the open web each time. The number drifts. Fees appear from nowhere.',
  task:
    '- Understand the question, pull reviewed evidence, then write.\n- Prefer a published size when one matches.\n- Show sources. Say when the evidence is not enough.',
  result:
    '- Live at moncho.ai/sherpa.\n- Uses the same graph as sizing and value chains.\n- Drafts stay labeled. Missing evidence is said aloud.',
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
      label: 'Published cards',
      value: 'Preferred',
      category: 'Provenance',
      description: 'Uses a matching published size and shows the source.',
    },
    {
      label: 'Unsupported dollars',
      value: 'Refused',
      category: 'Guardrail',
      description: 'No invented fee. Missing evidence is said aloud.',
    },
    {
      label: 'Interface',
      value: 'Ask Sherpa',
      category: 'Product',
      description: 'moncho.ai/sherpa, on the same graph as sizing and value chains.',
    },
  ],
  projectUrl: 'https://www.moncho.ai/sherpa',
  project_url: 'https://www.moncho.ai/sherpa',
  projectLabel: 'Ask Sherpa',
  project_label: 'Ask Sherpa',
  reportUrl: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-3-sherpa-pipeline',
  report_url: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-3-sherpa-pipeline',
  reportLabel: 'Sherpa pipeline blog',
  report_label: 'Sherpa pipeline blog',
  demoUrl: 'https://www.moncho.ai/sherpa',
  demo_url: 'https://www.moncho.ai/sherpa',
  demoLabel: 'Ask Sherpa',
  demo_label: 'Ask Sherpa',
  createdAt: '2026-12-11T00:00:00.000Z',
  created_at: '2026-12-11T00:00:00.000Z',
  updatedAt: '2026-12-11T00:00:00.000Z',
  updated_at: '2026-12-11T00:00:00.000Z',
  imageUrl: undefined,
  image_url: null,
  lessons: null,
  collaborators: [],
  metrics: [],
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
