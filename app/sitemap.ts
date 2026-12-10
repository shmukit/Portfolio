import { MetadataRoute } from 'next';
import { getProjects } from '../lib/getProjects';
import { generateSlug } from '../lib/projectSlug';
import { deepDiveProjects, invitationProjects } from './data/resources';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://www.mukit.xyz';
  const projects = await getProjects();
  const allProjects = [...projects, ...deepDiveProjects, ...invitationProjects];

  const projectEntries: MetadataRoute.Sitemap = allProjects.map((project) => ({
    url: `${baseUrl}/project/${generateSlug(project.title)}`,
    lastModified: project.updatedAt ? new Date(project.updatedAt) : new Date(),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [
    {
      url: baseUrl,
      lastModified: new Date(),
      changeFrequency: 'weekly',
      priority: 1,
    },
    ...projectEntries,
  ];
}
