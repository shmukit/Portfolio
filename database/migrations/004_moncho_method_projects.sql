-- Migration 004: replace the three Moncho engineering cards with method-led work
-- (market sizing with data provenance, value chain maps, knowledge graph) and add Sherpa.
--
-- Runtime overlay in lib/monchoDisplay.ts already applies this on fetch.
-- Apply here so the database matches the public list.
--
-- Apply: Supabase Dashboard → SQL Editor → paste → Run (once per project).

BEGIN;

UPDATE public.projects
SET
  title = $moncho$Market sizing with data provenance$moncho$,
  year = 2026,
  company = $moncho$Moncho$moncho$,
  role = $moncho$Founder$moncho$,
  description = $moncho$Market sizing with data provenance. Farm sales are not household spend. The method follows the evidence: reported sales, volume times a sourced price, value added, spend, or import value. As of December 2026: 7 countries, 98+ sectors, 18k+ products, 86k+ size cards.$moncho$,
  order_index = 1,
  category = $moncho$Market Intelligence$moncho$,
  published = true,
  is_unlocked = true,
  phase = $moncho$Scale$moncho$,
  project_type = $moncho$Market Sizing$moncho$,
  situation = $moncho$“How big is the market?” is not one number. Potato in Bangladesh can mean the farm, the factory, the shop, or the border. Mixing those, or mixing methods, is how a size becomes unusable.$moncho$,
  task = $moncho$- Name what is being counted before any math.
- Pick the method the evidence can support. We consolidated the usual menu: reported sales, volume times a sourced price, value added, household spend, import value, capacity, and a few others. Do not mix them into one headline.
- If a sourced price is missing, there is no size yet. An analyst publishes.$moncho$,
  result = $moncho$- 7 beta countries: Bangladesh, Australia, Malaysia, Singapore, UAE, Qatar, Saudi Arabia.
- 98+ sectors and 18k+ products.
- 86k+ size cards, each with method, source, and what is counted (December 2026).$moncho$,
  tags = ARRAY['market sizing','data provenance','sizing methods','official statistics','trade data','human-in-the-loop']::text[],
  contributions = '[{"type":"Method","contribution":"One method per size, from a consolidated menu. Farm sales, household spend, and import value stay separate.","value_chain_position":"upstream"},{"type":"Pipeline","contribution":"AI prepares the research. An analyst publishes. A draft is not a live size.","value_chain_position":"upstream"},{"type":"Coverage","contribution":"Reused cleaned facts across 7 countries instead of starting from a new chat each time.","value_chain_position":"downstream"}]'::jsonb,
  key_results = '[{"label":"Countries (beta)","value":"7","category":"Coverage","description":"Bangladesh, Australia, Malaysia, Singapore, UAE, Qatar, Saudi Arabia."},{"label":"Sectors","value":"98+","category":"Coverage","description":"Live on moncho.ai/sectors, December 2026."},{"label":"Products","value":"18k+","category":"Coverage","description":"On the public graph, December 2026."},{"label":"Size cards","value":"86k+","category":"Coverage","description":"Each card has a method, a source, and what is counted. Public open data, not private client files."}]'::jsonb,
  company_url = $moncho$https://www.moncho.ai$moncho$,
  project_url = $moncho$https://www.moncho.ai/sectors$moncho$,
  report_url = $moncho$https://www.moncho.ai/blog/monchos-agentic-workflow-part-2-market-sizing-engine-v2$moncho$,
  demo_url = $moncho$https://www.moncho.ai$moncho$,
  company_label = $moncho$Moncho.ai$moncho$,
  project_label = $moncho$Sector library$moncho$,
  report_label = $moncho$Sizing pipeline blog$moncho$,
  demo_label = $moncho$Moncho.ai$moncho$,
  updated_at = NOW()
WHERE id = 'e40c2d0c-5918-4f01-8c25-54457d1c3d35';

UPDATE public.projects
SET
  title = $moncho$Value chain analysis$moncho$,
  year = 2026,
  company = $moncho$Moncho$moncho$,
  role = $moncho$Founder$moncho$,
  description = $moncho$Value chain maps broken into economic activity nodes. Each node holds input and output products, skills, firms, and the size captured at that step. Product codes can be HS, GPC/GS1, or another classification.$moncho$,
  order_index = 2,
  category = $moncho$Market Intelligence$moncho$,
  published = true,
  is_unlocked = true,
  phase = $moncho$Scale$moncho$,
  project_type = $moncho$Value Chain Analysis$moncho$,
  situation = $moncho$A pile of company names is a logo wall. Growers, processors, and retailers do different jobs. A chain has to say what happens at each step, not only who has a logo.$moncho$,
  task = $moncho$- Break the chain into economic activity nodes, by transformation.
