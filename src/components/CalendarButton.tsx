// Tombol "Simpan ke Kalender" — generate file .ics on the fly, tidak perlu
// backend/API tambahan karena isinya cuma format teks.
export default function CalendarButton({
  title,
  description,
  location,
  startTime,
  endTime,
}: {
  title: string;
  description?: string;
  location: string;
  startTime: string; // ISO string
  endTime?: string;
}) {
  function formatICSDate(iso: string) {
    return new Date(iso).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  }

  function downloadICS() {
    const end = endTime ?? new Date(new Date(startTime).getTime() + 2 * 60 * 60 * 1000).toISOString();
    const ics = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "BEGIN:VEVENT",
      `SUMMARY:${title}`,
      `DESCRIPTION:${description ?? ""}`,
      `LOCATION:${location}`,
      `DTSTART:${formatICSDate(startTime)}`,
      `DTEND:${formatICSDate(end)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ].join("\n");

    const blob = new Blob([ics], { type: "text/calendar" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${title}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  }

  const gcalUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    title
  )}&dates=${formatICSDate(startTime)}/${formatICSDate(endTime ?? startTime)}&location=${encodeURIComponent(location)}`;

  return (
    <div className="flex gap-2 justify-center flex-wrap">
      <a href={gcalUrl} target="_blank" rel="noreferrer" className="text-xs underline opacity-80">
        Tambah ke Google Calendar
      </a>
      <button onClick={downloadICS} className="text-xs underline opacity-80">
        Unduh .ics (Apple/Outlook)
      </button>
    </div>
  );
}
