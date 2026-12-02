import Image from 'next/image';
import { Check, KeyRound, Zap } from 'lucide-react';

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Adipiscing at convallis justo, pellentesque aliquet.';

const benefits = [
  { icon: Check, color: 'bg-[#EF4B3C] text-white', title: 'Qualité de travail', text: LOREM },
  { icon: Zap, color: 'bg-[#FFD400] text-white', title: 'Optimiser vos tâches', text: LOREM },
  { icon: KeyRound, color: 'bg-success text-white', title: 'Transaction sécurisée', text: LOREM },
];

export function BenefitsSection() {
  return (
    <section className="grid items-center gap-10 md:grid-cols-2">
      <div className="rounded-2xl bg-gradient-to-b from-[#F1F8FE] to-white p-8 md:p-12">
        <h2 className="max-w-[420px] text-3xl font-bold leading-tight text-ink">
          Pourquoi TaskD vous sera-t-il bénéfique ?
        </h2>
        <ul className="mt-12 space-y-10">
          {benefits.map(({ icon: Icon, color, title, text }) => (
            <li key={title} className="flex gap-5">
              <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${color}`}>
                <Icon className="h-5 w-5" strokeWidth={3} />
              </span>
              <div>
                <h3 className="font-display text-xl font-bold text-ink">{title}</h3>
                <p className="mt-2 max-w-[400px] text-sm leading-5 text-muted">{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <Image
        src="/images/illustrations/armchair.png"
        alt=""
        width={520}
        height={519}
        sizes="(min-width: 768px) 520px, 90vw"
        className="mx-auto h-auto w-full max-w-[520px]"
      />
    </section>
  );
}