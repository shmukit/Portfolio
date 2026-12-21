'use client';

import { Project } from '../../../types/project';
import PerformanceOptimizedImage from '../PerformanceOptimizedImage';
import AutoVideo from '../AutoVideo';
import { isValidImageUrl } from '../../../lib/utils/imageValidation';
import { MONCHO_CHAIN_ID } from '../../../lib/monchoDisplay';
import ValueChainNodeVisual from './ValueChainNodeVisual';

export default function ProjectMedia({ project, isMobile }: { project: Project; isMobile: boolean }) {
  if (project.id === MONCHO_CHAIN_ID) {
    return (
      <div className={`${isMobile ? 'mb-6' : 'mb-6 lg:mb-8'} w-full max-w-4xl mx-auto`}>
        <ValueChainNodeVisual />
      </div>
    );
  }

  if (!isValidImageUrl(project.imageUrl) || !project.imageUrl) {
    return null;
  }

  return (
    <div className={`${isMobile ? 'mb-6' : 'mb-6 lg:mb-8'} flex justify-center`}>
      {project.imageUrl.includes('RCT_tara') ||
      project.imageUrl.includes('Rating System') ||
      project.imageUrl.includes('quizards') ? (
        isMobile ? (
          <div className="w-[320px] max-w-full">
            <PerformanceOptimizedImage
              src={project.imageUrl}
              alt={project.title}
              width={320}
              height={520}
              sizes="(max-width: 768px) 320px, 320px"
              quality={60}
            />
          </div>
        ) : (
          <div className="max-w-[450px] mx-auto">
            <PerformanceOptimizedImage
              src={project.imageUrl}
              alt={project.title}
              width={450}
              height={750}
              sizes="(max-width: 768px) 400px, (max-width: 1024px) 450px, 500px"
              quality={60}
              priority={true}
            />
          </div>
        )
      ) : project.imageUrl.includes('moncho-ontology') ? (
        isMobile ? (
          <figure className="w-full">
            <PerformanceOptimizedImage
              src={project.imageUrl}
              alt="Moncho map: kinds of records, actual countries and products, and sourced facts, using Bangladesh garments as an example"
              width={1024}
              height={682}
              sizes="(max-width: 768px) 100vw, 1024px"
              quality={75}
            />
            <figcaption className="mt-2 text-xs text-center text-gray-500">
              Three layers of the same map: what kinds of things exist, the actual records, and the
              sourced facts. Bangladesh garments as an example.
            </figcaption>
          </figure>
        ) : (
          <figure className="w-full max-w-5xl mx-auto">
            <PerformanceOptimizedImage
              src={project.imageUrl}
              alt="Moncho map: kinds of records, actual countries and products, and sourced facts, using Bangladesh garments as an example"
              width={1024}
              height={682}
              sizes="(max-width: 1200px) 90vw, 1024px"
              quality={75}
              priority={true}
            />
            <figcaption className="mt-2 text-xs text-center text-gray-500">
              Three layers of the same map: what kinds of things exist, the actual records, and the
              sourced facts. Bangladesh garments as an example.
            </figcaption>
          </figure>
        )
      ) : project.imageUrl.includes('.webm') || project.imageUrl.includes('.mp4') ? (
        isMobile ? (
          <div className="w-full mx-auto max-w-[200px] sm:max-w-[260px]">
            <AutoVideo
              src={project.imageUrl}
              alt={project.title}
              width={260}
              height={160}
              sizes="(max-width: 640px) 80vw, 260px"
              priority={false}
              poster={project.videoPoster || '/images/projects/gamification-demo-poster.jpg'}
              fallbackImage={project.videoFallback || '/images/projects/gamification-financial-literacy.gif'}
            />
          </div>
        ) : (
          <div className="w-full mx-auto max-w-[360px] sm:max-w-[390px]">
            <AutoVideo
              src={project.imageUrl}
              alt={project.title}
              width={390}
              height={640}
              sizes="(max-width: 640px) 90vw, 390px"
              priority={true}
              poster={project.videoPoster || '/images/projects/gamification-demo-poster.jpg'}
              fallbackImage={project.videoFallback || '/images/projects/gamification-financial-literacy.gif'}
            />
          </div>
        )
      ) : (
        isMobile ? (
          <PerformanceOptimizedImage
            src={project.imageUrl}
            alt={project.title}
            width={450}
            height={280}
            sizes="(max-width: 768px) 90vw, 450px"
            quality={60}
          />
        ) : (
          <div className="max-w-2xl mx-auto">
            <PerformanceOptimizedImage
              src={project.imageUrl}
              alt={project.title}
              width={800}
              height={500}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              quality={60}
            />
          </div>
        )
      )}
    </div>
  );
}
