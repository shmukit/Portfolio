import {
  MONCHO_CHAIN_ID,
  MONCHO_GRAPH_ID,
  MONCHO_SHERPA_ID,
  MONCHO_SIZING_ID,
} from './monchoDisplay';

export const MONCHO_RESEARCH_PAGE_IDS = [
  MONCHO_GRAPH_ID,
  MONCHO_SIZING_ID,
  MONCHO_CHAIN_ID,
] as const;

export function isMonchoResearchPage(id: string): boolean {
  return (MONCHO_RESEARCH_PAGE_IDS as readonly string[]).includes(id);
}

export function projectSectionLabels(id: string) {
  if (isMonchoResearchPage(id)) {
    return {
      situation: 'The problem',
      task: 'What I did',
      result: "What's live",
      contribution: 'What I contributed',
    };
  }

  return {
    situation: 'Situation',
    task: 'Task',
    result: 'Result',
    contribution: 'My Contribution',
  };
}

export const RESEARCH_PROGRAMME =
  'These three projects belong together. They share one market map: countries, firms, products, trade, and chains, each tied to a source. Together they reconstruct how industries are structured, publish sizes you can check, and show which skills sit on each node. They do not claim that know-how is already on the map.';

export const PAGE_LEADS: Record<string, string> = {
  [MONCHO_GRAPH_ID]:
    'This is the shared map used by sizing and by value-chain work. It stores three things separately: the kinds of records allowed, the actual countries and products, and the sourced facts about them.',
  [MONCHO_SIZING_ID]:
    'A market size is only useful if you know what was counted. This project publishes each size with a method, a source, and which money flow it measures, and refuses a number when the evidence is not there.',
  [MONCHO_CHAIN_ID]:
    'A value chain follows a product through its nodes. A node is an economic transformative activity. Each node records what goes in, what comes out, who does the work, and, when we have it, that node’s contribution to the market size of the sector.',
};

export const SISTER_PROJECTS = [
  {
    id: MONCHO_GRAPH_ID,
    title: 'Market knowledge graph',
    href: '/project/market-knowledge-graph',
    role: 'Shared map',
  },
  {
    id: MONCHO_SIZING_ID,
    title: 'Market sizing with data provenance',
    href: '/project/market-sizing-with-data-provenance',
    role: 'How big',
  },
  {
    id: MONCHO_CHAIN_ID,
    title: 'Value chain analysis',
    href: '/project/value-chain-analysis',
    role: 'How it is made',
  },
  {
    id: MONCHO_SHERPA_ID,
    title: 'Sherpa retrieval pipeline',
    href: '/project/sherpa-retrieval-pipeline',
    role: 'Ask',
  },
] as const;

export const RESEARCH_CHALLENGES = [
  {
    question:
      'How can heterogeneous product classifications be reconciled without confusing lexical similarity with economic equivalence?',
    plain: 'Two product names that look alike are not the same good.',
  },
  {
    question:
      'How can AI agents reconstruct production relationships when firm-level data is incomplete?',
    plain: 'A missing factory in the files is not a license to invent one.',
  },
  {
    question:
      'How can uncertain or missing value-chain nodes be represented without introducing false precision?',
    plain: 'An empty node should stay empty, not become a rounded guess.',
  },
  {
    question:
      'How can evidence provenance and human verification improve the reproducibility of AI-generated economic measurements?',
    plain: 'The next person should be able to open the same source and get the same reading.',
  },
  {
    question:
      'How can production capabilities and skills be linked to industrial diversification pathways?',
    plain: 'Named skills on a node are not yet a model of what a country can learn to make next.',
  },
] as const;

export const IMPLEMENTATION_LINKS = [
  {
    href: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-1',
    label: 'Organization mapping workflow',
  },
  {
    href: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-2-market-sizing-engine-v2',
    label: 'Sizing pipeline',
  },
  {
    href: 'https://www.moncho.ai/blog/monchos-agentic-workflow-part-3-sherpa-pipeline',
    label: 'Sherpa retrieval',
  },
  {
    href: 'https://www.moncho.ai/about',
    label: 'How the model works',
  },
  {
    href: 'https://github.com/Moncho-ai/Moncho-Analysts',
    label: 'Analyst workstation (GitHub)',
  },
  {
    href: 'https://www.npmjs.com/package/@moncho-ai/analyst-discovery-mcp',
    label: 'Analyst discovery MCP',
  },
  {
    href: 'https://www.moncho.ai/sherpa',
    label: 'Ask Sherpa',
  },
  {
    href: 'https://www.moncho.ai/sectors',
    label: 'Published sector library',
  },
] as const;
