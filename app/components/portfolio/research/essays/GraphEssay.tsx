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
          chain uses different types, you cannot join it to trade. A chat transcript forgets.
        </p>
      </Section>

      <Section title="What usual tools miss">
        <p>
          A PDF is a document, not a map. A chatbot that answers “how big are garments in Bangladesh?”
          from the open web gives you a sentence. It does not give you a reusable fact with a source, a
          date, and a type.
        </p>
        <p>
          Input-output tables and HS chapters (Harmonized System, the trade codes on customs forms) are
          real instruments. They still live in codes that do not join. Two product names that look
          similar, “knit” near “knitted”, are not the same good.
        </p>
        <p>
          Growth Lab work is explicit that industrial structure involves capabilities, product
          classifications, and know-how. A map of company names has none of those. A map that stores
          classifications and named skills, but pretends to store know-how, is worse.
        </p>
      </Section>

      <Section title="What I built">
        <p>
          The knowledge graph is the foundation of the other two projects, not a feature beside them.
          Market sizing and value-chain mapping write into, and read from, one model. Sherpa, the
          question interface, retrieves from that model instead of rebuilding a market from the open
          web.
        </p>
        <p>
          The model has three layers. The semantic layer says what kinds of things exist and which
          links are allowed (contains, operates in, supplies, exports, and a few others). The
          structural layer holds the instances: countries, sectors, firms, products, prices, trade,
          activities, chains, skills. The evidence layer holds sourced observations, URLs, dates, and
          the human decision to publish. A fact is about the model. It is not the model.
        </p>
      </Section>

      <Section title="How it works">
        <OntologyLayersVisual />
        <p>
          Product classifications are pluggable. HS, GPC/GS1 (the codes used in retail catalogs), and
          others can sit on the same product. Skills we can name sit on chain nodes. Tacit know-how, as
          Hausmann uses it, is named here and is not modeled yet.
        </p>
        <ProjectMedia project={project} isMobile={false} />
      </Section>

      <Section title="A worked example">
        <RmgExampleVisual />
        <p>
          Bangladesh ready-made garments is a useful case because the public evidence is uneven in a
          typical way. Trade lines exist. Exporter lists exist. Firm-level recipes do not. The graph
          can hold the sector, the cut-make-trim job, apparel HS families, and factories that operate
          there. It should not invent a complete bill of materials, and it should not treat a proposed
          “supplies” link as an estimated input-output coefficient (the recipe of how much of each
          input makes one unit of output).
        </p>
      </Section>

      <ImplementationEvidence project={project}>
        <p>
          The counts below are sourced observations on the public graph as of December 2026. They
          measure what has been stored and published, not how accurate any one relationship is.
        </p>
        <StatusTable
          rows={[
            {
              implemented:
                'Shared types and allowed links. Public maps, the analyst terminal, Sherpa, an API, and MCP all read the published graph. A person publishes before a record goes live.',
              experimental:
                'Software proposing organization and product links. Joining more than one product code system. Skills tagged on activity nodes.',
              open:
                'Know-how as a first-class object. Atlas-style product space or economic complexity index. Links that would claim causal production.',
            },
          ]}
        />
      </ImplementationEvidence>

      <ResearchChallenges />
    </>
  );
}
