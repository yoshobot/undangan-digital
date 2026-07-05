import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

// Publik — dipakai di halaman pilih tema saat bikin/edit undangan
export async function GET() {
  const themes = await prisma.theme.findMany({ orderBy: { isPremium: "asc" } });
  return NextResponse.json(themes);
}
