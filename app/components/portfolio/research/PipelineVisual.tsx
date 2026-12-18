export default function PipelineVisual({
  steps,
  caption,
}: {
  steps: string[];
  caption: string;
}) {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <div className="flex flex-wrap items-center gap-1.5">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center gap-1.5">
            <span className="rounded-full border border-teal-200 bg-teal-50 px-2.5 py-1 text-[11px] font-medium text-teal-900">
              {step}
            </span>
            {index < steps.length - 1 ? (
              <span className="text-gray-400" aria-hidden>
                →
              </span>
            ) : null}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-xs text-gray-500">{caption}</figcaption>
    </figure>
  );
}
