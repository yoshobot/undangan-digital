import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import Link from "next/link";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const invitations = await prisma.invitation.findMany({
    where: { ownerId: (session.user as any).id },
    orderBy: { createdAt: "desc" },
  });

  return (
    <main className="min-h-screen p-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="font-display text-3xl">Undangan Saya</h1>
        <Link href="/dashboard/create" className="bg-ink text-cream px-4 py-2 rounded-full">
          + Buat Undangan
        </Link>
      </div>

      {invitations.length === 0 ? (
        <p className="text-ink/60">Belum ada undangan. Buat yang pertama sekarang.</p>
      ) : (
        <div className="grid md:grid-cols-3 gap-4">
          {invitations.map((inv) => (
            <div key={inv.id} className="border rounded-xl p-4">
              <p className="font-display text-xl">{inv.groomName} & {inv.brideName}</p>
              <p className="text-sm text-ink/60">/{inv.slug}</p>
              <p className="text-xs mt-2">{inv.isPublished ? "🟢 Terbit" : "⚪ Draft"} · {inv.viewCount} dilihat</p>
              <div className="flex gap-3 mt-3 text-xs">
                <Link href={`/dashboard/stats/${inv.id}`} className="underline">Statistik</Link>
                <Link href={`/dashboard/invite/${inv.id}`} className="underline">Kirim Undangan</Link>
                <Link href={`/${inv.slug}`} className="underline">Lihat</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}
