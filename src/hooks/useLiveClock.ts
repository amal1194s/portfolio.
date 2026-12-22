'use client';

import { useEffect, useState } from 'react';

export function useLiveClock(timeZone = 'Asia/Kolkata') {
  const format = () => {
    try {
      return new Intl.DateTimeFormat('en-IN', {
        timeZone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
      }).format(new Date());
    } catch {
      return '00:00:00';
    }
  };

  const [clock, setClock] = useState('—:—:—');

  useEffect(() => {
    setClock(format());
    const id = window.setInterval(() => setClock(format()), 1000);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeZone]);

  return clock;
}
