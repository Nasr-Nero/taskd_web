import { Button } from '@/components/ui/Button';
import type { Experience } from '@/types';

function Timeline({ title, items }: { title: string; items: Experience[] }) {
  return (
    <section className="mt-8">
      <h3 className="font-display text-lg font-bold text-primary">{title}</h3>
      <ul className="mt-5 space-y-8 border-l border-ink pl-5">
        {items.map((e) => (
          <li key={e.id}>
            <p className="font-display font-bold text-black">{e.company}</p>
            <p className="mt-1 text-sm">{e.position}</p>
            <p className="mt-1 text-sm text-muted">{e.period}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Portfolio({ experiences, education }: { experiences: Experience[]; education: Experience[] }) {
  return (
    <section className="card p-10">
      <header className="flex items-center justify-between border-b border-line pb-5">
        <h2 className="font-display text-2xl font-bold text-navy">Portfolio</h2>
        <Button variant="outline" size="sm" className="w-[190px]">Télécharger CV</Button>
      </header>
      <div className="max-h-[720px] overflow-y-auto pr-3">
        <Timeline title="EXPÉRIENCES PROFESSIONNELLES" items={experiences} />
        <Timeline title="FORMATION ACADÉMIQUE" items={education} />
      </div>
    </section>
  );
}
