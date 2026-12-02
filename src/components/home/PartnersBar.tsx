import Image from 'next/image';

const partners = [
  { name: 'Sème City', src: '/images/partners/seme-city.png' },
  { name: 'Google', src: '/images/partners/google.png' },
  { name: 'Amazon', src: '/images/partners/amazon.png' },
  { name: 'MTN', src: '/images/partners/mtn.png' },
  { name: 'Ministère de l’Enseignement supérieur et de la Recherche scientifique', src: '/images/partners/ministere.png' },
];

export function PartnersBar() {
  return (
    <section aria-label="Partenaires" className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
      <p className="text-sm font-medium text-ink">Accompagné par</p>
      {partners.map((p) => (
        <Image key={p.name} src={p.src} alt={p.name} width={150} height={40} className="h-10 w-auto object-contain" />
      ))}
    </section>
  );
}