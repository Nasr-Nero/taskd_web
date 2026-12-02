import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';

export function ChallengeBand() {
  return (
    <section className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-primary bg-primary-soft/60 px-8 py-10 md:flex-row md:items-center md:px-[75px]">
      <h2 className="max-w-[480px] text-2xl font-bold leading-snug text-ink">
        Relevez les défis et surpassez-vous en compétences
      </h2>
      <Button href={ROUTES.searchTask} size="sm" className="w-full max-w-[387px] shadow-lg shadow-primary/30">
        Trouver une tâche
      </Button>
    </section>
  );
}