- On each node: input products, output products, skills and capabilities, organizations, and the size or value captured there.
- Product classifications are pluggable: HS, GPC/GS1, and others. Bangladesh: 5,800+ exporters with HS product codes.
- Leave gaps visible. Do not fill a hole with a weak entry.$moncho$,
  result = $moncho$- 204+ value chains, walked node by node.
- 9k+ organizations.
- 8k+ listed product prices (December 2026). Products can carry HS, GPC/GS1, or another code.$moncho$,
  tags = ARRAY['value chain','economic activities','capabilities','HS','GPC/GS1','human-in-the-loop']::text[],
  contributions = '[{"type":"Method","contribution":"Break the chain into economic activity nodes, not a logo wall.","value_chain_position":"upstream"},{"type":"Node contents","contribution":"On each node: input products, output products, skills and capabilities, organizations, and the size captured there.","value_chain_position":"upstream"},{"type":"Classifications","contribution":"Not HS-only. HS, GPC/GS1, and other product classifications can sit on the same product.","value_chain_position":"downstream"}]'::jsonb,
  key_results = '[{"label":"Value chains","value":"204+","category":"Coverage","description":"Published chain maps on moncho.ai, December 2026."},{"label":"Organizations","value":"9k+","category":"Coverage","description":"On the public graph, December 2026."},{"label":"BD exporters with HS","value":"5,800+","category":"Bangladesh","description":"Bangladesh exporters with HS product codes (May 2026)."},{"label":"Listed product prices","value":"8k+","category":"Coverage","description":"Listed fees from operator pages. Empty stays empty."}]'::jsonb,
  company_url = $moncho$https://www.moncho.ai$moncho$,
  project_url = $moncho$https://www.moncho.ai/sectors$moncho$,
  report_url = $moncho$https://www.moncho.ai/blog/monchos-agentic-workflow-part-1$moncho$,
  demo_url = $moncho$https://www.moncho.ai$moncho$,
  company_label = $moncho$Moncho.ai$moncho$,
  project_label = $moncho$Sector library$moncho$,
  report_label = $moncho$Organization mapping blog$moncho$,
  demo_label = $moncho$Moncho.ai$moncho$,
  updated_at = NOW()
WHERE id = '01e24e49-8441-433d-8acd-f66bae37f315';

UPDATE public.projects
SET
  title = $moncho$Market knowledge graph$moncho$,
  year = 2026,
  company = $moncho$Moncho$moncho$,
  role = $moncho$Founder$moncho$,
  description = $moncho$A shared market model for the relationships among countries, sectors, firms, products, prices, trade, value chains, and skills. Sizing, chain maps, and Sherpa all read it.$moncho$,
  image_url = $moncho$/images/projects/moncho-ontology.jpg$moncho$,
  order_index = 3,
  category = $moncho$Market Intelligence$moncho$,
  published = true,
  is_unlocked = true,
  phase = $moncho$Scale$moncho$,
  project_type = $moncho$Knowledge Graph$moncho$,
  situation = $moncho$Chat and PDFs forget. The next person starts the market over. Growth Lab work talks about capabilities, product classifications, and know-how. We map the first two. Know-how is not a node on this graph yet.$moncho$,
  task = $moncho$- Define the types and the links: countries, sectors, firms, products, prices, trade, value chains, skills and capabilities.
- Join products to classifications (HS, GPC/GS1, and others).
- Put skills and capabilities on chain nodes. Know-how, as Hausmann uses it, is not modeled yet.
- Keep new records off the live map until an analyst publishes.$moncho$,
  result = $moncho$- 451k+ market facts across 7 countries.
- 758+ landscapes.
- Empty prices stay empty (December 2026). Skills and capabilities sit on the map. Know-how does not, yet.$moncho$,
  tags = ARRAY['knowledge graph','market model','capabilities','product classifications','ontology','human-in-the-loop']::text[],
  contributions = '[{"type":"Ontology","contribution":"One shared market model: countries, sectors, firms, products, prices, trade, value chains, and skills.","value_chain_position":"upstream"},{"type":"Growth Lab terms","contribution":"Skills and capabilities sit on chain nodes. Products join HS, GPC/GS1, and other classifications. Know-how is named, not modeled yet.","value_chain_position":"upstream"},{"type":"Product surfaces","contribution":"Public maps, the analyst terminal, and Sherpa share the same graph.","value_chain_position":"downstream"}]'::jsonb,
  key_results = '[{"label":"Market facts","value":"451k+","category":"Coverage","description":"Sourced observations on the public graph, December 2026."},{"label":"Landscapes","value":"758+","category":"Coverage","description":"Market homes inside sectors, December 2026."},{"label":"Model","value":"One graph","category":"Architecture","description":"Countries, sectors, firms, products, prices, trade, value chains, and skills. Know-how is not a node yet."},{"label":"Publish gate","value":"HITL","category":"Governance","description":"AI prepares. Analysts publish. Drafts are not live data."}]'::jsonb,
  company_url = $moncho$https://www.moncho.ai$moncho$,
  project_url = $moncho$https://www.moncho.ai/about$moncho$,
  report_url = $moncho$https://www.moncho.ai/blog/why-moncho-ai-raison-d-etre$moncho$,
  demo_url = $moncho$https://www.moncho.ai$moncho$,
  company_label = $moncho$Moncho.ai$moncho$,
  project_label = $moncho$How the model works$moncho$,
  report_label = $moncho$Why Moncho$moncho$,
  demo_label = $moncho$Moncho.ai$moncho$,
  updated_at = NOW()
