import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { z } from "zod";

const eventSchema = z.object({
  name: z.string().min(1),
  startTime: z.string(),
  location: z.string().min(1),
  mapUrl: z.string().optional(),
});

const bankAccountSchema = z.object({
  bank: z.string().min(1),
  accountName: z.string().min(1),
  accountNumber: z.string().min(1),
});

const createSchema = z.object({
  slug: z.string().min(3).regex(/^[a-z0-9-]+$/, "Slug hanya boleh huruf kecil, angka, dan strip"),
  themeId: z.string(),
  groomName: z.string().min(1),
  brideName: z.string().min(1),
  eventDate: z.string(),
  location: z.string().min(1),
  locationMapUrl: z.string().optional(),
  story: z.string().optional(),
  musicUrl: z.string().optional(),
  ethnicGroup: z.string().optional(),
  religion: z.string().optional(),
  liveStreamUrl: z.string().optional(),
  accessCode: z.string().optional(),
  bankAccounts: z.array(bankAccountSchema).optional(),
  events: z.array(eventSchema).optional(),
});

// GET: daftar undangan milik user yang login
export async function GET() {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const invitations = await prisma.invitation.findMany({
    where: { ownerId: (session.user as any).id },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(invitations);
}

// POST: buat undangan baru — slug jadi URL publik, contoh: /to-indah-partner
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const body = await req.json();
  const parsed = createSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 });
  }

  const slugTaken = await prisma.invitation.findUnique({ where: { slug: parsed.data.slug } });
  if (slugTaken) {
    return NextResponse.json({ error: "URL ini sudah dipakai, coba nama lain" }, { status: 409 });
  }

  const { events, bankAccounts, eventDate, ...rest } = parsed.data;

  const invitation = await prisma.invitation.create({
    data: {
      ...rest,
      eventDate: new Date(eventDate),
      bankAccounts: bankAccounts ?? undefined,
      ownerId: (session.user as any).id,
      events: events
        ? {
            create: events.map((e, i) => ({
              name: e.name,
              startTime: new Date(e.startTime),
              location: e.location,
              mapUrl: e.mapUrl,
              order: i,
            })),
          }
        : undefined,
    },
  });

  return NextResponse.json(invitation, { status: 201 });
}
