import { useCallback, useEffect, useState } from 'react';
import type { RegistrationRecord } from '../data/symposiumData';

const REGISTRATIONS_KEY = 'inspiria6_registrations';

function readRegistrations(): RegistrationRecord[] {
  try {
    const raw = window.localStorage.getItem(REGISTRATIONS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as RegistrationRecord[];
  } catch {
    return [];
  }
}

export function usePassStorage() {
  const [registrations, setRegistrations] = useState<RegistrationRecord[]>(readRegistrations);

  useEffect(() => {
    try {
      window.localStorage.setItem(REGISTRATIONS_KEY, JSON.stringify(registrations));
    } catch {
      // Ignore storage errors
    }
  }, [registrations]);

  const addRegistration = useCallback(
    (payload: Omit<RegistrationRecord, 'id' | 'submittedAt'>): RegistrationRecord => {
      const code = Math.floor(1000 + Math.random() * 9000);
      const record: RegistrationRecord = {
        ...payload,
        id: `INSP6-${code}`,
        submittedAt: new Date().toISOString(),
      };
      setRegistrations((prev) => [record, ...prev]);
      return record;
    },
    []
  );

  const deleteRegistration = useCallback((id: string) => {
    setRegistrations((prev) => prev.filter((item) => item.id !== id));
  }, []);

  return {
    registrations,
    addRegistration,
    deleteRegistration,
  };
}
