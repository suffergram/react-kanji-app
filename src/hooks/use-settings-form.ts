import { useState } from 'react';
import type { SaveStatus } from '../types/save-status';

export function useSettingsForm() {
  const [status, setStatus] = useState<SaveStatus>('idle');
  const [error, setError] = useState<string | null>(null);

  const resetStatus = () => {
    setStatus('idle');
    setError(null);
  };

  const submit = async (
    action: () => Promise<string | null>,
    onSuccess?: () => void
  ) => {
    setStatus('saving');
    setError(null);

    const errorMessage = await action();

    if (errorMessage) {
      setError(errorMessage);
      setStatus('idle');
      return false;
    }

    onSuccess?.();
    setStatus('saved');
    return true;
  };

  return { status, error, setError, resetStatus, submit };
}
