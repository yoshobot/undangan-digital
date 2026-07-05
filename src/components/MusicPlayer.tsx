"use client";
import { useEffect, useRef, useState } from "react";

// Tombol musik mengambang — muncul setelah undangan dibuka (lihat startPlaying)
export default function MusicPlayer({ musicUrl, startPlaying }: { musicUrl: string; startPlaying: boolean }) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (startPlaying && audioRef.current) {
      audioRef.current.play().then(() => setPlaying(true)).catch(() => setPlaying(false));
    }
  }, [startPlaying]);

  function toggle() {
    if (!audioRef.current) return;
    if (playing) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setPlaying(!playing);
  }

  return (
    <>
      <audio ref={audioRef} src={musicUrl} loop />
      <button
        onClick={toggle}
        aria-label={playing ? "Jeda musik" : "Putar musik"}
        className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-ink text-cream flex items-center justify-center shadow-lg"
      >
        {playing ? (
          <span className="flex gap-0.5 items-end h-4">
            <span className="w-1 h-2 bg-cream animate-pulse" />
            <span className="w-1 h-4 bg-cream animate-pulse" />
            <span className="w-1 h-3 bg-cream animate-pulse" />
          </span>
        ) : (
          "♪"
        )}
      </button>
    </>
  );
}
