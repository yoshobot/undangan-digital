"use client";
import { useState } from "react";
import { getThemeStyle } from "./themes/themeStyles";

// Layar pembuka "tap untuk buka undangan" — juga jadi trigger pertama untuk
// autoplay musik (browser blokir autoplay tanpa interaksi user, jadi ini
// sekalian solusinya).
export default function OpeningScreen({
  templateKey,
  groomName,
  brideName,
  guestName,
  onOpen,
}: {
  templateKey: string;
  groomName: string;
  brideName: string;
  guestName?: string;
  onOpen: () => void;
}) {
  const [closing, setClosing] = useState(false);
  const style = getThemeStyle(templateKey);

  function handleOpen() {
    setClosing(true);
    setTimeout(onOpen, 600); // kasih waktu animasi selesai dulu
  }

  return (
    <div
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center px-6 text-center transition-opacity duration-500 ${style.bg} ${style.text} ${
        closing ? "opacity-0 pointer-events-none" : "opacity-100"
      }`}
    >
      {style.ornament && <span className={`text-3xl mb-4 ${style.accent}`}>{style.ornament}</span>}
      {style.greeting && <p className="text-sm mb-6 opacity-70">{style.greeting}</p>}
      <p className="uppercase tracking-widest text-xs opacity-60 mb-3">Undangan Pernikahan</p>
      <h1 className={`${style.displayFont} text-4xl mb-6`}>{groomName} & {brideName}</h1>

      {guestName && (
        <p className="mb-8 text-sm opacity-80">
          Kepada Bapak/Ibu/Saudara/i<br />
          <span className="font-semibold text-base">{guestName}</span>
        </p>
      )}

      <button
        onClick={handleOpen}
        className={`px-8 py-3 rounded-full border ${style.accent} border-current text-sm tracking-wide animate-pulse`}
      >
        Buka Undangan
      </button>
    </div>
  );
}
