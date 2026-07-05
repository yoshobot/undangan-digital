import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

// Export daftar tamu jadi CSV — file CSV dibuka mulus di Excel/Google Sheets,
// jadi tidak perlu tambahan library xlsx cuma untuk ini.
export async function GET(_req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const invitation = await prisma.invitation.findUnique({ where: { id: params.id } });
  if (!invitation || invitation.ownerId !== (session.user as any).id) {
    return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  }

  const guests = await prisma.guest.findMany({ where: { invitationId: params.id } });

  const header = "Nama,Status,Jumlah Tamu,Ucapan,Sudah Check-in,Tanggal Konfirmasi";
  const rows = guests.map((g) =>
    [
      g.name,
      g.status ?? "",
      g.totalGuest,
      `"${(g.message ?? "").replace(/"/g, '""')}"`,
      g.checkedInAt ? "Ya" : "Belum",
      g.createdAt.toISOString(),
    ].join(",")
  );
  const csv = [header, ...rows].join("\n");

  return new NextResponse(csv, {
    headers: {
      "Content-Type": "text/csv",
      "Content-Disposition": `attachment; filename="tamu-${invitation.slug}.csv"`,
    },
  });
}
