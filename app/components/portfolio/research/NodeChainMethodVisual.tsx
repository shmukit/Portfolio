import {
  ArrowDownIcon,
  ArrowUpIcon,
  BuildingOffice2Icon,
  CheckBadgeIcon,
  Cog6ToothIcon,
  CubeIcon,
  CurrencyDollarIcon,
  SparklesIcon,
  Squares2X2Icon,
  WrenchScrewdriverIcon,
} from '@heroicons/react/24/outline';

function Tile({
  icon: Icon,
  label,
}: {
  icon: typeof SparklesIcon;
  label: string;
}) {
  return (
    <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-2.5 py-2">
      <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-teal-50 text-teal-800">
        <Icon className="h-4 w-4" aria-hidden />
      </span>
      <p className="whitespace-nowrap text-xs font-medium text-gray-900">{label}</p>
    </div>
  );
}

function Arrow() {
  return (
    <span className="hidden shrink-0 text-gray-300 md:inline" aria-hidden>
      →
    </span>
  );
}

const MAPPED = [
  { icon: BuildingOffice2Icon, label: 'Organizations' },
  { icon: CubeIcon, label: 'I/O products' },
  { icon: WrenchScrewdriverIcon, label: 'Activities' },
  { icon: CurrencyDollarIcon, label: 'Value' },
];

export default function NodeChainMethodVisual() {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-3">
      <p className="mb-2 text-xs text-gray-500">
        This project: define the chains and nodes, then map evidence onto them
      </p>

      <div className="rounded-lg border border-gray-200 bg-white/70 p-2.5">
        <p className="mb-2 text-[10px] uppercase tracking-wide text-teal-700">
          Stage 1 · Define
        </p>
        <div className="flex flex-col gap-2 md:flex-row md:items-center">
          <Tile icon={SparklesIcon} label="Agents / LLM" />
          <Arrow />
          <Tile icon={CheckBadgeIcon} label="HITL approve" />
          <Arrow />
          <Tile icon={Squares2X2Icon} label="Chains and nodes" />
        </div>
      </div>

      <div className="my-2 flex items-center justify-center gap-6">
        <div className="flex items-center gap-1 text-teal-800">
          <ArrowDownIcon className="h-4 w-4" aria-hidden />
          <span className="text-[11px] text-gray-600">Nodes to map</span>
        </div>
        <div className="flex items-center gap-1 text-teal-800">
          <ArrowUpIcon className="h-4 w-4" aria-hidden />
          <span className="text-[11px] text-gray-600">Findings refine nodes</span>
        </div>
      </div>

      <div className="rounded-lg border border-gray-200 bg-white/70 p-2.5">
        <p className="mb-2 text-[10px] uppercase tracking-wide text-teal-700">
          Stage 2 · Map
        </p>
        <div className="flex justify-center">
          <Tile icon={Cog6ToothIcon} label="Algorithms" />
        </div>
        <div className="mt-1 grid grid-cols-2 gap-1.5 sm:grid-cols-4">
          {MAPPED.map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1">
              <ArrowDownIcon className="h-3.5 w-3.5 text-gray-300" aria-hidden />
              <div className="flex w-full items-center justify-center gap-1.5 rounded-md border border-gray-200 bg-white px-2 py-1.5">
                <item.icon className="h-3.5 w-3.5 shrink-0 text-teal-800" aria-hidden />
                <span className="text-[11px] font-medium text-gray-800">{item.label}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <figcaption className="mt-2 text-[11px] text-gray-500">
        A node is an economic transformative activity. A person publishes. Value appears when a
        published size exists.
      </figcaption>
    </figure>
  );
}
