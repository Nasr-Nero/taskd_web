'use client';

import { useRef, useState } from 'react';
import { Button } from '@/components/ui/Button';
import { ACCEPTED_FILE_TYPES } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { useTaskForm } from '@/store/task-form';

export function FileDropzone() {
  const inputRef = useRef<HTMLInputElement>(null);
  const addAttachment = useTaskForm((s) => s.addAttachment);
  const [over, setOver] = useState(false);
  const [error, setError] = useState('');

  const handle = (files: FileList | null) => {
    if (!files) return;
    setError('');
    Array.from(files).forEach((f) => {
      const ext = f.name.split('.').pop()?.toLowerCase() ?? '';
      if (!ACCEPTED_FILE_TYPES.includes(ext)) {
        setError(`« ${f.name} » n’est pas accepté. Formats : ${ACCEPTED_FILE_TYPES.join(', ')}.`);
        return;
      }
      // TODO: envoyer le fichier au serveur et mettre à jour `progress`
      addAttachment({
        id: crypto.randomUUID(), name: f.name, size: f.size, progress: 100,
        previewUrl: f.type.startsWith('image/') ? URL.createObjectURL(f) : undefined,
      });
    });
  };

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); handle(e.dataTransfer.files); }}
      className={cn('flex h-full min-h-[520px] flex-col items-center justify-center rounded-l-2xl border border-dashed border-line px-14 text-center', over ? 'bg-primary-soft' : 'bg-[#FFFFFD]')}
    >
      <h2 className="font-display text-[28px] font-bold leading-tight text-ink">Glisser déposer les images et/ou documents</h2>
      <p className="mt-4 text-lg">format : {ACCEPTED_FILE_TYPES.join(', ')}</p>
      <div className="my-10 flex w-full items-center gap-4"><span className="h-px flex-1 bg-line" /><span className="font-display font-bold">OU</span><span className="h-px flex-1 bg-line" /></div>
      <input ref={inputRef} type="file" multiple hidden accept={ACCEPTED_FILE_TYPES.map((t) => `.${t}`).join(',')} onChange={(e) => handle(e.target.files)} />
      <Button full onClick={() => inputRef.current?.click()}>Ajouter un fichier</Button>
      {error && <p role="alert" className="mt-4 text-sm text-danger">{error}</p>}
    </div>
  );
}
