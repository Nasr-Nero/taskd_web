import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';

export function HeroBanner() {
  return (
    <section className="relative flex min-h-[420px] items-center overflow-hidden rounded-2xl md:min-h-[617px]">
      <Image
        src="/images/photos/office-woman-wide.png"
        alt=""
        fill
        priority
        sizes="(min-width: 1290px) 1290px, 100vw"
        className="object-cover object-right"
      />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-navy/80 via-navy/40 to-transparent" />

      <div className="relative z-10 max-w-[640px] px-8 py-12 text-white md:px-[75px]">
        <h1 className="text-4xl font-extrabold leading-[1.15] md:text-[56px]">
          Déléguez facilement les tâches n’importe quand et n’importe où
        </h1>
        <p className="mt-4 text-xl md:text-[22px]">Soyez moins acculés par vos tâches !</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={ROUTES.delegate} size="sm" className="w-[192px]">Déléguer une tâche</Button>
          <Button
            href={ROUTES.searchTask}
            variant="outline"
            size="sm"
            className="w-[192px] border-white bg-transparent text-white hover:bg-white/10"
          >
            Trouver une tâche
          </Button>
        </div>
      </div>
    </section>
  );
}