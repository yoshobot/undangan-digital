import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

// Catatan: endpoint ini menyimpan URL gambar yang sudah di-upload ke storage
// (Cloudinary/S3/dsb). Upload file besar sebaiknya langsung dari client ke
// storage provider, lalu URL hasilnya dikirim ke sini — bukan lewat server ini.
export async function POST(req: Request) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { invitationId, imageUrl, caption, order } = await req.json();

  const invitation = await prisma.invitation.findUnique({ where: { id: invitationId } });
  if (!invitation || invitation.ownerId !== (session.user as any).id) {
    return NextResponse.json({ error: "Tidak ditemukan" }, { status: 404 });
  }

  const item = await prisma.galleryItem.create({
    data: { invitationId, imageUrl, caption, order: order ?? 0 },
  });

  return NextResponse.json(item, { status: 201 });
}