WHERE id = '9f618897-9168-43ad-bafd-585d1bb68f31';

INSERT INTO public.projects (
  id, title, year, company, role, description, lessons, image_url, order_index, category,
  is_unlocked, published, phase, project_type, situation, task, result, contributions, key_results, tags,
  company_url, project_url, report_url, demo_url, company_label, project_label, report_label, demo_label
)
VALUES (
  'bc5bde93-ad8a-41c4-be3a-382055d74ecf',
  $moncho$Sherpa retrieval pipeline$moncho$,
  2026,
  $moncho$Moncho$moncho$,
  $moncho$Founder$moncho$,
  $moncho$Ask a market question. Sherpa answers from reviewed facts, with sources. It will not invent a dollar.$moncho$,
  NULL,
  NULL,
  4,
  $moncho$Market Intelligence$moncho$,
  true,
  true,
  $moncho$Scale$moncho$,
  $moncho$AI Research Assistant$moncho$,
  $moncho$Ordinary chat rebuilds a market from the open web each time. The number drifts. Fees appear from nowhere.$moncho$,
  $moncho$- Understand the question, pull reviewed evidence, then write.
- Prefer a published size when one matches.
- Show sources. Say when the evidence is not enough.$moncho$,
  $moncho$- Live at moncho.ai/sherpa.
- Uses the same graph as sizing and value chains.
- Drafts stay labeled. Missing evidence is said aloud.$moncho$,
  '[{"type":"Retrieval","contribution":"Plan, retrieve, rank, and pack reviewed facts and published size cards before the answerer writes. Gaps stay in the pack so the reply can say them aloud.","value_chain_position":"upstream"},{"type":"Guardrails","contribution":"Prefer published cards. Label drafts. Refuse an unsupported dollar. Do not present an invented fee as a fact.","value_chain_position":"upstream"},{"type":"Ops","contribution":"Evals, traces, and token tracking by step, plus release checks, so quality and spend stay inspectable when prompts or models change.","value_chain_position":"downstream"}]'::jsonb,
  '[{"label":"Answer path","value":"Retrieve, then write","category":"Method","description":"The answerer reads an evidence pack. It does not invent a research plan from the open web."},{"label":"Published cards","value":"Preferred","category":"Provenance","description":"When a reviewed size matches country and product, Sherpa uses that card and shows the source."},{"label":"Unsupported dollars","value":"Refused","category":"Guardrail","description":"No invented mill rate. Missing evidence is said aloud."},{"label":"Interface","value":"Ask Sherpa","category":"Product","description":"Live at moncho.ai/sherpa, on top of the same graph as sizing and value chains."}]'::jsonb,
  ARRAY['sherpa','retrieval','provenance','evals','agentic workflow','human-in-the-loop']::text[],
  $moncho$https://www.moncho.ai$moncho$,
  $moncho$https://www.moncho.ai/sherpa$moncho$,
  $moncho$https://www.moncho.ai/blog/monchos-agentic-workflow-part-3-sherpa-pipeline$moncho$,
  $moncho$https://www.moncho.ai/sherpa$moncho$,
  $moncho$Moncho.ai$moncho$,
  $moncho$Ask Sherpa$moncho$,
  $moncho$Sherpa pipeline blog$moncho$,
  $moncho$Ask Sherpa$moncho$
)
ON CONFLICT (id) DO UPDATE SET
  title = EXCLUDED.title,
  year = EXCLUDED.year,
  company = EXCLUDED.company,
  role = EXCLUDED.role,
  description = EXCLUDED.description,
  order_index = EXCLUDED.order_index,
  category = EXCLUDED.category,
  published = true,
  is_unlocked = true,
  phase = EXCLUDED.phase,
  project_type = EXCLUDED.project_type,
  situation = EXCLUDED.situation,
  task = EXCLUDED.task,
  result = EXCLUDED.result,
  contributions = EXCLUDED.contributions,
  key_results = EXCLUDED.key_results,
  tags = EXCLUDED.tags,
  company_url = EXCLUDED.company_url,
  project_url = EXCLUDED.project_url,
  report_url = EXCLUDED.report_url,
  demo_url = EXCLUDED.demo_url,
  company_label = EXCLUDED.company_label,
  project_label = EXCLUDED.project_label,
  report_label = EXCLUDED.report_label,
  demo_label = EXCLUDED.demo_label,
  updated_at = NOW();

COMMIT;
