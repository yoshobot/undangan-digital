"use client";
import { useEffect, useState } from "react";
import { getThemeStyle, themeCategories } from "./themes/themeStyles";

type Theme = {
  id: string;
  name: string;
  slug: string;
  templateKey: string;
  category: string;
  isPremium: boolean;
};

export default function ThemePicker({
  value,
  onChange,
}: {
  value: string;
  onChange: (themeId: string) => void;
}) {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState("all");

  useEffect(() => {
    fetch("/api/themes")
      .then((res) => res.json())
      .then((data) => setThemes(data))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="text-sm text-ink/50">Memuat tema...</p>;

  const filtered = category === "all" ? themes : themes.filter((t) => t.category === category);

  return (
    <div>
      <label className="text-sm text-ink/60 block mb-2">Pilih tema</label>

      {/* Filter kategori: umum, adat per suku, agama */}
      <div className="flex gap-2 overflow-x-auto pb-3 mb-3 -mx-1 px-1">
        {themeCategories.map((cat) => (
          <button
            key={cat.value}
            type="button"
            onClick={() => setCategory(cat.value)}
            className={`whitespace-nowrap text-xs px-3 py-1.5 rounded-full border ${
              category === cat.value ? "bg-ink text-cream border-ink" : "border-ink/20 text-ink/60"
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {filtered.map((theme) => {
          const style = getThemeStyle(theme.templateKey);
          const selected = value === theme.id;
          return (
            <button
              type="button"
              key={theme.id}
              onClick={() => onChange(theme.id)}
              className={`text-left rounded-xl overflow-hidden border-2 transition ${
                selected ? "border-gold" : "border-transparent"
              }`}
            >
              {/* Mini preview kartu — meniru tampilan asli undangan tema ini */}
              <div className={`${style.bg} ${style.text} h-28 flex flex-col items-center justify-center gap-1 relative`}>
                {style.ornament && <span className={`absolute top-2 text-xs ${style.accent}`}>{style.ornament}</span>}
                <span className={`${style.displayFont} text-lg`}>A & B</span>
                <span className={`text-[10px] uppercase tracking-widest ${style.accent}`}>
                  The Wedding Of
                </span>
              </div>
              <div className="p-2 bg-white">
                <p className="text-sm font-medium flex items-center gap-1">
                  {theme.name}
                  {theme.isPremium && (
                    <span className="text-[10px] bg-gold text-cream px-1.5 py-0.5 rounded-full">
                      PRO
                    </span>
                  )}
                </p>
                <p className="text-xs text-ink/50">{style.vibe}</p>
              </div>
            </button>
          );
        })}
        {filtered.length === 0 && (
          <p className="text-sm text-ink/50 col-span-full">Belum ada tema di kategori ini.</p>
        )}
      </div>
    </div>
  );
}
