import { notFound } from 'next/navigation';
import { Bookmark, Clock, UserRound } from 'lucide-react';
import Image from 'next/image';
import { ApiErrorMessage } from '@/components/ui/ApiErrorMessage';
import { BackLink } from '@/components/layout/BackLink';
import { Tag } from '@/components/ui/Tag';
import { ApiError } from '@/lib/api-client';
import { fetchOffer } from '@/features/offers/api';
import { formatBudget, formatDate } from '@/lib/utils';
import type { Offer } from '@/types';

export default async function CollaboratorOfferPage({ params }: { params: { offreId: string } }) {
  let offer: Offer | undefined;
  try {
    offer = await fetchOffer(params.offreId);
  } catch (error) {
    if (error instanceof ApiError) {
      return <div className="mx-auto max-w-[1140px]"><ApiErrorMessage error={error} /></div>;
    }
    throw error;
  }
  if (!offer) notFound();

  return (
    <div className="mx-auto max-w-[1140px]">
      <BackLink />
      <article className="card mt-8 p-8">
        <div className="flex gap-5">
          <Image src={offer.image ?? '/images/offers/offer-1.png'} alt="" width={98} height={87} className="h-[87px] w-[98px] rounded-lg object-cover" />
          <div>
            <h1 className="font-display text-lg font-bold">{offer.title}</h1>
            {offer.description && <p className="mt-2 max-w-[860px] text-[15px] leading-6 text-muted">{offer.description}</p>}
            {offer.city && <p className="mt-2 text-sm text-muted">Ville : {offer.city}</p>}
          </div>
        </div>
        <h2 className="mt-10 font-display text-sm font-bold">Compétences voulues</h2>
        {offer.skills?.length
          ? <ul className="mt-3 flex flex-wrap gap-2">{offer.skills.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>
          : <p className="mt-3 text-muted">Non renseignées par l’API.</p>}
        <dl className="mt-10 flex flex-wrap gap-12">
          <div><dt className="flex items-center gap-2 text-muted"><UserRound className="h-4 w-4 text-primary" />Délégueur de tâche</dt><dd className="ml-6 font-semibold">{offer.delegator ?? 'Non renseigné'}</dd></div>
          <div><dt className="flex items-center gap-2 text-muted"><Bookmark className="h-4 w-4 text-primary" />Budget</dt><dd className="ml-6 font-semibold">{formatBudget(offer.budget)}</dd></div>
          <div><dt className="flex items-center gap-2 text-muted"><Clock className="h-4 w-4 text-primary" />Deadline de tâche</dt><dd className="ml-6 font-semibold">{offer.deadline ? formatDate(offer.deadline) : 'Non précisée'}</dd></div>
        </dl>
        <p className="mt-10 text-sm text-muted">Les candidatures ne sont pas encore prises en charge par l’API.</p>
      </article>

      <section className="card mt-6 p-8">
        <h2 className="font-display text-xl font-bold text-navy">Avis et pièces jointes</h2>
        <p className="mt-3 text-muted">Ces informations ne sont pas encore fournies par l’API.</p>
      </section>
    </div>
  );
}
