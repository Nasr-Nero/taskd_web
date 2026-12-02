import { notFound } from 'next/navigation';
import { ApplicantProfileHeader } from '@/components/applicants/ApplicantProfileHeader';
import { Portfolio } from '@/components/applicants/Portfolio';
import { ReviewList } from '@/components/applicants/ReviewList';
import { BackLink } from '@/components/layout/BackLink';
import { fetchApplicant } from '@/features/applicants/api';

export default async function ApplicantPage({ params }: { params: { postulantId: string } }) {
  const a = await fetchApplicant(params.postulantId);
  if (!a) notFound();

  return (
    <div className="mx-auto max-w-[1140px]">
      <BackLink />
      <div className="mt-8 space-y-6">
        <ApplicantProfileHeader applicant={a} />
        <div className="grid items-start gap-6 lg:grid-cols-[1.35fr_1fr]">
          <ReviewList title="Notes et avis" reviews={a.reviews} total={a.reviewCount} average={a.rating} />
          <Portfolio experiences={a.experiences} education={a.education} />
        </div>
      </div>
    </div>
  );
}
