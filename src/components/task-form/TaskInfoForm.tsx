'use client';

import { CalendarDays } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { taskInfoSchema } from '@/features/tasks/schemas';
import { ROUTES } from '@/lib/constants';
import { useTaskForm } from '@/store/task-form';

export function TaskInfoForm() {
  const router = useRouter();
  const { title, description, deadline, setField } = useTaskForm();
  const [errors, setErrors] = useState<Record<string, string>>({});

  const next = () => {
    const r = taskInfoSchema.safeParse({ title, description, deadline });
    if (!r.success) {
      setErrors(Object.fromEntries(r.error.issues.map((i) => [String(i.path[0]), i.message])));
      return;
    }
    router.push(ROUTES.newTask.attachments);
  };

  return (
    <div className="space-y-8">
      <Input label="Donnez un nom à la tâche" value={title} error={errors.title} placeholder="Ex. : Conception de site web"
        onChange={(e) => setField('title', e.target.value)} />
      <Textarea label="Décrivez un peu plus la tâche à faire" value={description} error={errors.description}
        onChange={(e) => setField('description', e.target.value)} />
      <Input label="Deadline" type="date" value={deadline} error={errors.deadline}
        trailing={<CalendarDays className="h-5 w-5" />} onChange={(e) => setField('deadline', e.target.value)} />
      <Button className="w-[260px]" onClick={next}>Suivant</Button>
    </div>
  );
}
