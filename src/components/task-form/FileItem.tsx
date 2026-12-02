import { FileText, X } from 'lucide-react';
import Image from 'next/image';
import { formatFileSize } from '@/lib/utils';
import type { Attachment } from '@/types';

export function FileItem({ file, onRemove }: { file: Attachment; onRemove: () => void }) {
  const progress = file.progress ?? 100;
  return (
    <li className="relative flex items-center gap-5 rounded-xl bg-surface p-5">
      {file.previewUrl
        ? <Image unoptimized src={file.previewUrl} alt="" width={96} height={96} className="h-24 w-24 rounded-lg object-cover" />
        : <span className="flex h-24 w-24 items-center justify-center rounded-lg bg-white"><FileText className="h-8 w-8 text-muted" /></span>}
      <div className="min-w-0 flex-1">
        <p className="truncate font-display text-lg font-bold text-black">{file.name}</p>
        <p className="text-muted">{formatFileSize(file.size)}</p>
        <div className="mt-3 h-1 rounded bg-[#E8E8E8]" role="progressbar" aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded bg-primary transition-all" style={{ width: `${progress}%` }} />
        </div>
      </div>
      <button onClick={onRemove} aria-label={`Supprimer ${file.name}`}
        className="absolute right-4 top-4 flex h-6 w-6 items-center justify-center rounded-md border border-danger text-danger hover:bg-danger hover:text-white">
        <X className="h-4 w-4" />
      </button>
    </li>
  );
}
