"use client";
import { useState } from "react";

// Kalau undangan.accessCode diisi, tamu harus masukkan kode ini dulu
// sebelum bisa lihat isi undangan — cocok untuk acara terbatas/privat.
export default function AccessGate({
  correctCode,
  onUnlock,
}: {
  correctCode: string;
  onUnlock: () => void;
}) {
  const [input, setInput] = useState("");
  const [error, setError] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (input.trim() === correctCode) {
      onUnlock();
    } else {
      setError(true);
    }
  }

  return (
    <div className="fixed inset-0 z-50 bg-cream flex items-center justify-center px-6">
      <form onSubmit={handleSubmit} className="w-full max-w-sm text-center space-y-4">
        <h1 className="font-display text-2xl">Undangan Privat</h1>
        <p className="text-sm text-ink/60">Masukkan kode akses yang diberikan pengundang.</p>
        <input
          className="w-full border rounded-lg px-4 py-2 text-center tracking-widest"
          value={input}
          onChange={(e) => { setInput(e.target.value); setError(false); }}
          placeholder="Kode akses"
        />
        {error && <p className="text-red-600 text-xs">Kode salah, coba lagi.</p>}
        <button className="w-full bg-ink text-cream rounded-lg py-2">Buka Undangan</button>
      </form>
    </div>
  );
}
