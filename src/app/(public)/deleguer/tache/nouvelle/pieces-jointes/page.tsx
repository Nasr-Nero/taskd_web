'use client';

import { useRouter } from 'next/navigation';
import { FileDropzone } from '@/components/task-form/FileDropzone';
import { FileItem } from '@/components/task-form/FileItem';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/lib/constants';
import { useTaskForm } from '@/store/task-form';

export default function AttachmentsPage() {
  const router = useRouter();
  const { attachments, removeAttachment } = useTaskForm();
  return (
    <div className="card grid overflow-hidden md:grid-cols-[45%_55%]">
      <FileDropzone />
      <div className="flex flex-col p-12">
        {attachments.length === 0
          ? <p className="my-auto text-center text-muted">Aucun fichier ajouté. Cette étape est facultative.</p>
          : <ul className="max-h-[560px] space-y-5 overflow-y-auto pr-3">{attachments.map((a) => <FileItem key={a.id} file={a} onRemove={() => removeAttachment(a.id)} />)}</ul>}
        <div className="mt-auto flex gap-5 pt-10">
          <Button variant="outline" full onClick={() => router.push(ROUTES.newTask.info)}>Précédent</Button>
          <Button full onClick={() => router.push(ROUTES.newTask.skills)}>Suivant</Button>
        </div>
      </div>
    </div>
  );
}
