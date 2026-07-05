import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";

// Statistik sederhana pakai CSS bar (tanpa library chart tambahan) —
// ringan dan tetap enak dilihat.
export default async function StatsPage({ params }: { params: { invitationId: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const invitation = await prisma.invitation.findUnique({
    where: { id: params.invitationId },
    include: { guests: true },
  });
  if (!invitation || invitation.ownerId !== (session.user as any).id) return notFound();

  const total = invitation.guests.length;
  const hadir = invitation.guests.filter((g) => g.status === "HADIR").length;
  const tidakHadir = invitation.guests.filter((g) => g.status === "TIDAK_HADIR").length;
  const ragu = invitation.guests.filter((g) => g.status === "RAGU").length;
  const totalOrang = invitation.guests.reduce((sum, g) => sum + g.totalGuest, 0);
  const checkedIn = invitation.guests.filter((g) => g.checkedInAt).length;

  const bars = [
    { label: "Hadir", value: hadir, color: "bg-green-600" },
    { label: "Tidak Hadir", value: tidakHadir, color: "bg-red-500" },
    { label: "Ragu", value: ragu, color: "bg-yellow-500" },
  ];

  return (
    <main className="min-h-screen p-8 max-w-lg mx-auto">
      <h1 className="font-display text-2xl mb-1">{invitation.groomName} & {invitation.brideName}</h1>
      <p className="text-sm text-ink/60 mb-6">/{invitation.slug}</p>

      <div className="grid grid-cols-3 gap-3 mb-8 text-center">
        <div className="border rounded-xl p-3">
          <p className="text-2xl font-display">{invitation.viewCount}</p>
          <p className="text-xs text-ink/60">Dilihat</p>
        </div>
        <div className="border rounded-xl p-3">
          <p className="text-2xl font-display">{totalOrang}</p>
          <p className="text-xs text-ink/60">Total Tamu</p>
        </div>
        <div className="border rounded-xl p-3">
          <p className="text-2xl font-display">{checkedIn}</p>
          <p className="text-xs text-ink/60">Check-in</p>
        </div>
      </div>

      <div className="space-y-3 mb-8">
        {bars.map((bar) => (
          <div key={bar.label}>
            <div className="flex justify-between text-xs mb-1">
              <span>{bar.label}</span>
              <span>{bar.value}</span>
            </div>
            <div className="w-full h-2 bg-ink/10 rounded-full overflow-hidden">
              <div
                className={`h-full ${bar.color}`}
                style={{ width: total ? `${(bar.value / total) * 100}%` : "0%" }}
              />
            </div>
          </div>
        ))}
      </div>

      <a
        href={`/api/invitations/${invitation.id}/export`}
        className="block text-center bg-ink text-cream rounded-full py-2 mb-3"
      >
        Export Daftar Tamu (CSV)
      </a>
      <a
        href={`/dashboard/checkin/${invitation.id}`}
        className="block text-center border border-ink rounded-full py-2"
      >
        Buka Halaman Check-in
      </a>
    </main>
  );
}
