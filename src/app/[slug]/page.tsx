import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import InvitationView from "@/components/InvitationView";

// generateMetadata: bikin preview cantik saat link di-share ke WhatsApp/social
// media (Open Graph), bukan cuma link polos tanpa gambar/judul.
export async function generateMetadata({ params }: { params: { slug: string } }): Promise<Metadata> {
  const invitation = await prisma.invitation.findUnique({ where: { slug: params.slug } });
  if (!invitation) return {};

  const title = `Undangan Pernikahan ${invitation.groomName} & ${invitation.brideName}`;
  const description = `Kami mengundang Anda ke acara pernikahan kami. ${invitation.location}`;

  return {
    title,
    description,
    openGraph: { title, description, type: "website" },
    twitter: { card: "summary_large_image", title, description },
  };
}

export default async function InvitationPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { to?: string };
}) {
  const invitation = await prisma.invitation.findUnique({
    where: { slug: params.slug },
    include: {
      galleryItems: { orderBy: { order: "asc" } },
      theme: true,
      events: { orderBy: { order: "asc" } },
    },
  });

  if (!invitation || !invitation.isPublished) return notFound();

  // Tambah view count — bisa dipindah ke background job kalau traffic tinggi
  await prisma.invitation.update({
    where: { id: invitation.id },
    data: { viewCount: { increment: 1 } },
  });

  return (
    <InvitationView
      invitation={{
        ...invitation,
        eventDate: invitation.eventDate.toISOString(),
        bankAccounts: (invitation.bankAccounts as any) ?? null,
        events: invitation.events.map((e) => ({
          ...e,
          startTime: e.startTime.toISOString(),
          endTime: e.endTime ? e.endTime.toISOString() : null,
        })),
      }}
      guestName={searchParams.to}
    />
  );
}
