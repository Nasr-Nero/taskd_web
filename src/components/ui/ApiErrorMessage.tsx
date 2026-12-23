import { getApiErrorMessage } from '@/lib/api-client';

export function ApiErrorMessage({ error }: { error: unknown }) {
  return (
    <p role="alert" className="rounded-lg bg-danger/10 p-4 text-danger">
      {getApiErrorMessage(error)}
    </p>
  );
}
