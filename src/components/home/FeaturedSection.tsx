import Image from 'next/image';
import { Check } from 'lucide-react';

const points = [
  'Trouvez des collaborateurs facilement',
  'Gagnez en expérience et en réflexe sur les tâches qui vous sont confiées',
  'Restez productif',
  'Économisez votre énergie et gagnez en finance comme vous voulez',
];

export function FeaturedSection() {
  return (
    <section className="grid items-center gap-10 md:grid-cols-2">
      {/* Le PNG contient déjà l'angle arrondi en bas à droite */}
      <Image
        src="/images/photos/man-celebrating.png"
        alt=""
        width={614}
        height={482}
        sizes="(min-width: 768px) 640px, 100vw"
        className="h-auto w-full"
      />
      <div className="md:pl-10">
        <h2 className="text-3xl font-bold leading-tight text-ink md:text-4xl">
          Faites partie des professionnels les plus sollicités
        </h2>
        <p className="mt-6 max-w-[430px] text-lg leading-6 text-muted">
          Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez
        </p>
        <ul className="mt-8 space-y-5">
          {points.map((p) => (
            <li key={p} className="flex items-start gap-3 text-base text-ink">
              <Check aria-hidden className="mt-0.5 h-6 w-6 shrink-0 text-success" strokeWidth={3} />
              {p}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}