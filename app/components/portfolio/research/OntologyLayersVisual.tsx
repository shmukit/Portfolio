const LAYERS = [
  {
    name: 'Kinds of things',
    items: [
      'What can exist (country, firm, product, chain)',
      'What links are allowed (contains, supplies, exports)',
      'How product codes map across systems',
      'Shared definitions across countries',
    ],
  },
  {
    name: 'The actual map',
    items: [
      'Countries, sectors, firms, products',
      'Codes, prices, trade',
      'Nodes in the chain, and the chains themselves',
      'Named skills on those nodes',
    ],
  },
  {
    name: 'The evidence',
    items: [
      'Source documents and URLs',
      'Facts extracted from those sources',
      'Dates and where the fact was printed',
      'Whether a person has published it',
    ],
  },
];

export default function OntologyLayersVisual() {
  return (
    <figure className="rounded-xl border border-gray-200 bg-gray-50 p-4">
      <p className="mb-3 text-sm text-gray-600">
        Three layers of the same map. Sizing, chain maps, and Sherpa all read it.
      </p>
      <div className="grid gap-3 md:grid-cols-3">
        {LAYERS.map((layer) => (
          <div key={layer.name} className="rounded-lg border border-gray-200 bg-white p-3">
            <p className="mb-2 text-[10px] uppercase tracking-wide text-teal-700">{layer.name}</p>
            <ul className="space-y-1.5 text-sm leading-5 text-gray-700">
              {layer.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <figcaption className="mt-3 text-sm text-gray-500">
        Skills we can name sit on chain nodes. Know-how, the harder economic-complexity idea, is not
        stored as its own record yet.
      </figcaption>
    </figure>
  );
}
