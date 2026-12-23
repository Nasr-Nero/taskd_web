'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { createApplication } from '@/features/applications/api';
import { getApiErrorMessage } from '@/lib/api-client';

type Props = { offerId: string; initialRate: number; className?: string };

export function ApplyButton({ offerId, initialRate, className }: Props) {
  const [open, setOpen] = useState(false);
  const [applicantName, setApplicantName] = useState('');
  const [proposedRate, setProposedRate] = useState(String(initialRate));
  const [pending, setPending] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPending(true);
    setError('');
    try {
      await createApplication(offerId, applicantName, Number(proposedRate));
      setSubmitted(true);
      setOpen(false);
    } catch (applicationError) {
      setError(getApiErrorMessage(applicationError));
    } finally {
      setPending(false);
    }
  };

  if (submitted) {
    return <Button className={className} disabled>Candidature envoyée</Button>;
  }

  return (
    <div className="space-y-3">
      {!open ? (
        <Button className={className} onClick={() => setOpen(true)}>Postuler</Button>
      ) : (
        <form onSubmit={submit} className="w-full space-y-3 rounded-lg border border-line p-4">
          <Input
            label="Votre nom"
            autoComplete="name"
            required
            value={applicantName}
            onChange={(event) => setApplicantName(event.target.value)}
          />
          <Input
            label="Tarif proposé (XOF)"
            type="number"
            min="1"
            step="1"
            required
            value={proposedRate}
            onChange={(event) => setProposedRate(event.target.value)}
          />
          {error && <p role="alert" className="text-sm text-danger">{error}</p>}
          <div className="flex gap-2">
            <Button type="submit" disabled={pending}>
              {pending ? 'Envoi…' : 'Envoyer'}
            </Button>
            <Button type="button" variant="outline" disabled={pending} onClick={() => setOpen(false)}>
              Annuler
            </Button>
          </div>
        </form>
      )}
    </div>
  );
}
