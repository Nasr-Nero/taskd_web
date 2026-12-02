import { notFound } from 'next/navigation';
import { Bookmark, Briefcase, Clock, MessageSquare } from 'lucide-react';
import Image from 'next/image';
import { OfferTasks } from '@/components/offers/OfferTasks';
import { OfferSearch } from '@/components/offers/OfferSearch';
import { Button } from '@/components/ui/Button';
import { Tag } from '@/components/ui/Tag';
import { fetchOffer } from '@/features/offers/api';
import { ROUTES } from '@/lib/constants';
import { formatBudget, formatDate, pad2 } from '@/lib/utils';

export default async function OfferDetailPage({ params }: { params: { offreId: string } }) {
  const offer = await fetchOffer(params.offreId);
  if (!offer) notFound();

  return (
    <div className="mx-auto max-w-[1140px]">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <OfferSearch />
        <Button href={ROUTES.newTask.info} size="sm" className="w-[221px]">Ajouter une tâche</Button>
      </div>

      <article className="card mt-10 flex flex-wrap justify-between gap-8 p-10">
        <div className="flex gap-5">
          <Image src={offer.image} alt="" width={98} height={87} className="h-[87px] w-[98px] rounded-lg object-cover" />
          <div className="max-w-[540px]">
            <h1 className="font-display text-lg font-bold">{offer.title}</h1>
            <p className="mt-2 text-[15px] leading-6 text-muted">{offer.description}</p>
            <dl className="mt-8 flex gap-10">
              <div><dt className="flex items-center gap-2 text-muted"><Clock className="h-4 w-4" />Deadline de la tâche</dt><dd className="ml-6 font-semibold">{formatDate(offer.deadline)}</dd></div>
              <div><dt className="flex items-center gap-2 text-success"><Briefcase className="h-4 w-4" />tâches disponibles :</dt><dd className="ml-6 font-semibold">{pad2(offer.tasks.length)}</dd></div>
            </dl>
          </div>
        </div>
        <div className="max-w-[340px]">
          <p className="flex items-center gap-2 font-display text-2xl font-bold"><Bookmark className="h-5 w-5" />{formatBudget(offer.budget)}<MessageSquare className="ml-6 h-6 w-6" /></p>
          <ul className="mt-6 flex flex-wrap gap-2">{offer.skills.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>
        </div>
      </article>

      <div className="mt-14"><OfferTasks offer={offer} /></div>
    </div>
  );
}
