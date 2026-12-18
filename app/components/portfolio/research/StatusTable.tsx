type Row = {
  implemented: string;
  experimental: string;
  open: string;
};

export default function StatusTable({ rows }: { rows: Row[] }) {
  return (
    <div className="overflow-x-auto rounded-xl border border-gray-200">
      <table className="w-full min-w-[36rem] text-left text-sm">
        <thead className="bg-gray-50 text-[11px] uppercase tracking-wide text-gray-500">
          <tr>
            <th className="px-3 py-2 font-medium">Built</th>
            <th className="px-3 py-2 font-medium">In trial</th>
            <th className="px-3 py-2 font-medium">Not solved</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100 bg-white text-gray-700">
          {rows.map((row) => (
            <tr key={row.implemented}>
              <td className="px-3 py-2.5 align-top leading-6">{row.implemented}</td>
              <td className="px-3 py-2.5 align-top leading-6">{row.experimental}</td>
              <td className="px-3 py-2.5 align-top leading-6">{row.open}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
