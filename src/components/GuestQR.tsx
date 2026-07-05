// QR code untuk check-in tamu di hari-H. Pakai API gambar publik
// (api.qrserver.com) supaya tidak perlu install library QR tambahan —
// cocok untuk hosting biasa tanpa proses build native.
export default function GuestQR({ guestId }: { guestId: string }) {
  const checkinUrl =
    typeof window !== "undefined"
      ? `${window.location.origin}/dashboard/checkin/${guestId}`
      : "";
  const qrImageUrl = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(checkinUrl)}`;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={qrImageUrl} alt="QR check-in" className="w-24 h-24" />
  );
}
