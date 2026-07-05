"use client";
import { useState } from "react";

// Bikin link personal per tamu (nama otomatis muncul di opening screen)
// lalu langsung kirim ke WhatsApp — dipakai owner di dashboard.
export default function PersonalLinkGenerator({ invitationUrl }: { invitationUrl: string }) {
  const [guestName, setGuestName] = useState("");

  const personalLink = guestName
    ? `${invitationUrl}?to=${encodeURIComponent(guestName)}`
    : invitationUrl;

  const waMessage = encodeURIComponent(
    `Assalamu'alaikum/Salam sejahtera,\n\nDengan penuh sukacita kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri acara pernikahan kami.\n\nBerikut undangan digitalnya:\n${personalLink}\n\nMohon doa restu & kehadirannya 🙏`
  );

  return (
    <div className="space-y-3 max-w-md">
      <input
        placeholder="Nama tamu (contoh: Budi & Keluarga)"
        className="w-full border rounded-lg px-4 py-2"
        value={guestName}
        onChange={(e) => setGuestName(e.target.value)}
      />
      <div className="text-xs bg-ink/5 rounded-lg p-3 break-all">{personalLink}</div>
      <a
        href={`https://wa.me/?text=${waMessage}`}
        target="_blank"
        rel="noreferrer"
        className="block text-center bg-green-600 text-white rounded-full py-2"
      >
        Kirim via WhatsApp
      </a>
    </div>
  );
}
