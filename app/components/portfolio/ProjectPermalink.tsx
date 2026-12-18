"use client";

import Link from "next/link";
import { ArrowTopRightOnSquareIcon } from "@heroicons/react/24/solid";
import { Project } from "../../../types/project";
import { generateSlug } from "../../../lib/projectSlug";

export default function ProjectPermalink({
  project,
}: {
  project: Project;
  theme?: string;
}) {
  const href = `/project/${generateSlug(project.title)}`;

  return (
    <Link
      href={href}
      className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border border-teal-200 bg-teal-50 px-4 py-2.5 text-sm font-semibold text-teal-800 transition-colors hover:border-teal-300 hover:bg-teal-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-400"
    >
      <ArrowTopRightOnSquareIcon className="h-4 w-4" aria-hidden="true" />
      Project page
    </Link>
  );
}
