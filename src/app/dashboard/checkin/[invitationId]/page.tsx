"use client";
import { useEffect, useState } from "react";

type Guest = { id: string; name: string; status: string | null; totalGuest: number; checkedInAt: string | null };

// Halaman panitia untuk lihat & tandai tamu yang sudah check-in di hari-H.
// Untuk versi "scan kamera", bisa ditambah library seperti html5-qrcode di
// frontend nanti — halaman ini juga bisa dipakai manual (cari nama, klik "Check-in").
export default function CheckinPage({ params }: { params: { invitationId: string } }) {
  const [guests, setGuests] = useState<Guest[]>([]);
  const [search, setSearch] = useState("");

  async function load() {
    const res = await fetch(`/api/rsvp?invitationId=${params.invitationId}`);
    setGuests(await res.json());
  }

  useEffect(() => { load(); }, []);

  async function checkin(guestId: string) {
    await fetch("/api/checkin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ guestId }),
    });
    load();
  }

  const filtered = guests.filter((g) => g.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <main className="min-h-screen p-8 max-w-lg mx-auto">
      <h1 className="font-display text-2xl mb-4">Check-in Tamu</h1>
      <input
        placeholder="Cari nama tamu..."
        className="w-full border rounded-lg px-4 py-2 mb-4"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      <div className="space-y-2">
        {filtered.map((g) => (
          <div key={g.id} className="flex justify-between items-center border rounded-lg p-3">
            <div>
              <p className="font-medium">{g.name}</p>
              <p className="text-xs text-ink/60">{g.totalGuest} orang</p>
            </div>
            {g.checkedInAt ? (
              <span className="text-xs text-green-700">✓ Sudah check-in</span>
            ) : (
              <button onClick={() => checkin(g.id)} className="text-xs bg-ink text-cream px-3 py-1.5 rounded-full">
                Check-in
              </button>
            )}
          </div>
        ))}
      </div>
    </main>
  );
}
