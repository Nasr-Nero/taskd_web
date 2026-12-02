import Image from 'next/image';

/** Carte à deux colonnes : visuel bleu à gauche, formulaire à droite. */
export function SplitCard({ image, children }: { image: string; children: React.ReactNode }) {
  return (
    <div className="card grid overflow-hidden md:grid-cols-[45%_55%]">
      <div className="relative hidden min-h-[729px] bg-gradient-to-b from-[#47B8FF] to-primary md:block">
        <Image src={image} alt="" fill priority className="object-contain object-bottom" sizes="45vw" />
      </div>
      <div className="px-8 py-12 md:px-[95px]">{children}</div>
    </div>
  );
}
