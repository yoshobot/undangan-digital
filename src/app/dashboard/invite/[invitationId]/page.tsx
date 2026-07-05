import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { redirect, notFound } from "next/navigation";
import PersonalLinkGenerator from "@/components/PersonalLinkGenerator";

export default async function InvitePage({ params }: { params: { invitationId: string } }) {
  const session = await getServerSession(authOptions);
  if (!session?.user) redirect("/login");

  const invitation = await prisma.invitation.findUnique({ where: { id: params.invitationId } });
  if (!invitation || invitation.ownerId !== (session.user as any).id) return notFound();

  // Ganti dengan domain asli kamu setelah deploy
  const baseUrl = process.env.NEXTAUTH_URL ?? "http://localhost:3000";
  const invitationUrl = `${baseUrl}/${invitation.slug}`;

  return (
    <main className="min-h-screen p-8">
      <h1 className="font-display text-2xl mb-6">Kirim Undangan ke Tamu</h1>
      <PersonalLinkGenerator invitationUrl={invitationUrl} />
    </main>
  );
}
