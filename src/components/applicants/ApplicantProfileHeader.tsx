'use client';

import Image from 'next/image';
import { Award, Clock, ListChecks, Mail, Phone, UserRound } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { StatCard } from './StatCard';
import { CollaboratorAddedModal } from '@/components/modals/CollaboratorAddedModal';
import { useModal } from '@/hooks/useModal';
import type { Applicant } from '@/types';

export function ApplicantProfileHeader({ applicant }: { applicant: Applicant }) {
  const added = useModal();
  const pct = applicant.quizScore;
  return (
    <section className="card p-10">
      <div className="flex flex-wrap items-start justify-between gap-8">
        <div className="flex gap-6">
          <Image src={applicant.avatar} alt="" width={160} height={160} className="h-40 w-40 rounded-full border-4 border-[#EEE] object-cover" />
          <div>
            <h1 className="font-display text-[32px] text-black"><strong>{applicant.name.split(' ')[0]}</strong> {applicant.name.split(' ').slice(1).join(' ')}</h1>
            <ul className="mt-3 space-y-3 text-lg">
              <li className="flex items-center gap-3 text-primary"><UserRound className="h-5 w-5" /><span className="text-ink">{applicant.title}</span></li>
              <li className="flex items-center gap-3 text-primary"><Mail className="h-5 w-5" /><span className="text-ink">{applicant.email}</span></li>
              <li className="flex items-center gap-3 text-primary"><Phone className="h-5 w-5" /><span className="text-ink">{applicant.phone}</span></li>
            </ul>
          </div>
        </div>
        <div
          role="img" aria-label={`Score au quiz : ${pct}%`}
          className="flex h-[190px] w-[190px] items-center justify-center rounded-full"
          style={{ background: `conic-gradient(#0091E3 0 ${pct}%, #FBB916 ${pct}% 100%)` }}
        >
          <div className="flex h-[158px] w-[158px] flex-col items-center justify-center rounded-full bg-white">
            <span className="font-display text-4xl font-bold">{pct}%</span><span className="text-lg">quiz</span>
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap gap-4">
        <Button className="w-[270px]" onClick={added.show}>Accepter</Button>
        <Button variant="secondary" className="w-[270px]">Nouveau quiz</Button>
        <Button variant="outline" className="w-[270px]">Refuser</Button>
      </div>

      <div className="mt-8 grid gap-6 md:grid-cols-3 lg:max-w-[1030px]">
        <StatCard tone="green" value={applicant.stats.tasksDone} label="Tâches réalisées" icon={<ListChecks className="h-7 w-7" />} />
        <StatCard tone="yellow" value={applicant.stats.recommendations} label="Recommandations" icon={<Award className="h-7 w-7" />} />
        <StatCard tone="orange" value={applicant.stats.hoursWorked} label="Heures de travail" icon={<Clock className="h-7 w-7" />} />
      </div>

      <CollaboratorAddedModal open={added.open} onClose={added.hide} />
    </section>
  );
}
