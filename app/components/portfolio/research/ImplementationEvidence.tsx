import type { ReactNode } from 'react';
import { Project } from '../../../../types/project';
import { IMPLEMENTATION_LINKS } from '../../../../lib/monchoResearch';
import Section from './Section';

export default function ImplementationEvidence({
  project,
  children,
}: {
  project: Project;
  children?: ReactNode;
}) {
  return (
    <Section title="What exists today">
      {children}
      {project.keyResults && project.keyResults.length > 0 ? (
        <div className="grid gap-3 sm:grid-cols-2">
          {project.keyResults.map((result) => (
            <div key={result.label} className="rounded-lg border border-gray-200 bg-gray-50 p-3">
              <p className="text-lg font-semibold text-gray-900">{result.value}</p>
              <p className="text-xs font-medium text-gray-700">{result.label}</p>
              <p className="mt-1 text-xs leading-5 text-gray-500">{result.description}</p>
            </div>
          ))}
        </div>
      ) : null}
      <p>
        Software prepares the research. A Moncho analyst decides what is published. The workflow runs
        on Mastra, an open-source agent framework. We watch those runs in Opik. Other tools can read
        the published map through an API, or through MCP, a standard way for software to query it.
      </p>
      <p>
        Public maps, the analyst workbench, and Sherpa all read the same published graph. The number
        of software agents in the pipeline is an engineering choice. It does not show whether the
        method is right.
      </p>
      <ul className="flex flex-wrap gap-2">
        {IMPLEMENTATION_LINKS.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded border border-gray-200 bg-white px-2 py-1 text-xs text-gray-700 hover:bg-gray-50"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </Section>
  );
}
