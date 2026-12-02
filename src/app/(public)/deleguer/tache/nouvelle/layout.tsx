'use client';

import { usePathname } from 'next/navigation';
import { Stepper } from '@/components/layout/Stepper';
import { ROUTES } from '@/lib/constants';

const steps = [
  { id: 'taches', label: 'Tâches', href: ROUTES.newTask.info, title: 'Déchargez-vous de vos tâches et confiez-les à des collaborateurs' },
  { id: 'pieces-jointes', label: 'Pièces jointes', href: ROUTES.newTask.attachments, title: 'Faites parvenir les pièces jointes nécessaires à votre collaborateur' },
  { id: 'competences', label: 'Compétences', href: ROUTES.newTask.skills, title: 'Trouvez le bon collaborateur qu’il vous faut !' },
  { id: 'tests', label: 'Tests', href: ROUTES.newTask.tests, title: 'Jaugez le niveau de vos futurs collaborateurs pour faire le bon choix !' },
];

export default function NewTaskLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const current = steps.find((s) => pathname.endsWith(s.id)) ?? steps[0];
  return (
    <div className="page-container pt-4">
      <h1 className="page-title max-w-[640px]">{current.title}</h1>
      <div className="my-14"><Stepper steps={steps} currentId={current.id} /></div>
      {children}
    </div>
  );
}
