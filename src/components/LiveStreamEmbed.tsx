// Embed YouTube/Zoom untuk tamu yang tidak bisa hadir langsung.
// Terima link biasa (bukan link embed) lalu dikonversi otomatis untuk YouTube.
export default function LiveStreamEmbed({ url }: { url: string }) {
  const youtubeMatch = url.match(/(?:youtu\.be\/|watch\?v=|live\/)([\w-]+)/);
  const embedUrl = youtubeMatch
    ? `https://www.youtube.com/embed/${youtubeMatch[1]}`
    : url; // kalau bukan YouTube (misal Zoom), tampilkan sebagai link saja di bawah

  return (
    <div className="max-w-2xl mx-auto">
      {youtubeMatch ? (
        <div className="aspect-video">
          <iframe
            src={embedUrl}
            className="w-full h-full rounded-lg"
            allow="accelerometer; autoplay; encrypted-media; gyroscope"
            allowFullScreen
          />
        </div>
      ) : (
        <a href={url} target="_blank" rel="noreferrer" className="underline text-sm block text-center">
          Buka Link Live Streaming
        </a>
      )}
    </div>
  );
}
