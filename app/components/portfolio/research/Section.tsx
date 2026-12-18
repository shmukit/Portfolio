import type { ReactNode } from 'react';

export default function Section({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="space-y-3">
      <h2 className="text-xl font-semibold text-gray-900">{title}</h2>
      <div className="space-y-4 text-base leading-7 text-gray-700">{children}</div>
    </section>
  );
}
