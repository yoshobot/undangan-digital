type WeddingEvent = {
  id: string;
  name: string;
  startTime: string;
  endTime?: string | null;
  location: string;
  mapUrl?: string | null;
};

// Rangkaian acara — penting untuk pernikahan adat yang biasanya lebih dari
// satu acara (Siraman, Akad, Resepsi, dst) dengan jam/lokasi berbeda.
export default function WeddingEventsTimeline({ events }: { events: WeddingEvent[] }) {
  if (!events || events.length === 0) return null;

  return (
    <div className="max-w-md mx-auto space-y-6">
      {events.map((ev) => (
        <div key={ev.id} className="text-center">
          <p className="text-sm uppercase tracking-widest opacity-60">{ev.name}</p>
          <p className="text-lg mt-1">
            {new Date(ev.startTime).toLocaleString("id-ID", {
              weekday: "long", day: "numeric", month: "long", year: "numeric",
              hour: "2-digit", minute: "2-digit",
            })} WIB
          </p>
          <p className="text-sm opacity-70 mt-1">{ev.location}</p>
          {ev.mapUrl && (
            <a href={ev.mapUrl} target="_blank" rel="noreferrer" className="text-xs underline">
              Lihat Lokasi
            </a>
          )}
        </div>
      ))}
    </div>
  );
}
