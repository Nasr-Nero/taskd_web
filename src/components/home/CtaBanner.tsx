import Image from 'next/image';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';

export function CtaBanner() {
  return (
    <section className="relative flex min-h-[300px] items-center overflow-hidden rounded-2xl md:min-h-[400px]">
      <Image src="/images/photos/keyboard-hands.png" alt="" fill sizes="(min-width: 1290px) 1290px, 100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-black via-[#02213F]/85 to-[#0A5CA8]/60" />

      <div className="relative z-10 max-w-[640px] px-8 py-12 text-white md:px-[75px]">
        <h2 className="text-3xl font-bold leading-[1.2] md:text-[44px]">
          Donnez des tâches et gagnez en temps et en productivité
        </h2>
        <Button href={ROUTES.delegate} size="sm" className="mt-8 w-full max-w-[387px]">Déléguer une tâche</Button>
      </div>
    </section>
  );
}