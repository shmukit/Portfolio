import { Project } from '../../../../../types/project';
import ImplementationEvidence from '../ImplementationEvidence';
import PipelineVisual from '../PipelineVisual';
import ResearchChallenges from '../ResearchChallenges';
import Section from '../Section';
import StatusTable from '../StatusTable';
import WorkedSizingExample from '../WorkedSizingExample';

export default function SizingEssay({ project }: { project: Project }) {
  return (
    <>
      <Section title="The problem">
        <p>
          How can a market size be published so the next person can check it: what was counted, how, and
          from which source?
        </p>
        <p>
          “How big is the market?” still leaves open what is being measured. Potato in Bangladesh can
          mean sales at the farm, sales at the factory, what households spend in shops, or import
          value at the border. Each reading can be true. They still answer different questions. A number that cannot
          say which of those it is cannot be reused, and it cannot be checked.
        </p>
      </Section>

      <Section title="What usual tools miss">
        <p>
          Chat and research agents will return a confident dollar from the open web. Ask again tomorrow
          and the story often moves. Commercial reports often print one headline without saying whether
          it meant farm sales, factory sales, shop spend, or imports. Scrapers watch listings and
          traffic. They do not see farm output.
        </p>
        <p>
          Mixing farm sales with household spend, or filling a missing price with an invented fee,
          changes what the number measures. Official statistics, trade files, and operator prices
          exist. They measure different things, and none of them is a size until someone names the
          money flow, the method, and the source.
        </p>
      </Section>

      <Section title="What I built">
        <p>
          I name which money flow I am counting before any math. Farm-gate sales (the crop leaving the
          farm), factory sales, retail spend, value added (what remains after paying for inputs bought
          from others), imports, and installed capacity stay separate. I choose the method from the
          evidence that is available.
        </p>
        <p>
          Every published size carries a method, a source, and what is counted. If a sourced price is
          missing, there is no size yet. A Moncho analyst publishes. A draft stays unpublished until
          that review. The size sits on the knowledge graph, on a country, a product or segment, and
          a year. Sherpa should use a matching published size when one exists.
        </p>
      </Section>

      <Section title="How it works">
        <PipelineVisual
          steps={[
            'Question',
            'What is counted',
            'Find evidence',
            'Pick a method',
            'Calculate',
            'Keep the source',
            'Check',
            'Publish',
          ]}
          caption="The order is the method. You cannot calculate a size before you say what you are measuring."
        />
        <p>
          Evidence comes from official statistics, customs, surveys and yearbooks, and, where local
          tables are thin, labeled global databases. Each source is cleaned so the fact can be found
          again: unit, year, place, meaning, and the page or dataset it was printed on. Sizing and
          Sherpa share that store. A sourced tonne or price still needs a named method before it
          becomes a market size.
        </p>
        <p>
          The method follows the evidence. If a yearbook already printed industry sales, we cite that.
          If we have tonnes and a sourced farm price, we multiply and label the result as calculated.
          If we only have customs, import value stays import value. We do not average farm, factory,
          and shop into one figure. Different money flows produce different sizes. They should not be
          added unless there is a defensible accounting reason.
        </p>
      </Section>

      <Section title="A worked example">
        <WorkedSizingExample />
      </Section>

      <ImplementationEvidence project={project}>
        <p>
          Software does the repeatable work described in the public sizing pipeline: find sources,
          clean and tag facts, propose product-to-segment links, and draft a labeled estimate. A
          person still publishes.
        </p>
        <p>
          86k+ size cards means 86k+ published readings with a method, a source, and which money flow
          was counted, as of December 2026. Each card is one published reading of a size. The count
          is not 86k separate market studies.
        </p>
        <StatusTable
          rows={[
            {
              implemented:
                'Name the money flow first. A method menu. Source on every published size. No size when a price is missing. A person publishes.',
              experimental:
                'Software harvesting sources, tagging facts, proposing product links, and drafting arithmetic against saved evidence.',
              open:
                'A single accounting rule that would justify adding farm, factory, and shop into one total. A numeric uncertainty band beyond draft versus published.',
            },
          ]}
        />
      </ImplementationEvidence>

      <ResearchChallenges />
    </>
  );
}
