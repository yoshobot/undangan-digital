"use client";
import { useEffect, useState } from "react";

type Guest = {
  id: string;
  name: string;
  status: "HADIR" | "TIDAK_HADIR" | "RAGU" | null;
  message: string | null;
  createdAt: string;
};

const statusLabel: Record<string, string> = {
  HADIR: "Insya Allah Hadir",
  TIDAK_HADIR: "Tidak Bisa Hadir",
  RAGU: "Masih Ragu",
};

// Menampilkan semua ucapan & konfirmasi tamu secara publik — refresh tiap
// kali ada RSVP baru terkirim lewat prop `refreshKey`
export default function WishesWall({ invitationId, refreshKey }: { invitationId: string; refreshKey: number }) {
  const [guests, setGuests] = useState<Guest[]>([]);

  useEffect(() => {
    fetch(`/api/rsvp?invitationId=${invitationId}`)
      .then((res) => res.json())
      .then(setGuests);
  }, [invitationId, refreshKey]);

  if (guests.length === 0) {
    return <p className="text-center text-sm opacity-60">Jadi yang pertama mengirim ucapan.</p>;
  }

  return (
    <div className="max-w-md mx-auto space-y-3 max-h-96 overflow-y-auto">
      {guests.map((g) => (
        <div key={g.id} className="border-b pb-3">
          <div className="flex justify-between items-baseline">
            <p className="font-medium text-sm">{g.name}</p>
            {g.status && <span className="text-[10px] opacity-60">{statusLabel[g.status]}</span>}
          </div>
          {g.message && <p className="text-sm opacity-80 mt-1">{g.message}</p>}
        </div>
      ))}
    </div>
  );
}
