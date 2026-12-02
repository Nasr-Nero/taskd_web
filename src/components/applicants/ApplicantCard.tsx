import Image from 'next/image';
import { Star, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { ProgressCircle } from '@/components/ui/ProgressCircle';
import type { Applicant } from '@/types';

export function ApplicantCard({ applicant, href }: { applicant: Applicant; href: string }) {
  return (
    <article className="card flex gap-6 p-[30px]">
      <Image src={applicant.avatar} alt="" width={92} height={82} className="h-[82px] w-[92px] shrink-0 rounded-lg object-cover" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-lg font-bold text-black">{applicant.name}</h3>
          <ProgressCircle value={applicant.quizScore} />
        </div>
        <p className="mt-2 flex items-center gap-2 text-base"><UserRound className="h-4 w-4" />{applicant.title}</p>
        <p className="mt-2 flex items-center gap-2 text-base">
          <Star className="h-4 w-4 fill-gold text-gold" />
          <span className="rounded bg-[#FFF4D6] px-2 font-semibold">{applicant.rating.toFixed(1)}</span>
          <span className="text-muted">({applicant.reviewCount} avis)</span>
        </p>
        <p className="mt-5 line-clamp-4 text-[15px] leading-6 text-muted">{applicant.bio}</p>
        <Button href={href} variant="outline" full className="mt-6">Voir plus</Button>
      </div>
    </article>
  );
}
