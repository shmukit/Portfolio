import {
  ArrowDownIcon,
  ArrowUpIcon,
  CpuChipIcon,
  CubeIcon,
  GlobeAltIcon,
} from '@heroicons/react/24/outline';

function Tile({
  icon: Icon,
  label,
}: {
  icon: typeof GlobeAltIcon;
  label: string;
}) {
  return (
    <div className="flex min-w-0 items-center gap-2 rounded-lg border border-gray-200 bg-white px-2.5 py-2">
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

export default function HidalgoChainVisual() {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-3">
      <p className="mb-2 text-xs text-gray-500">
        Karbevska and Hidalgo: product links from regional trade
      </p>
      <div className="flex flex-col gap-2 md:flex-row md:items-center">
        <Tile icon={GlobeAltIcon} label="HS trade" />
        <Arrow />
        <div className="flex gap-1.5">
          <Tile icon={ArrowDownIcon} label="Backward" />
          <Tile icon={ArrowUpIcon} label="Forward" />
        </div>
        <Arrow />
        <Tile icon={CpuChipIcon} label="Machine learning" />
        <Arrow />
        <Tile icon={CubeIcon} label="Product links" />
      </div>
      <figcaption className="mt-2 text-[11px] text-gray-500">
        Source: Karbevska and Hidalgo. Nodes on this map are products.
      </figcaption>
    </figure>
  );
}
