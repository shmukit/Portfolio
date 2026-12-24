const STEPS = [
  { label: 'Product', value: 'Potatoes from the farm' },
  { label: 'The node', value: 'Wash, cut, freeze' },
  { label: 'Output', value: 'Frozen fries' },
  { label: 'Next node', value: 'Food service / retail' },
];

export default function ChainTransformationVisual() {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <p className="mb-3 text-sm text-gray-600">
        One potato processing node. This box shows the processing activity.
      </p>
      <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
        {STEPS.map((step, index) => (
          <div key={step.label} className="flex flex-1 items-stretch gap-2">
            <div className="min-w-0 flex-1 rounded-lg border border-gray-200 bg-white p-3">
              <p className="mb-1 text-[10px] uppercase tracking-wide text-gray-400">{step.label}</p>
              <p className="text-sm font-medium text-gray-900">{step.value}</p>
            </div>
            {index < STEPS.length - 1 ? (
              <div className="hidden shrink-0 items-center text-sm text-gray-400 sm:flex" aria-hidden>
                →
              </div>
            ) : null}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-gray-500">
        Product, then the node, then the output, then the next node. A proposed link does not describe
        the factory recipe, and a missing node stays empty.
      </figcaption>
    </figure>
  );
}
