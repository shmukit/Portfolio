"use client";

type Node = {
  activity: string;
  input: string;
  output: string;
  capabilities: string[];
  value: string;
};

const NODES: Node[] = [
  {
    activity: "Grow",
    input: "seed, land",
    output: "potatoes",
    capabilities: ["agronomy", "cultivation"],
    value: "farm sales",
  },
  {
    activity: "Transform",
    input: "potatoes",
    output: "frozen, chips",
    capabilities: ["processing", "cold chain"],
    value: "factory sales",
  },
  {
    activity: "Sell",
    input: "packed product",
    output: "retail",
    capabilities: ["wholesale", "distribution"],
    value: "household spend",
  },
];

const tagClass = "text-[10px] leading-tight px-1.5 py-0.5 rounded border whitespace-nowrap";

function NodeCard({ node }: { node: Node }) {
  return (
    <div className="flex-1 min-w-[9.5rem] rounded-lg border border-gray-200 bg-white p-3">
      <p className="text-[10px] uppercase tracking-wide text-gray-400 mb-1">Node</p>
      <p className="text-sm font-medium text-gray-900 mb-2">{node.activity}</p>
      <div className="flex flex-col gap-1">
        <div className="flex flex-nowrap gap-1 overflow-x-auto">
          <span className={`${tagClass} bg-sky-50 text-sky-800 border-sky-200`}>
            in: {node.input}
          </span>
          <span className={`${tagClass} bg-emerald-50 text-emerald-800 border-emerald-200`}>
            out: {node.output}
          </span>
        </div>
        <div>
          <span className={`${tagClass} bg-violet-50 text-violet-800 border-violet-200`}>
            skills: {node.capabilities.join(", ")}
          </span>
        </div>
        <div>
          <span className={`${tagClass} bg-rose-50 text-rose-800 border-rose-200`}>
            $ {node.value}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function ValueChainNodeVisual() {
  return (
    <figure className="mb-6">
      <div className="rounded-xl border border-gray-200 bg-gray-50 p-4">
        <p className="text-xs text-gray-500 mb-3">
          Example: potato chain. Each box is one node: grow, process, or sell.
        </p>
        <div className="flex flex-col sm:flex-row items-stretch gap-2">
          {NODES.map((node, index) => (
            <div key={node.activity} className="flex flex-1 items-stretch gap-2 min-w-0">
              <NodeCard node={node} />
              {index < NODES.length - 1 ? (
                <div
                  className="hidden sm:flex items-center text-gray-400 text-sm shrink-0"
                  aria-hidden
                >
                  →
                </div>
              ) : null}
            </div>
          ))}
        </div>
        <p className="mt-3 text-[11px] text-gray-500">
          Products can carry a customs code (HS), a retail catalog code (GPC/GS1), or another code.
        </p>
      </div>
      <figcaption className="mt-2 text-xs text-gray-500">
        Each node records what goes in, what comes out, the skills needed, and the money flow at that
        node.
      </figcaption>
    </figure>
  );
}
