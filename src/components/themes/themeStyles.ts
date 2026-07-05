// Satu sumber kebenaran untuk tampilan tiap tema — dipakai di kartu pilih
// tema (preview kecil) dan di halaman undangan publik (tampilan penuh).
// Kalau mau nambah tema baru: tambah entry di sini + seed data Theme baru
// dengan templateKey yang sama.

export type ThemeStyle = {
  bg: string;
  text: string;
  accent: string;
  cardBg: string;
  displayFont: string;
  label: string;
  vibe: string;
  ornament?: string; // simbol/motif kecil dipakai sebagai divider antar section
  greeting?: string; // pembuka khas (doa/ayat singkat) — tampil di hero
};

export const themeStyles: Record<string, ThemeStyle> = {
  // ---------- UMUM ----------
  rustic: {
    bg: "bg-[#EFEAD9]", text: "text-[#3F4A34]", accent: "text-[#B4623C]", cardBg: "bg-[#DCE0C4]",
    displayFont: "font-display italic", label: "Rustic Garden",
    vibe: "Hangat, natural, cocok untuk acara outdoor/kebun", ornament: "🌿",
  },
  gold: {
    bg: "bg-[#141210]", text: "text-[#F4EFE6]", accent: "text-[#C9A25C]", cardBg: "bg-[#2A2620]",
    displayFont: "font-display", label: "Elegant Gold",
    vibe: "Mewah, formal, cocok untuk ballroom/gedung", ornament: "✦",
  },
  ivory: {
    bg: "bg-white", text: "text-[#2B2320]", accent: "text-[#B8925A]", cardBg: "bg-[#F7F5F0]",
    displayFont: "font-display", label: "Minimalist Ivory",
    vibe: "Bersih, simpel, cocok untuk semua jenis acara", ornament: "—",
  },

  // ---------- ADAT ----------
  "adat-jawa": {
    bg: "bg-[#F1E6D0]", text: "text-[#4A2E1E]", accent: "text-[#8C1D1D]", cardBg: "bg-[#E3CFA3]",
    displayFont: "font-display", label: "Jawa Klasik",
    vibe: "Motif batik & sogan, cocok untuk resepsi adat Jawa", ornament: "❦",
  },
  "adat-sunda": {
    bg: "bg-[#EAF0E4]", text: "text-[#26401F]", accent: "text-[#C7743A]", cardBg: "bg-[#D3E3C4]",
    displayFont: "font-display italic", label: "Sunda Anggun",
    vibe: "Nuansa hijau & mas kawin siger, khas Tatar Sunda", ornament: "☘",
  },
  "adat-batak": {
    bg: "bg-[#241416]", text: "text-[#F3E7C9]", accent: "text-[#C81E2C]", cardBg: "bg-[#3A1E22]",
    displayFont: "font-display", label: "Batak Gorga",
    vibe: "Merah-hitam-putih ulos, motif gorga yang kuat", ornament: "▲",
  },
  "adat-minang": {
    bg: "bg-[#2B1B12]", text: "text-[#F5D98C]", accent: "text-[#E24B4B]", cardBg: "bg-[#40281A]",
    displayFont: "font-display", label: "Minang Rumah Gadang",
    vibe: "Merah marun & emas, siluet atap gonjong", ornament: "◆",
  },
  "adat-bali": {
    bg: "bg-[#FBF3E7]", text: "text-[#3B2A1A]", accent: "text-[#C6862B]", cardBg: "bg-[#F0DFC0]",
    displayFont: "font-display italic", label: "Bali Bunga & Janur",
    vibe: "Janur, bunga kamboja, dan ukiran khas Bali", ornament: "☀",
  },

  // ---------- AGAMA ----------
  islami: {
    bg: "bg-[#0F2E2B]", text: "text-[#F4EFE0]", accent: "text-[#D8B45A]", cardBg: "bg-[#173F3A]",
    displayFont: "font-display", label: "Nuansa Islami",
    vibe: "Motif geometris & kaligrafi, ayat pilihan pernikahan", ornament: "❋",
    greeting: "Bismillahirrahmanirrahim",
  },
  kristiani: {
    bg: "bg-[#F4F1EC]", text: "text-[#2C2A26]", accent: "text-[#7C8B6F]", cardBg: "bg-[#E8E4D8]",
    displayFont: "font-display italic", label: "Berkat Kristiani",
    vibe: "Tenang & lembut, dengan ayat Alkitab pilihan", ornament: "✝",
    greeting: "Kasih itu sabar, kasih itu murah hati.",
  },
  hindu: {
    bg: "bg-[#FFF6E5]", text: "text-[#4A2E0E]", accent: "text-[#B5651D]", cardBg: "bg-[#F5E3B8]",
    displayFont: "font-display", label: "Hindu Dharma",
    vibe: "Ornamen bunga & simbol suci, nuansa upacara Bali/Hindu", ornament: "ॐ",
    greeting: "Om Swastyastu",
  },
};

export function getThemeStyle(templateKey: string): ThemeStyle {
  return themeStyles[templateKey] ?? themeStyles.ivory;
}

export const themeCategories: { value: string; label: string }[] = [
  { value: "all", label: "Semua" },
  { value: "umum", label: "Umum" },
  { value: "adat-jawa", label: "Adat Jawa" },
  { value: "adat-sunda", label: "Adat Sunda" },
  { value: "adat-batak", label: "Adat Batak" },
  { value: "adat-minang", label: "Adat Minang" },
  { value: "adat-bali", label: "Adat Bali" },
  { value: "islami", label: "Islami" },
  { value: "kristiani", label: "Kristiani" },
  { value: "hindu", label: "Hindu" },
];
