import { Button } from './Button';

type Props = { title: string; text: string; action?: { label: string; href: string } };

export function EmptyState({ title, text, action }: Props) {
  return (
    <div className="card mx-auto max-w-xl p-12 text-center">
      <h2 className="font-display text-2xl font-bold">{title}</h2>
      <p className="mt-3 text-muted">{text}</p>
      {action && <Button href={action.href} className="mt-8">{action.label}</Button>}
    </div>
  );
}
