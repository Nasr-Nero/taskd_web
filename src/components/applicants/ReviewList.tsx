import Image from 'next/image';
import { Star } from 'lucide-react';
import { Rating } from '@/components/ui/Rating';
import type { Review } from '@/types';

type Props = { reviews: Review[]; title: string; total: number; average: number };

export function ReviewList({ reviews, title, total, average }: Props) {
  return (
    <section className="card p-10">
      <header className="flex flex-wrap items-center gap-3 border-b border-line pb-5">
        <h2 className="font-display text-2xl font-bold text-navy">{title}</h2>
        <span className="text-sm text-muted">({total} avis)</span>
        <Star className="h-4 w-4 fill-gold text-gold" />
        <span className="rounded bg-[#FFF4D6] px-2 text-sm font-semibold">{average.toFixed(1)}</span>
      </header>
      <ul className="mt-5 max-h-[560px] space-y-6 overflow-y-auto pr-3">
        {reviews.map((r) => (
          <li key={r.id} className="flex gap-4">
            <Image src={r.avatar ?? '/images/illustrations/woman.png'} alt="" width={46} height={46} className="h-[46px] w-[46px] rounded-full bg-line object-cover" />
            <div>
              <p className="font-display font-bold text-black">{r.author} <span className="ml-1 border-l border-ink pl-2 font-sans text-sm font-normal">{r.authorRole}</span></p>
              <div className="mt-1 flex items-center gap-3"><Rating value={r.rating} /><span className="text-[11px] text-muted">{r.date}</span></div>
              <p className="mt-3 text-sm leading-5 text-muted">{r.comment}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
