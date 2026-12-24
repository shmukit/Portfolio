import ProjectMedia from '../../ProjectMedia';
import { Project } from '../../../../../types/project';
import ImplementationEvidence from '../ImplementationEvidence';
import OntologyLayersVisual from '../OntologyLayersVisual';
import ResearchChallenges from '../ResearchChallenges';
import RmgExampleVisual from '../RmgExampleVisual';
import Section from '../Section';
import StatusTable from '../StatusTable';

export default function GraphEssay({ project }: { project: Project }) {
  return (
    <>
      <Section title="The problem">
        <p>
          How do you keep economic facts in a form the next person can query, instead of starting again
          from a chat window?
        </p>
        <p>
          Yearbooks, customs files, company websites, and product codes do not share a language. If a
          market size has no place on a shared map, you cannot compare it with another size. If a value
          chain names firms and products in a different way, you cannot join it to trade. A chat
          answer is gone the next day.
        </p>
      </Section>

      <Section title="What usual tools miss">
        <p>
          A PDF keeps the document. The next person still cannot query it as a shared market map. A
          chatbot that answers “how big are garments in Bangladesh?” from the open web gives you a
          sentence. It does not give you a reusable fact with a source, a date, and what kind of
          thing it is about.
        </p>
        <p>
          Input-output tables and HS chapters (Harmonized System, the trade codes on customs forms)
          are useful as they are. They still live in codes that do not join. Two product names that
          look similar, “knit” near “knitted”, are not the same good.
        </p>
        <p>
          Growth Lab work is explicit that industrial structure involves capabilities, product
          classifications, and know-how. A list of companies has none of those. This map stores
          classifications and named skills. Know-how is still missing.
        </p>
      </Section>

      <Section title="What I built">
        <p>
          Market sizing and value-chain mapping both use this knowledge graph. They write into, and
          read from, one model. Sherpa, the question interface, retrieves from that model instead of
          rebuilding a market from the open web.
        </p>
        <p>
          The model has three layers. First, what kinds of things exist and which links are allowed
          (contains, operates in, supplies, exports, and a few others). Second, the actual records:
          countries, sectors, firms, products, prices, trade, nodes, chains, skills. Third,
          sourced observations, URLs, dates, and the human decision to publish. A sourced fact
          describes a country, a product, or another record on the map, and keeps the URL and date of
          the evidence.
        </p>
      </Section>

      <Section title="How it works">
        <OntologyLayersVisual />
        <p>
          A product can carry more than one code: HS (customs), GPC/GS1 (retail catalogs), and others.
          Skills we can name sit on chain nodes. Tacit know-how, as Hausmann uses it, is named here and
          is not modeled yet.
        </p>
        <ProjectMedia project={project} isMobile={false} />
      </Section>

      <Section title="A worked example">
        <RmgExampleVisual />
        <p>
          Bangladesh ready-made garments is a useful case because the public evidence is uneven in a
          familiar way. Trade lines exist. Exporter lists exist. Factory recipes do not. The graph can
          hold the sector, the cut-make-trim node, apparel trade-code families, and factories that
          operate there. It should not invent a complete list of inputs, and it should not treat a
          proposed “supplies” link as an estimated input-output coefficient (how much of each input
          makes one unit of output).
        </p>
      </Section>

      <ImplementationEvidence project={project}>
        <p>
          The counts below are sourced observations on the public graph as of December 2026. They
          measure what has been stored and published. They do not measure how accurate any one
          relationship is.
        </p>
        <StatusTable
          rows={[
            {
              implemented:
                'A shared list of record types and how they may link. Public maps, the analyst workbench, Sherpa, an API, and MCP all read the published graph. A person publishes before a record goes live.',
              experimental:
                'Software proposing organization and product links. Joining more than one product code system. Skills tagged on chain nodes.',
              open:
                'Know-how stored as its own record. Atlas-style product space or economic complexity index. Links that would claim causal production.',
            },
          ]}
        />
      </ImplementationEvidence>

      <ResearchChallenges />
    </>
  );
}
