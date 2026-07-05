import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Undangan.id — Buat Undangan Digital Nikahmu",
  description: "Platform undangan digital dengan RSVP, galeri foto, dan tema eksklusif.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="font-body">{children}</body>
    </html>
  );
}
