import { RESEARCH_CHALLENGES } from '../../../../lib/monchoResearch';
import Section from './Section';

export default function ResearchChallenges() {
  return (
    <Section title="What is still open">
      <p>
        These are research questions, not features I claim to have shipped. The working system makes
        them inspectable. It does not close them.
      </p>
      <ol className="list-decimal space-y-4 pl-5">
        {RESEARCH_CHALLENGES.map((item) => (
          <li key={item.question} className="space-y-1">
            <p>{item.question}</p>
            <p className="text-sm text-gray-500">{item.plain}</p>
          </li>
        ))}
      </ol>
    </Section>
  );
}
