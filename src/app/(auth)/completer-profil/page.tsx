import Image from 'next/image';
import { BackLink } from '@/components/layout/BackLink';
import { ProfileList } from '@/components/profile/ProfileList';

export default function CompleteProfilePage() {
  return (
    <div>
      <BackLink />
      <h1 className="page-title mt-8 text-[34px]">Complétez votre profil</h1>
      <p className="mt-2 max-w-[440px] text-xl leading-7 text-muted">Un profil complet vous permet de vous positionner auprès d’un délégueur de tâche.</p>
      <div className="mt-6 grid items-center gap-10 md:grid-cols-2">
        <Image src="/images/illustrations/profile-cv.png" alt="" width={600} height={500} className="h-auto w-full" />
        <ProfileList />
      </div>
    </div>
  );
}
