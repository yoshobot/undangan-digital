import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// PATCH: update undangan (edit tema, publish/unpublish, dsb)
export async function PATCH(req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const invitation = await prisma.invitation.findUnique({ where: { id: params.id } });
  if (!invitation || invitation.ownerId !== (session.user as any).id) {
    return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  }

  const body = await req.json();
  const updated = await prisma.invitation.update({
    where: { id: params.id },
    data: body,
  });

  return NextResponse.json(updated);
}

// DELETE: hapus undangan
export async function DELETE(_req: Request, { params }: { params: { id: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const invitation = await prisma.invitation.findUnique({ where: { id: params.id } });
  if (!invitation || invitation.ownerId !== (session.user as any).id) {
    return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  }

  await prisma.invitation.delete({ where: { id: params.id } });
  return NextResponse.json({ success: true });
}
