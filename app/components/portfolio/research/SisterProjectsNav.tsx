import Link from 'next/link';
import { RESEARCH_PROGRAMME, SISTER_PROJECTS } from '../../../../lib/monchoResearch';

export default function SisterProjectsNav({ currentId }: { currentId: string }) {
  return (
    <aside className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <p className="text-sm leading-6 text-gray-700">{RESEARCH_PROGRAMME}</p>
      <p className="mt-3 text-[10px] uppercase tracking-wide text-gray-400">In this programme</p>
      <ul className="mt-2 flex flex-wrap gap-2">
        {SISTER_PROJECTS.map((item) => {
          const current = item.id === currentId;
          return (
            <li key={item.id}>
              {current ? (
                <span className="inline-flex items-center gap-1.5 rounded-full border border-gray-300 bg-white px-3 py-1 text-xs text-gray-900">
                  <span className="text-[10px] uppercase tracking-wide text-gray-400">{item.role}</span>
                  {item.title}
                </span>
              ) : (
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 rounded-full border border-gray-200 bg-white px-3 py-1 text-xs text-blue-700 hover:border-blue-200 hover:bg-blue-50"
                >
                  <span className="text-[10px] uppercase tracking-wide text-gray-400">{item.role}</span>
                  {item.title}
                </Link>
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}
