import Image from 'next/image';
import Link from 'next/link';
import { Bookmark, Briefcase, Clock, MessageSquare, UserRound } from 'lucide-react';
import { Tag } from '@/components/ui/Tag';
import { Button } from '@/components/ui/Button';
import { ApplyButton } from './ApplyButton';
import { ROUTES } from '@/lib/constants';
import { formatBudget, formatDate, pad2 } from '@/lib/utils';
import type { Offer } from '@/types';

type Props = { offer: Offer; variant: 'owner' | 'browse' };

export function OfferCard({ offer, variant }: Props) {
  const href = variant === 'owner' ? ROUTES.delegueur.offer(offer.id) : ROUTES.collaborateur.offer(offer.id);
  return (
    <article className="card flex flex-col gap-6 p-[30px] md:flex-row md:justify-between">
      <div className="flex gap-5">
        <Image src={offer.image ?? '/images/offers/offer-1.png'} alt="" width={98} height={87} className="h-[87px] w-[98px] shrink-0 rounded-lg object-cover" />
        <div className="min-w-0">
          <h2 className="font-display text-lg font-bold text-black">{offer.title}</h2>
          {offer.description && <p className="mt-2 line-clamp-4 max-w-[540px] text-[15px] leading-6 text-muted">{offer.description}</p>}
          {offer.city && <p className="mt-2 text-sm text-muted">Ville : {offer.city}</p>}
          {offer.skills && offer.skills.length > 0 && (
            <ul className="mt-5 flex flex-wrap gap-2">
              {offer.skills.map((s) => <li key={s}><Tag>{s}</Tag></li>)}
            </ul>
          )}
          {variant === 'browse' && (
            <div className="mt-6 flex gap-3">
              <Button href={href} variant="outline" className="w-[180px]">Voir plus</Button>
              <ApplyButton className="w-[180px]" offerId={offer.id} initialRate={offer.budget.max} />
            </div>
          )}
        </div>
      </div>

      <dl className="flex shrink-0 flex-col gap-5 md:w-[260px]">
        <div className="flex items-start justify-between">
          <dt className="sr-only">Budget</dt>
          <dd className="flex items-center gap-2 font-display text-xl font-bold text-ink"><Bookmark className="h-4 w-4" />{formatBudget(offer.budget)}</dd>
          {variant === 'owner' && (
            <Link href={href} aria-label="Ouvrir l’offre" className="text-ink"><MessageSquare className="h-6 w-6" /></Link>
          )}
        </div>
        <div>
          <dt className="flex items-center gap-2 text-base text-muted"><Clock className="h-4 w-4" />Deadline de tâche</dt>
          <dd className="ml-6 font-semibold">{offer.deadline ? formatDate(offer.deadline) : 'Non précisée'}</dd>
        </div>
        {variant === 'owner' ? (
          <div>
            <dt className="flex items-center gap-2 text-base text-success"><Briefcase className="h-4 w-4" />tâches disponibles :</dt>
            <dd className="ml-6 font-semibold">{offer.tasks ? pad2(offer.tasks.length) : 'Non renseigné'}</dd>
          </div>
        ) : (
          <div>
            <dt className="flex items-center gap-2 text-base text-muted"><UserRound className="h-4 w-4" />Délégueur de tâche</dt>
            <dd className="ml-6 font-semibold">{offer.delegator ?? 'Non renseigné'}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}
