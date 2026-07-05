import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Dipanggil panitia saat scan QR tamu di pintu masuk.
// (Catatan: skema Guest belum punya field checkedInAt — tambahkan migrasi
// kecil kalau fitur ini mau dipakai: `checkedInAt DateTime?` di model Guest.)
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { guestId } = await req.json();
  const guest = await prisma.guest.update({
    where: { id: guestId },
    data: { checkedInAt: new Date() },
  });

  return NextResponse.json(guest);
}
