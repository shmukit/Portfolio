import ValueChainNodeVisual from '../../ValueChainNodeVisual';
import { Project } from '../../../../../types/project';
import ChainTransformationVisual from '../ChainTransformationVisual';
import HidalgoChainVisual from '../HidalgoChainVisual';
import NodeChainMethodVisual from '../NodeChainMethodVisual';
import ImplementationEvidence from '../ImplementationEvidence';
import ResearchChallenges from '../ResearchChallenges';
import Section from '../Section';
import StatusTable from '../StatusTable';

export default function ChainEssay({ project }: { project: Project }) {
  return (
    <>
      <Section title="The problem">
        <p>
          How do you map how a product is grown, processed, and sold when public files use different
          product codes, and almost no factory publishes its recipe?
        </p>
        <p>
          Listing the well-known companies in a sector does not tell you what each of them actually
          does. A grower, a processor, and a retailer occupy different nodes. Trade codes, retail catalog
          codes, and national industry codes name overlapping products in different languages. I
          record what happens at each node of the chain, which source supports it, and where the
          public evidence stops.
        </p>
      </Section>

      <Section title="What usual tools miss">
        <p>
          Value-chain slides in industry reports often list famous firms and a few arrows. They rarely
          say which product enters the node, which product leaves, which code system those products
          belong to, or what that node contributes in money to the sector.
        </p>
        <p>
          National input-output tables are stronger, and coarser. They do not follow a single product
          through the chain, and they do not, by themselves, place a named factory on a specific node.
        </p>
        <p>
          Software that “fills in” a missing processor from a language model is guessing. If that guess
          is saved as a fact, later sizes and later chain maps will treat it as known structure.
        </p>
      </Section>

      <Section title="Two ways to recover a chain">
        <p>
          Karbevska and Hidalgo start from regional HS trade. Backward and forward linkages, then
          machine learning, recover likely product inputs and outputs. Those product links sketch a
          region’s chain.
        </p>
        <HidalgoChainVisual />
        <p>
          Agents and a language model suggest the value chain and its nodes for each sector. A node
          is an economic transformative activity. A person reviews and approves those nodes. That is
          stage 1. Once the chains and nodes are in place, algorithms map organizations, input and
          output products, economic activities, and, when a published size exists, monetary value
          onto the nodes. Findings from that mapping go back to stage 1 to refine the nodes.
        </p>
        <NodeChainMethodVisual />
      </Section>

      <Section title="What I built">
        <p>
          The atomic unit of the value chain is the node: an economic transformative activity such as
          grow, process, or sell. Each node records what goes in, the activity, and what comes out,
          then the next node. I place firms on those nodes, along with named skills, listed prices
          where a company publishes them, and, when a published size exists for that node, that
          node’s contribution to the market size of the sector.
        </p>
        <p>
          A product can carry more than one code: HS (customs), GPC/GS1 (retail catalogs), and others.
          Matching two codes still does not prove they name the same product. That join is still a
          research problem. If a processor is missing from the files, that node stays empty.
        </p>
        <p>
          Software may propose a relationship, a candidate firm, or a listed price. A person decides
          what is published. If information is missing, the record stays empty.
        </p>
      </Section>

      <Section title="How it works">
        <ChainTransformationVisual />
        <ValueChainNodeVisual />
        <p>
          The chain maps share the knowledge graph with sizing and with Sherpa. A money figure on a
          node is the published size for that node. Adding farm sales to factory sales to household
          spend counts the same potatoes more than once.
        </p>
        <p>
          The graph does not automatically prove that one node causes the next, and it does not
          estimate a complete set of input-output coefficients (how much of each input makes one unit
          of output). A published “supplies” link is a sourced claim that an input is provided. It
          does not list the factory’s full recipe.
        </p>
      </Section>

      <Section title="A worked example">
        <p>
          Potato makes the accounting mistakes easy to see. Seed and land go into cultivation.
          Potatoes leave the farm. Processing turns them into frozen fries or chips. Wholesale and
          retail take the packed product. Each node can name skills (agronomy, cold chain,
          distribution) and, where the evidence exists, a money figure for that node (farm sales,
          factory sales, household spend).
        </p>
        <p>
          Bangladesh exporters with HS product codes (5,800+, May 2026) show firms joined to products
          through a public trade code. That join is one link you can check. A full chain would still
          need the nodes between those firms.
        </p>
      </Section>

      <ImplementationEvidence project={project}>
        <p>
          Organization discovery is described in the public mapping workflow: find candidates, check
          URLs, score them, then a person publishes. The counts below show published structure as of
          December 2026. They do not mean every node already has a complete list of inputs.
        </p>
        <StatusTable
          rows={[
            {
              implemented:
                'Nodes with inputs and outputs. Firms placed on those nodes. A person publishes. HS joins for Bangladesh exporters.',
              experimental:
                'Software proposing relationships. Joining GPC/GS1 and other codes. Named skills on nodes. A money figure on a node when a matching size exists.',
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
