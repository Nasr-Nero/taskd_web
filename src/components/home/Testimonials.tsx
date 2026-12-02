'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';
import Image from 'next/image';
import { useEffect, useState } from 'react';

const TEXT = 'Recevez des tâches rapides à réaliser et gagnez en ressources financières autant que vous voulez';

const items = [
  { name: 'Marc Tayson', role: 'Ingénieur en informatique', photo: '/images/photos/marc-tayson.png', text: TEXT },
  { name: 'Ella TOKO', role: 'Gestionnaire d’entreprises', photo: '/images/photos/ella-toko.png', text: TEXT },
];

export function Testimonials() {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(2);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setVisible(mq.matches ? 2 : 1);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const max = Math.max(0, items.length - visible);
  const current = Math.min(index, max);

  return (
    <section aria-labelledby="testimonials-title">
      <div className="flex items-center justify-between">
        <h2 id="testimonials-title" className="text-3xl font-bold text-ink">Nos utilisateurs disent</h2>
        <div className="flex gap-3">
          <button
            onClick={() => setIndex(Math.max(0, current - 1))}
            disabled={current === 0}
            aria-label="Témoignage précédent"
            className="rounded-md border border-ink p-0.5 disabled:opacity-30"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            onClick={() => setIndex(Math.min(max, current + 1))}
            disabled={current >= max}
            aria-label="Témoignage suivant"
            className="rounded-md border border-ink p-0.5 disabled:opacity-30"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      <div className="mt-8 overflow-hidden">
        <ul
          className="flex gap-6 transition-transform duration-300 [--step:calc(100%_+_24px)] md:[--step:calc(50%_+_12px)]"
          style={{ transform: `translateX(calc(var(--step) * -${current}))` }}
        >
          {items.map((t) => (
            <li
              key={t.name}
              className="flex flex-[0_0_100%] items-center gap-6 rounded-2xl bg-[#F2F2F2] p-3 md:flex-[0_0_calc(50%_-_12px)]"
            >
              <Image src={t.photo} alt={`Photo de ${t.name}`} width={160} height={140} className="h-[140px] w-[160px] shrink-0 rounded-xl object-cover" />
              <div>
                <h3 className="font-display text-xl font-bold text-ink">{t.name}</h3>
                <p className="mt-1 text-base text-ink">{t.role}</p>
                <p className="mt-4 text-sm leading-5 text-muted">{t.text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}