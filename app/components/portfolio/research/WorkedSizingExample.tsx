const ROWS = [
  {
    label: 'What is being counted',
    value:
      'Farm-gate sales of potato in Bangladesh: the value of the crop leaving farms in a named year. Not what households spend, and not processor revenue.',
  },
  {
    label: 'Formula',
    value:
      'Harvest volume (sourced, in tonnes) × farm-gate unit price (sourced, same product, place, and year). That product is calculated. It is not a yearbook line unless a source already printed that total.',
  },
  {
    label: 'Where the numbers come from',
    value:
      'Official agricultural statistics or yearbooks for volume. A sourced farm price from the same statistical system, or a named operator schedule. Customs is a different boundary (import value) and is not substituted in.',
  },
  {
    label: 'Assumptions',
    value:
      'Volume and price refer to the same product definition and geography. The price is the farm price, not wholesale or retail. Units have been aligned before multiplication.',
  },
  {
    label: 'Limits',
    value:
      'If the sourced price is missing, there is no size yet. Farm sales are not household spend. Adding farm, factory, and shop readings would count the same potatoes more than once.',
  },
  {
    label: 'Draft vs published',
    value:
      'A working estimate stays labeled as a draft. It becomes a published size card only after a Moncho analyst reviews scope, method, inputs, sources, and limits. Coverage counts are not a confidence interval.',
  },
];

export default function WorkedSizingExample() {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <p className="mb-3 text-sm text-gray-600">
        A method illustration, not a published dollar. No volume or price is invented here.
      </p>
      <dl className="space-y-3">
        {ROWS.map((row) => (
          <div key={row.label} className="rounded-lg border border-gray-200 bg-white p-3">
            <dt className="text-[11px] uppercase tracking-wide text-gray-400">{row.label}</dt>
            <dd className="mt-1 text-sm leading-6 text-gray-800">{row.value}</dd>
          </div>
        ))}
      </dl>
      <figcaption className="mt-3 text-sm text-gray-500">
        Different boundaries produce different sizes. They should not be combined into one headline
        without a defensible accounting reason.
      </figcaption>
    </figure>
  );
}
