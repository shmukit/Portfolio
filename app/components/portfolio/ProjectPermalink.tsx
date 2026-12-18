"use client";

import Link from "next/link";
import { Project } from "../../../types/project";
import { generateSlug } from "../../../lib/projectSlug";

export default function ProjectPermalink({
  project,
  theme,
}: {
  project: Project;
  theme: string;
}) {
  const href = `/project/${generateSlug(project.title)}`;

  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 text-sm font-medium ${
        theme === "dark" ? "text-blue-400 hover:text-blue-300" : "text-blue-600 hover:text-blue-700"
      }`}
    >
      Open project page
      <span aria-hidden="true">↗</span>
    </Link>
  );
}
