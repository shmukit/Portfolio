const COLUMNS = [
  {
    name: 'What exists',
    items: [
      'Bangladesh (country)',
      'Ready-made garments (sector)',
      'Cut-make-trim (the sewing node)',
      'Knitted apparel (product family, with trade codes)',
      'Exporting factories (organizations)',
    ],
  },
  {
    name: 'How they link',
    items: [
      'The sector contains those nodes',
      'The node turns fabric into apparel',
      'A factory operates in that node',
      'The product can carry a trade code and a retail code',
      'The node lists sewing and merchandising as skills',
    ],
  },
  {
    name: 'What we can show',
    items: [
      'Customs lines for apparel trade codes',
      'Public lists of garment exporters',
      'Listed prices where a factory publishes them',
      'A missing fee stays empty',
      'A draft link goes live only after a person publishes',
    ],
  },
];

export default function RmgExampleVisual() {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <p className="mb-3 text-sm text-gray-600">
        Bangladesh garments, as a sketch. What exists, how it links, and the evidence sit in separate
        columns.
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {COLUMNS.map((column) => (
          <div key={column.name} className="rounded-lg border border-gray-200 bg-white p-3">
            <p className="mb-2 text-[10px] uppercase tracking-wide text-gray-400">{column.name}</p>
            <ul className="space-y-1.5 text-sm leading-5 text-gray-700">
              {column.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-gray-500">
        A sketch of what the map can already hold. It is not a complete factory recipe, and the graph
        has not inferred cause.
      </figcaption>
    </figure>
  );
}
