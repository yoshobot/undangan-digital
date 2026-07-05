import { NextResponse } from "next/server";
import crypto from "crypto";
import { prisma } from "@/lib/prisma";

// PENTING: Struktur payload di bawah ini adalah CONTOH/PLACEHOLDER.
// DompetX belum saya kenali detail API-nya, jadi sesuaikan field
// `signature`, `orderId`, `status`, dst dengan dokumentasi resmi DompetX
// yang kamu dapat dari dashboard merchant mereka.
export async function POST(req: Request) {
  const rawBody = await req.text();
  const signatureHeader = req.headers.get("x-dompetx-signature") ?? "";

  // Verifikasi signature webhook — cegah orang lain kirim payload palsu
  const expectedSignature = crypto
    .createHmac("sha256", process.env.DOMPETX_WEBHOOK_SECRET ?? "")
    .update(rawBody)
    .digest("hex");

  if (expectedSignature !== signatureHeader) {
    return NextResponse.json({ error: "Signature tidak valid" }, { status: 401 });
  }

  const payload = JSON.parse(rawBody);
  const { order_id: providerRefId, status } = payload; // sesuaikan nama field asli

  const subscription = await prisma.subscription.findUnique({
    where: { providerRefId },
  });
  if (!subscription) {
    return NextResponse.json({ error: "Subscription tidak ditemukan" }, { status: 404 });
  }

  if (status === "PAID" || status === "SUCCESS") {
    const now = new Date();
    const oneYearLater = new Date(now);
    oneYearLater.setFullYear(now.getFullYear() + 1);

    await prisma.subscription.update({
      where: { providerRefId },
      data: { status: "ACTIVE", startDate: now, endDate: oneYearLater },
    });
  } else if (status === "FAILED" || status === "EXPIRED") {
    await prisma.subscription.update({
      where: { providerRefId },
      data: { status: "EXPIRED" },
    });
  }

  return NextResponse.json({ received: true });
}
