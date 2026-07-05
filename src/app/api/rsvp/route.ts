import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

// RSVP bersifat publik — tamu tidak perlu login untuk mengisi
const rsvpSchema = z.object({
  invitationId: z.string(),
  name: z.string().min(1),
  status: z.enum(["HADIR", "TIDAK_HADIR", "RAGU"]),
  message: z.string().optional(),
  totalGuest: z.number().min(1).max(10).default(1),
});

export async function POST(req: Request) {
  const body = await req.json();
  const parsed = rsvpSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Data RSVP tidak valid" }, { status: 400 });
  }

  const guest = await prisma.guest.create({ data: parsed.data });
  return NextResponse.json(guest, { status: 201 });
}

// GET: daftar ucapan/RSVP untuk sebuah undangan (dipakai untuk tampilkan wall of wishes)
export async function GET(req: Request) {
  const { searchParams } = new URL(req.url);
  const invitationId = searchParams.get("invitationId");
  if (!invitationId) {
    return NextResponse.json({ error: "invitationId wajib diisi" }, { status: 400 });
  }

  const guests = await prisma.guest.findMany({
    where: { invitationId },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(guests);
}
