import { Project } from '../../../../types/project';
import {
  MONCHO_CHAIN_ID,
  MONCHO_GRAPH_ID,
  MONCHO_SIZING_ID,
} from '../../../../lib/monchoDisplay';
import { PAGE_LEADS } from '../../../../lib/monchoResearch';
import UrlCTAMultiple from '../../UrlCTAMultiple';
import SisterProjectsNav from './SisterProjectsNav';
import ChainEssay from './essays/ChainEssay';
import GraphEssay from './essays/GraphEssay';
import SizingEssay from './essays/SizingEssay';

export default function MonchoResearchEssay({ project }: { project: Project }) {
  const lead = PAGE_LEADS[project.id];

  return (
    <div className="space-y-10">
      <SisterProjectsNav currentId={project.id} />
      {lead ? <p className="text-lg leading-8 text-gray-800">{lead}</p> : null}

      {project.id === MONCHO_GRAPH_ID ? <GraphEssay project={project} /> : null}
      {project.id === MONCHO_SIZING_ID ? <SizingEssay project={project} /> : null}
      {project.id === MONCHO_CHAIN_ID ? <ChainEssay project={project} /> : null}

      <section className="space-y-3">
        <h2 className="text-xl font-semibold text-gray-900">Links</h2>
        <UrlCTAMultiple
          companyUrl={project.companyUrl}
          projectUrl={project.projectUrl}
          reportUrl={project.reportUrl}
          demoUrl={project.demoUrl}
          companyLabel={project.companyLabel}
          projectLabel={project.projectLabel}
          reportLabel={project.reportLabel}
          demoLabel={project.demoLabel}
          companyUrls={project.companyUrls}
          projectUrls={project.projectUrls}
          reportUrls={project.reportUrls}
          demoUrls={project.demoUrls}
          theme="light"
          hideHeading
        />
      </section>
    </div>
  );
}
