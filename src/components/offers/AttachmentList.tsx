import { Download, Paperclip } from 'lucide-react';
import type { Attachment } from '@/types';

export function AttachmentList({ items }: { items: Pick<Attachment, 'id' | 'name' | 'url'>[] }) {
  return (
    <ul className="space-y-5">
      {items.map((a, i) => (
        <li key={a.id} className="flex items-center justify-between gap-3">
          <span className={`flex items-center gap-3 font-display font-semibold ${i === 0 ? 'text-primary' : 'text-ink'}`}>
            <Paperclip className="h-4 w-4" /> {a.name}
          </span>
          <a href={a.url ?? '#'} download aria-label={`Télécharger ${a.name}`} className="text-muted hover:text-primary">
            <Download className="h-5 w-5" />
          </a>
        </li>
      ))}
    </ul>
  );
}
