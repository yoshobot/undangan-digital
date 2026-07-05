"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import ThemePicker from "@/components/ThemePicker";

type EventRow = { name: string; startTime: string; location: string; mapUrl: string };
type BankRow = { bank: string; accountName: string; accountNumber: string };

const ethnicOptions = [
  { value: "", label: "Tidak pakai adat spesifik" },
  { value: "jawa", label: "Jawa" }, { value: "sunda", label: "Sunda" },
  { value: "batak", label: "Batak" }, { value: "minang", label: "Minang" },
  { value: "bugis", label: "Bugis" }, { value: "bali", label: "Bali" },
];
const religionOptions = [
  { value: "", label: "Tidak ditampilkan" },
  { value: "islam", label: "Islam" }, { value: "kristen", label: "Kristen" },
  { value: "katolik", label: "Katolik" }, { value: "hindu", label: "Hindu" },
  { value: "buddha", label: "Buddha" }, { value: "konghucu", label: "Konghucu" },
];

export default function CreateInvitationPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    slug: "", themeId: "", groomName: "", brideName: "", eventDate: "",
    location: "", locationMapUrl: "", story: "", musicUrl: "",
    ethnicGroup: "", religion: "", liveStreamUrl: "", accessCode: "",
  });
  const [events, setEvents] = useState<EventRow[]>([]);
  const [banks, setBanks] = useState<BankRow[]>([]);
  const [error, setError] = useState("");

  function addEvent() {
    setEvents([...events, { name: "", startTime: "", location: "", mapUrl: "" }]);
  }
  function addBank() {
    setBanks([...banks, { bank: "", accountName: "", accountNumber: "" }]);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const res = await fetch("/api/invitations", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        ...form,
        events: events.filter((ev) => ev.name && ev.startTime),
        bankAccounts: banks.filter((b) => b.bank && b.accountNumber),
      }),
    });

    if (!res.ok) {
      const data = await res.json();
      setError(typeof data.error === "string" ? data.error : "Gagal membuat undangan");
      return;
    }

    router.push("/dashboard");
  }

  return (
    <main className="min-h-screen p-8 max-w-lg mx-auto pb-24">
      <h1 className="font-display text-3xl mb-6">Buat Undangan Baru</h1>
      {error && <p className="text-red-600 text-sm mb-4">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-8">

        {/* Data dasar */}
        <div className="space-y-4">
          <div>
            <label className="text-sm text-ink/60">Link undangan (undangan.id/...)</label>
            <input placeholder="to-indah-partner" required className="w-full border rounded-lg px-4 py-2"
              value={form.slug} onChange={(e) => setForm({ ...form, slug: e.target.value })} />
          </div>
          <input placeholder="Nama mempelai pria" required className="w-full border rounded-lg px-4 py-2"
            value={form.groomName} onChange={(e) => setForm({ ...form, groomName: e.target.value })} />
          <input placeholder="Nama mempelai wanita" required className="w-full border rounded-lg px-4 py-2"
            value={form.brideName} onChange={(e) => setForm({ ...form, brideName: e.target.value })} />
          <input type="datetime-local" required className="w-full border rounded-lg px-4 py-2"
            value={form.eventDate} onChange={(e) => setForm({ ...form, eventDate: e.target.value })} />
          <input placeholder="Lokasi acara utama" required className="w-full border rounded-lg px-4 py-2"
            value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} />
          <input placeholder="Link Google Maps (opsional)" className="w-full border rounded-lg px-4 py-2"
            value={form.locationMapUrl} onChange={(e) => setForm({ ...form, locationMapUrl: e.target.value })} />
          <textarea placeholder="Cerita cinta kalian (opsional)" className="w-full border rounded-lg px-4 py-2"
            value={form.story} onChange={(e) => setForm({ ...form, story: e.target.value })} />
          <input placeholder="Link musik latar (mp3, opsional)" className="w-full border rounded-lg px-4 py-2"
            value={form.musicUrl} onChange={(e) => setForm({ ...form, musicUrl: e.target.value })} />
        </div>

        {/* Budaya & agama */}
        <div>
          <p className="text-sm font-medium mb-2">Adat & Agama (opsional)</p>
          <p className="text-xs text-ink/50 mb-3">Mempengaruhi rekomendasi tema — pilih tema yang sesuai di bagian bawah.</p>
          <div className="grid grid-cols-2 gap-3">
            <select className="border rounded-lg px-4 py-2" value={form.ethnicGroup}
              onChange={(e) => setForm({ ...form, ethnicGroup: e.target.value })}>
              {ethnicOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
            <select className="border rounded-lg px-4 py-2" value={form.religion}
              onChange={(e) => setForm({ ...form, religion: e.target.value })}>
              {religionOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
            </select>
          </div>
        </div>

        {/* Rangkaian acara */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">Rangkaian Acara (opsional)</p>
            <button type="button" onClick={addEvent} className="text-xs underline">+ Tambah acara</button>
          </div>
          <p className="text-xs text-ink/50 mb-3">Cocok untuk adat yang punya beberapa acara: Siraman, Akad, Resepsi, dst.</p>
          {events.map((ev, i) => (
            <div key={i} className="border rounded-lg p-3 mb-3 space-y-2">
              <input placeholder="Nama acara (mis. Akad Nikah)" className="w-full border rounded-lg px-3 py-1.5 text-sm"
                value={ev.name} onChange={(e) => {
                  const copy = [...events]; copy[i].name = e.target.value; setEvents(copy);
                }} />
              <input type="datetime-local" className="w-full border rounded-lg px-3 py-1.5 text-sm"
                value={ev.startTime} onChange={(e) => {
                  const copy = [...events]; copy[i].startTime = e.target.value; setEvents(copy);
                }} />
              <input placeholder="Lokasi" className="w-full border rounded-lg px-3 py-1.5 text-sm"
                value={ev.location} onChange={(e) => {
                  const copy = [...events]; copy[i].location = e.target.value; setEvents(copy);
                }} />
              <button type="button" onClick={() => setEvents(events.filter((_, j) => j !== i))}
                className="text-xs text-red-600">Hapus acara ini</button>
            </div>
          ))}
        </div>

        {/* Live streaming */}
        <div>
          <label className="text-sm font-medium block mb-2">Live Streaming (opsional)</label>
          <input placeholder="Link YouTube/Zoom" className="w-full border rounded-lg px-4 py-2"
            value={form.liveStreamUrl} onChange={(e) => setForm({ ...form, liveStreamUrl: e.target.value })} />
        </div>

        {/* Amplop digital */}
        <div>
          <div className="flex justify-between items-center mb-2">
            <p className="text-sm font-medium">Rekening untuk Amplop Digital (opsional)</p>
            <button type="button" onClick={addBank} className="text-xs underline">+ Tambah rekening</button>
          </div>
          {banks.map((b, i) => (
            <div key={i} className="border rounded-lg p-3 mb-3 space-y-2">
              <input placeholder="Nama bank/e-wallet" className="w-full border rounded-lg px-3 py-1.5 text-sm"
                value={b.bank} onChange={(e) => {
                  const copy = [...banks]; copy[i].bank = e.target.value; setBanks(copy);
                }} />
              <input placeholder="Atas nama" className="w-full border rounded-lg px-3 py-1.5 text-sm"
                value={b.accountName} onChange={(e) => {
                  const copy = [...banks]; copy[i].accountName = e.target.value; setBanks(copy);
                }} />
              <input placeholder="Nomor rekening" className="w-full border rounded-lg px-3 py-1.5 text-sm"
                value={b.accountNumber} onChange={(e) => {
                  const copy = [...banks]; copy[i].accountNumber = e.target.value; setBanks(copy);
                }} />
              <button type="button" onClick={() => setBanks(banks.filter((_, j) => j !== i))}
                className="text-xs text-red-600">Hapus</button>
            </div>
          ))}
        </div>

        {/* Privasi */}
        <div>
          <label className="text-sm font-medium block mb-2">Kode Akses (opsional, untuk undangan privat)</label>
          <input placeholder="Kosongkan jika undangan terbuka untuk umum" className="w-full border rounded-lg px-4 py-2"
            value={form.accessCode} onChange={(e) => setForm({ ...form, accessCode: e.target.value })} />
        </div>

        <ThemePicker value={form.themeId} onChange={(themeId) => setForm({ ...form, themeId })} />

        <button disabled={!form.themeId} className="w-full bg-ink text-cream rounded-lg py-2 disabled:opacity-40">
          Simpan
        </button>
      </form>
    </main>
  );
}
