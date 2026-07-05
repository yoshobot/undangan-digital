"use client";
import { useState } from "react";

// Form RSVP publik, tidak perlu login — tamu isi nama, konfirmasi hadir, dan ucapan
export default function RsvpForm({ invitationId, onSuccess }: { invitationId: string; onSuccess?: () => void }) {
  const [form, setForm] = useState({ name: "", status: "HADIR", message: "", totalGuest: 1 });
  const [sent, setSent] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    await fetch("/api/rsvp", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, invitationId }),
    });
    setSent(true);
    onSuccess?.();
  }

  if (sent) {
    return <p className="text-center text-gold">Terima kasih! Konfirmasi kamu sudah kami terima.</p>;
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3 max-w-md mx-auto">
      <input
        placeholder="Nama kamu"
        required
        className="w-full border rounded-lg px-4 py-2"
        value={form.name}
        onChange={(e) => setForm({ ...form, name: e.target.value })}
      />
      <select
        className="w-full border rounded-lg px-4 py-2"
        value={form.status}
        onChange={(e) => setForm({ ...form, status: e.target.value })}
      >
        <option value="HADIR">Insya Allah Hadir</option>
        <option value="TIDAK_HADIR">Tidak Bisa Hadir</option>
        <option value="RAGU">Masih Ragu</option>
      </select>
      <input
        type="number"
        min={1}
        max={10}
        className="w-full border rounded-lg px-4 py-2"
        value={form.totalGuest}
        onChange={(e) => setForm({ ...form, totalGuest: Number(e.target.value) })}
      />
      <textarea
        placeholder="Tulis ucapan & doa..."
        className="w-full border rounded-lg px-4 py-2"
        value={form.message}
        onChange={(e) => setForm({ ...form, message: e.target.value })}
      />
      <button className="w-full bg-ink text-cream rounded-lg py-2">Kirim Konfirmasi</button>
    </form>
  );
}
