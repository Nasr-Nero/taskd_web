import { notFound } from 'next/navigation';
import { Bookmark, Clock, UserRound } from 'lucide-react';
import Image from 'next/image';
import { AttachmentList } from '@/components/offers/AttachmentList';
import { ApplyButton } from '@/components/offers/ApplyButton';
import { ReviewList } from '@/components/applicants/ReviewList';
import { BackLink } from '@/components/layout/BackLink';
import { Tag } from '@/components/ui/Tag';
import { fetchOffer } from '@/features/offers/api';
import { reviewsMock } from '@/lib/mock-data';
import { formatBudget, formatDate } from '@/lib/utils';

const attachments = [
  { id: '1', name: 'Fichier_de_l’avenir.jpg' },
  { id: '2', name: 'affiche_moi.jpg' },
  { id: '3', name: 'project_brief.jpg' },
];

export default async function CollaboratorOfferPage({ params }: { params: { offreId: string } }) {
  const offer = await fetchOffer(params.offreId);
  if (!offer) notFound();

  return (
    <div className="mx-auto max-w-[1140px]">
      <BackLink />
      <article className="card mt-8 p-8">
        <div className="flex gap-5">
          <Image src={offer.image} alt="" width={98} height={87} className="h-[87px] w-[98px] rounded-lg object-cover" />
          <div>
            <h1 className="font-display text-lg font-bold">{offer.title}</h1>
            <p className="mt-2 max-w-[860px] text-[15px] leading-6 text-muted">{offer.description}</p>
          </div>
        </div>
        <h2 className="mt-10 font-display text-sm font-bold">Compétences voulues</h2>
        <ul className="mt-3 flex flex-wrap gap-2">{offer.skills.map((s) => <li key={s}><Tag>{s}</Tag></li>)}</ul>
        <dl className="mt-10 flex flex-wrap gap-12">
          <div><dt className="flex items-center gap-2 text-muted"><UserRound className="h-4 w-4 text-primary" />Délégueur de tâche</dt><dd className="ml-6 font-semibold">{offer.delegator}</dd></div>
          <div><dt className="flex items-center gap-2 text-muted"><Bookmark className="h-4 w-4 text-primary" />Budget</dt><dd className="ml-6 font-semibold">{formatBudget(offer.budget)}</dd></div>
          <div><dt className="flex items-center gap-2 text-muted"><Clock className="h-4 w-4 text-primary" />Deadline de tâche</dt><dd className="ml-6 font-semibold">{formatDate(offer.deadline)}</dd></div>
        </dl>
        <ApplyButton offerId={offer.id} className="mt-10 w-[180px]" />
      </article>

      <div className="mt-6 grid items-start gap-6 lg:grid-cols-[1.3fr_1fr]">
        <ReviewList title="Notes et avis de collaboration" reviews={reviewsMock} total={54} average={4} />
        <section className="card p-10">
          <h2 className="border-b border-line pb-5 font-display text-2xl font-bold text-navy">Pièces jointes</h2>
          <div className="mt-8"><AttachmentList items={attachments} /></div>
        </section>
      </div>
    </div>
  );
}
