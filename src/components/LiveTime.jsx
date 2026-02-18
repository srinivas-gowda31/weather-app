/**
 * Live-updating local time for a location using its timezone.
 * Updates every second so the time is always current.
 */

import { useState, useEffect } from 'react';

function formatLiveTime(timezoneId) {
  if (!timezoneId || typeof timezoneId !== 'string') return null;
  try {
    return new Date().toLocaleTimeString('en-US', {
      timeZone: timezoneId,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: true,
    });
  } catch {
    return null;
  }
}

function formatLiveDate(timezoneId) {
  if (!timezoneId || typeof timezoneId !== 'string') return null;
  try {
    return new Date().toLocaleDateString('en-US', {
      timeZone: timezoneId,
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    });
  } catch {
    return null;
  }
}

export default function LiveTime({ timezoneId }) {
  const [time, setTime] = useState(() => formatLiveTime(timezoneId));
  const [date, setDate] = useState(() => formatLiveDate(timezoneId));

  useEffect(() => {
    if (!timezoneId) return;
    const tick = () => {
      setTime(formatLiveTime(timezoneId));
      setDate(formatLiveDate(timezoneId));
    };
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, [timezoneId]);

  if (!time) return null;

  return (
    <div className="inline-flex flex-col items-center gap-1">
      <div className="flex items-center gap-2">
        <span className="tabular-nums font-semibold text-lg tracking-wide">{time}</span>
        <span className="px-1.5 py-0.5 rounded-md bg-emerald-500/25 text-emerald-300 text-[10px] font-semibold uppercase tracking-wider border border-emerald-400/30">
          Live
        </span>
      </div>
      {date && <span className="text-white/60 text-xs">{date}</span>}
    </div>
  );
}
