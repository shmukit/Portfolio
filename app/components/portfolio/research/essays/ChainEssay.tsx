import ValueChainNodeVisual from '../../ValueChainNodeVisual';
import { Project } from '../../../../../types/project';
import ChainTransformationVisual from '../ChainTransformationVisual';
import ImplementationEvidence from '../ImplementationEvidence';
import ResearchChallenges from '../ResearchChallenges';
import Section from '../Section';
import StatusTable from '../StatusTable';

export default function ChainEssay({ project }: { project: Project }) {
  return (
    <>
      <Section title="The problem">
        <p>
          How do you reconstruct how a good is made when the data sits in incompatible codes, and the
          firm-level recipe is usually missing?
        </p>
        <p>
          A pile of company names is a logo wall. Growers, processors, and retailers do different jobs.
          HS trade chapters, GPC/GS1 retail codes, and national activity codes describe overlapping
          worlds in different languages. The reconstruction problem is not a prettier flowchart. It is
          to say what happens at each step, on what evidence, and where the evidence stops.
        </p>
      </Section>

      <Section title="What usual tools miss">
        <p>
          Value-chain slides in industry reports often list famous firms and a few arrows. They rarely
          say which product enters the step, which product leaves, which classification those products
          belong to, or what value is captured there.
        </p>
        <p>
          National input-output tables are stronger, and coarser. They are not a product-level walk,
          and they do not, by themselves, put a named factory on an activity node.
        </p>
        <p>
          Agents that “fill in” a missing processor from a language model are doing something else.
          They are guessing. If the guess is stored as a fact, later sizing and later chain maps will
          treat it as structure.
        </p>
      </Section>

      <Section title="What I built">
        <p>
          The unit is the economic activity, not the company name. Each node is a transformation: input
          products, the job, output products, then the next job. Organizations are mapped onto those
          nodes. So are named skills, listed prices where an operator publishes them, and the size
          captured at that step, when a published size exists for that boundary.
        </p>
        <p>
          Product codes are pluggable. HS, GPC/GS1, and others can sit on the same product. Joining
          codes is not the same as declaring two labels the same good. That join is still a research
          problem. Gaps stay visible. A weak entry is not a kindness.
        </p>
        <p>
          Software may propose a relationship, a candidate firm, or a listed price. A person decides
          what is published. Missing information is represented by absence, not by a rounded guess.
        </p>
      </Section>

      <Section title="How it works">
        <ChainTransformationVisual />
        <ValueChainNodeVisual />
        <p>
          The chain maps share the knowledge graph with sizing and with Sherpa. A value on a node is a
          published size at that boundary, not the sum of every step. Adding farm sales to factory
          sales to household spend counts the same potatoes more than once.
        </p>
        <p>
          The graph does not automatically prove causal production, and it does not estimate a complete
          set of input-output coefficients (how much of each input makes one unit of output). A
          published “supplies” link is a structured claim with evidence. It is not a calibrated recipe.
        </p>
      </Section>

      <Section title="A worked example">
        <p>
          Potato is ordinary, which makes the accounting mistakes easy to see. Seed and land go into
          cultivation. Ware potatoes leave the farm. Processing takes those potatoes and emits frozen
          fries or chips. Wholesale and retail take the packed product. Each step can name skills
          (agronomy, cold chain, distribution) and, where the evidence exists, a value at that
          boundary (farm sales, factory sales, household spend).
        </p>
        <p>
          Bangladesh exporters with HS product codes (5,800+, May 2026) show the other direction of
          the same idea: organizations joined to products through a public classification, not through
          a logo. That join is still not a full chain. It is one inspectable edge.
        </p>
      </Section>

      <ImplementationEvidence project={project}>
        <p>
          Organization discovery is described in the public mapping workflow: find candidates, check
          URLs, score them, then a person publishes. The counts below are published structure as of
          December 2026, not a claim that every node has a complete bill of materials.
        </p>
        <StatusTable
          rows={[
            {
              implemented:
                'Activity nodes with inputs and outputs. Firms on those nodes. A person publishes. HS joins for Bangladesh exporters.',
              experimental:
                'Software proposing relationships. Joining GPC/GS1 and other codes. Capability tags. A node-level value when a matching size exists.',
              open:
                'Causal production. Complete input-output coefficients. Representing missing nodes without false precision. Tacit know-how.',
            },
          ]}
        />
      </ImplementationEvidence>

      <ResearchChallenges />
    </>
  );
}
