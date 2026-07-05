import Link from "next/link";

// Landing page marketing — kamu bisa kembangkan lebih jauh sesuai skill frontend-design
export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col">
      <nav className="flex justify-between items-center px-8 py-6">
        <span className="font-display text-2xl text-ink">Undangan.id</span>
        <div className="space-x-4">
          <Link href="/login" className="text-ink">Masuk</Link>
          <Link href="/register" className="bg-ink text-cream px-4 py-2 rounded-full">
            Buat Undangan
          </Link>
        </div>
      </nav>

      <section className="flex-1 flex flex-col items-center justify-center text-center px-6">
        <p className="uppercase tracking-widest text-gold mb-4">Undangan Digital</p>
        <h1 className="font-display text-5xl md:text-7xl max-w-3xl leading-tight">
          Satu link, untuk mengundang semua orang tersayang.
        </h1>
        <p className="mt-6 max-w-xl text-ink/70">
          Buat undangan pernikahan digital dengan RSVP otomatis, galeri foto,
          musik, countdown, dan link pribadi seperti{" "}
          <span className="italic">undangan.id/to-indah-partner</span>.
        </p>
        <Link
          href="/register"
          className="mt-8 bg-gold text-cream px-8 py-3 rounded-full text-lg"
        >
          Mulai Gratis
        </Link>
      </section>
    </main>
  );
}
