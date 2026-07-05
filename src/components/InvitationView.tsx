"use client";
import { useState } from "react";
import { getThemeStyle } from "./themes/themeStyles";
import OpeningScreen from "./OpeningScreen";
import AccessGate from "./AccessGate";
import MusicPlayer from "./MusicPlayer";
import ScrollReveal from "./ScrollReveal";
import Countdown from "./Countdown";
import WeddingEventsTimeline from "./WeddingEventsTimeline";
import RsvpForm from "./RsvpForm";
import WishesWall from "./WishesWall";
import CalendarButton from "./CalendarButton";
import BankTransferCard from "./BankTransferCard";
import LiveStreamEmbed from "./LiveStreamEmbed";

type WeddingEvent = {
  id: string; name: string; startTime: string; endTime: string | null;
  location: string; mapUrl: string | null;
};
type GalleryItem = { id: string; imageUrl: string; caption: string | null };
type BankAccount = { bank: string; accountName: string; accountNumber: string };

type InvitationData = {
  id: string; groomName: string; brideName: string; eventDate: string;
  location: string; locationMapUrl: string | null; story: string | null;
  musicUrl: string | null; liveStreamUrl: string | null; accessCode: string | null;
  bankAccounts: BankAccount[] | null;
  theme: { templateKey: string };
  events: WeddingEvent[];
  galleryItems: GalleryItem[];
};

// Ini "perakit" semua fitur: gerbang privat -> opening screen -> isi undangan.
// Data diambil di server (page.tsx) lalu dikirim ke sini sebagai props,
// supaya query database tetap terjadi di server, bukan di browser.
export default function InvitationView({
  invitation,
  guestName,
}: {
  invitation: InvitationData;
  guestName?: string;
}) {
  const [unlocked, setUnlocked] = useState(!invitation.accessCode);
  const [opened, setOpened] = useState(false);
  const [wishesKey, setWishesKey] = useState(0);
  const style = getThemeStyle(invitation.theme.templateKey);

  if (!unlocked) {
    return <AccessGate correctCode={invitation.accessCode!} onUnlock={() => setUnlocked(true)} />;
  }

  return (
    <main className={`min-h-screen ${style.bg} ${style.text}`}>
      {!opened && (
        <OpeningScreen
          templateKey={invitation.theme.templateKey}
          groomName={invitation.groomName}
          brideName={invitation.brideName}
          guestName={guestName}
          onOpen={() => setOpened(true)}
        />
      )}

      {invitation.musicUrl && <MusicPlayer musicUrl={invitation.musicUrl} startPlaying={opened} />}

      <section className="min-h-screen flex flex-col items-center justify-center text-center px-6">
        {style.ornament && <span className={`text-2xl mb-3 ${style.accent}`}>{style.ornament}</span>}
        <p className={`uppercase tracking-widest mb-4 ${style.accent}`}>The Wedding Of</p>
        <h1 className={`${style.displayFont} text-5xl md:text-6xl`}>
          {invitation.groomName} & {invitation.brideName}
        </h1>
        <p className="mt-4 opacity-70">
          {new Date(invitation.eventDate).toLocaleDateString("id-ID", {
            weekday: "long", day: "numeric", month: "long", year: "numeric",
          })}
        </p>
      </section>

      <ScrollReveal>
        <section className="py-16 px-6 text-center">
          <h2 className={`${style.displayFont} text-2xl mb-6`}>Menuju Hari Bahagia</h2>
          <Countdown eventDate={invitation.eventDate} />
          <div className="mt-6">
            <CalendarButton
              title={`Pernikahan ${invitation.groomName} & ${invitation.brideName}`}
              location={invitation.location}
              startTime={invitation.eventDate}
            />
          </div>
        </section>
      </ScrollReveal>

      {invitation.events.length > 0 && (
        <ScrollReveal>
          <section className="py-16 px-6">
            <h2 className={`${style.displayFont} text-2xl mb-8 text-center`}>Rangkaian Acara</h2>
            <WeddingEventsTimeline events={invitation.events} />
          </section>
        </ScrollReveal>
      )}

      {invitation.story && (
        <ScrollReveal>
          <section className="py-16 px-6 max-w-xl mx-auto text-center">
            <h2 className={`${style.displayFont} text-2xl mb-4`}>Cerita Kami</h2>
            <p className="opacity-80 whitespace-pre-line">{invitation.story}</p>
          </section>
        </ScrollReveal>
      )}

      {invitation.galleryItems.length > 0 && (
        <ScrollReveal>
          <section className="py-16 px-6">
            <h2 className={`${style.displayFont} text-2xl mb-6 text-center`}>Galeri</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 max-w-4xl mx-auto">
              {invitation.galleryItems.map((item) => (
                // eslint-disable-next-line @next/next/no-img-element
                <img key={item.id} src={item.imageUrl} alt={item.caption ?? ""} className="rounded-lg object-cover aspect-square" />
              ))}
            </div>
          </section>
        </ScrollReveal>
      )}

      {invitation.liveStreamUrl && (
        <ScrollReveal>
          <section className="py-16 px-6">
            <h2 className={`${style.displayFont} text-2xl mb-6 text-center`}>Live Streaming</h2>
            <LiveStreamEmbed url={invitation.liveStreamUrl} />
          </section>
        </ScrollReveal>
      )}

      {invitation.bankAccounts && invitation.bankAccounts.length > 0 && (
        <ScrollReveal>
          <section className="py-16 px-6">
            <h2 className={`${style.displayFont} text-2xl mb-6 text-center`}>Kirim Hadiah</h2>
            <BankTransferCard accounts={invitation.bankAccounts} />
          </section>
        </ScrollReveal>
      )}

      <ScrollReveal>
        <section className={`py-16 px-6 ${style.cardBg}`}>
          <h2 className={`${style.displayFont} text-2xl mb-6 text-center`}>Konfirmasi Kehadiran</h2>
          <RsvpForm invitationId={invitation.id} onSuccess={() => setWishesKey((k) => k + 1)} />
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <section className="py-16 px-6">
          <h2 className={`${style.displayFont} text-2xl mb-6 text-center`}>Ucapan & Doa</h2>
          <WishesWall invitationId={invitation.id} refreshKey={wishesKey} />
        </section>
      </ScrollReveal>

      <section className="py-10 px-6 text-center">
        <p className="text-sm">{invitation.location}</p>
        {invitation.locationMapUrl && (
          <a href={invitation.locationMapUrl} target="_blank" rel="noreferrer" className={`underline text-sm ${style.accent}`}>
            Lihat Lokasi
          </a>
        )}
      </section>
    </main>
  );
}
