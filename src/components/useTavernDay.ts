'use client';

import { useEffect, useState } from 'react';

const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;
export type TavernDay = typeof DAYS[number];

export function useTavernDay(): TavernDay | null {
  const [day, setDay] = useState<TavernDay | null>(null);

  useEffect(() => {
    const update = () => {
      // America/Los_Angeles (Pacific) so the "today" highlight is correct for the tavern
      const now = new Date();
      const pacific = new Date(now.toLocaleString('en-US', { timeZone: 'America/Los_Angeles' }));
      setDay(DAYS[pacific.getDay()]);
    };
    update();
    const id = setInterval(update, 60_000); // refresh once a minute
    return () => clearInterval(id);
  }, []);

  return day;
}
