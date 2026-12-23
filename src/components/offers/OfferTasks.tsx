'use client';

import { Briefcase, Bookmark, Clock, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { ApplicantCard } from '@/components/applicants/ApplicantCard';
import { Tabs } from '@/components/ui/Tabs';
import { Tag } from '@/components/ui/Tag';
import { useApplicants } from '@/features/applicants/hooks';
import { ROUTES } from '@/lib/constants';
import { formatBudget, formatDate } from '@/lib/utils';
import type { Offer } from '@/types';

/** Onglets des tâches d'une offre + postulants de la tâche active. */
export function OfferTasks({ offer }: { offer: Offer }) {
  const tasks = offer.tasks ?? [];
  const [taskId, setTaskId] = useState(tasks[0]?.id);
  const task = tasks.find((t) => t.id === taskId);
  const { data: applicants = [] } = useApplicants(taskId ?? '', Boolean(taskId));

  if (!task) return <p className="text-muted">Les détails des tâches ne sont pas fournis par l’API des offres.</p>;

  return (
    <div>
      <Tabs
        value={task.id} onChange={setTaskId}
        items={tasks.map((t) => ({ id: t.id, label: t.title, icon: <Briefcase className="h-5 w-5" /> }))}
      />

      <article className="mt-6 rounded-2xl border border-primary bg-[#F9FCFF] p-8">
        <div className="flex flex-wrap justify-between gap-6">
          <div className="max-w-[640px]">
            <h2 className="font-display text-lg font-bold">{task.title}</h2>
            <p className="mt-2 text-[15px] leading-6 text-muted">{task.description}</p>
            <ul className="mt-5 flex flex-wrap gap-2">{task.skills.map((s) => <li key={s}><Tag variant="outline">{s}</Tag></li>)}</ul>
          </div>
          <dl className="space-y-5">
            <dd className="flex items-center gap-2 font-display text-xl font-bold"><Bookmark className="h-4 w-4" />{formatBudget(task.budget)}<MessageSquare className="ml-6 h-6 w-6" /></dd>
            <div><dt className="flex items-center gap-2 text-muted"><Clock className="h-4 w-4" />Deadline de tâche</dt><dd className="ml-6 font-semibold">{formatDate(task.deadline)}</dd></div>
          </dl>
        </div>
      </article>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {applicants.map((a, i) => (
          <ApplicantCard key={`${a.id}-${i}`} applicant={a} href={ROUTES.delegueur.applicant(offer.id, a.id)} />
        ))}
      </div>
    </div>
  );
}
