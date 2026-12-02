import type { Metadata } from 'next';
import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';

export const metadata: Metadata = { title: 'Déléguer une tâche' };

export default function DelegatePage() {
  return (
    <section className="page-container flex flex-col items-center pt-24 text-center">
      <h1 className="font-display text-[34px] font-extrabold text-ink">Déléguez vos tâches, restez productif</h1>
      <p className="mt-3 max-w-[680px] text-2xl leading-8 text-muted">
        Créez une offre, ajoutez vos tâches et trouvez le collaborateur qu’il vous faut.
      </p>
      <Button href={ROUTES.newOffer} className="mt-14 w-[401px] max-w-full">Créer une offre</Button>
      <Image src="/images/illustrations/hero-desk.png" alt="" width={700} height={600} className="mt-16 h-auto w-full max-w-[700px]" />
    </section>
  );
}
