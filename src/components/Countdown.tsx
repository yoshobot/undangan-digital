"use client";
import { useEffect, useState } from "react";

function getTimeLeft(target: Date) {
  const diff = Math.max(0, target.getTime() - Date.now());
  return {
    hari: Math.floor(diff / 86400000),
    jam: Math.floor((diff / 3600000) % 24),
    menit: Math.floor((diff / 60000) % 60),
    detik: Math.floor((diff / 1000) % 60),
  };
}

// Countdown menuju hari-H, update tiap detik
export default function Countdown({ eventDate }: { eventDate: string }) {
  const target = new Date(eventDate);
  const [time, setTime] = useState(() => getTimeLeft(target));

  useEffect(() => {
    const interval = setInterval(() => setTime(getTimeLeft(target)), 1000);
    return () => clearInterval(interval);
  }, [eventDate]);

  const units: [string, number][] = [
    ["Hari", time.hari],
    ["Jam", time.jam],
    ["Menit", time.menit],
    ["Detik", time.detik],
  ];

  return (
    <div className="flex gap-4 justify-center">
      {units.map(([label, value]) => (
        <div key={label} className="flex flex-col items-center">
          <span className="font-display text-4xl">{String(value).padStart(2, "0")}</span>
          <span className="text-xs uppercase tracking-wide text-ink/60">{label}</span>
        </div>
      ))}
    </div>
  );
}
