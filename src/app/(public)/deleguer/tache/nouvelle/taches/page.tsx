import { SplitCard } from '@/components/task-form/SplitCard';
import { TaskInfoForm } from '@/components/task-form/TaskInfoForm';

export default function TaskInfoPage() {
  return (
    <SplitCard image="/images/illustrations/team.png">
      <TaskInfoForm />
    </SplitCard>
  );
}
