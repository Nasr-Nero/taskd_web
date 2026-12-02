import { SkillsForm } from '@/components/task-form/SkillsForm';
import { SplitCard } from '@/components/task-form/SplitCard';

export default function SkillsPage() {
  return (
    <SplitCard image="/images/illustrations/woman.png">
      <SkillsForm />
    </SplitCard>
  );
}
