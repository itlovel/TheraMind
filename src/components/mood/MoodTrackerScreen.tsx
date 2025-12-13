"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { MOOD_OPTIONS, type MoodType, isMood } from "@/types/mood";

type MoodEntry = {
  id: string;
  user_id: string;
  entry_date: string; // YYYY-MM-DD
  mood: MoodType | null;
  title: string | null;
  note: string | null;
};

/* ==========================
   Helper & konstanta warna
   ========================== */

function formatDateLong(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatDateShortEn(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    weekday: "short",
    day: "numeric",
    month: "short",
  });
}

/** Helper TANPA toISOString, supaya tidak geser hari karena timezone */
function makeYMD(year: number, monthIndex0: number, day: number) {
  const mm = String(monthIndex0 + 1).padStart(2, "0");
  const dd = String(day).padStart(2, "0");
  return `${year}-${mm}-${dd}`;
}

// warna kartu overview 3 hari terakhir
const MOOD_CARD_COLORS: Record<MoodType, { top: string; bg: string }> = {
  happy: {
    top: "#FF9ABB",
    bg: "#FFF0F5",
  },
  sad: {
    top: "#787EE3",
    bg: "#F2F3FF",
  },
  calm: {
    top: "#FFA37B",
    bg: "#FFF0EA",
  },
  dizzy: {
    top: "#D79F86",
    bg: "#FFF1EB",
  },
  angry: {
    top: "#F1627E",
    bg: "#FFECF0",
  },
};

export function MoodTrackerScreen() {
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [recentEntries, setRecentEntries] = useState<MoodEntry[]>([]);
  const [selectedEntry, setSelectedEntry] = useState<MoodEntry | null>(null);
  const [loading, setLoading] = useState(true);

  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // 0..11
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const entriesByDate = useMemo(() => {
    const map: Record<string, MoodEntry> = {};
    entries.forEach((e) => {
      if (!e.entry_date) return;
      map[e.entry_date] = e;
    });
    return map;
  }, [entries]);

  /* ==========================
     LOAD DATA
     ========================== */
  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) {
        router.push("/auth/signin");
        return;
      }

      setUserId(user.id);

      // menggunakan makeYMD agar konsisten dengan entry_date di DB
      const firstDay = makeYMD(year, month, 1);
      const lastDay = makeYMD(year, month, daysInMonth);

      const { data, error } = await supabase
        .from("mood_entries")
        .select("id, user_id, entry_date, mood, title, note")
        .eq("user_id", user.id)
        .gte("entry_date", firstDay)
        .lte("entry_date", lastDay)
        .order("entry_date", { ascending: true });

      if (error) {
        console.error("tracker mood_entries error:", error.message, error);
      }

      const all = (data as MoodEntry[]) ?? [];
      setEntries(all);

      // 3 entry terakhir (overview kanan)
      const { data: recentData, error: recentErr } = await supabase
        .from("mood_entries")
        .select("id, user_id, entry_date, mood, title, note")
        .eq("user_id", user.id)
        .order("entry_date", { ascending: false })
        .limit(3);

      if (!recentErr) {
        setRecentEntries((recentData as MoodEntry[]) ?? []);
      }

      setLoading(false);
    })();
  }, [router, month, year, daysInMonth]);

  async function handleDelete(entry: MoodEntry) {
    if (!confirm("Hapus jurnal ini?")) return;
    if (!userId) return;

    const { error } = await supabase
      .from("mood_entries")
      .delete()
      .eq("id", entry.id)
      .eq("user_id", userId);

    if (error) {
      alert("Gagal menghapus.");
      return;
    }

    setEntries((prev) => prev.filter((e) => e.id !== entry.id));
    setRecentEntries((prev) => prev.filter((e) => e.id !== entry.id));
    setSelectedEntry(null);
  }

  if (loading) {
    return (
      <section className="mt-10 md:mt-14">
        <p className="text-sm text-ruangpulih-muted">Memuat rekapan mood...</p>
      </section>
    );
  }

  const monthLabel = today
    .toLocaleDateString("en-US", { month: "long" })
    .toUpperCase();

  const hasSelection = !!selectedEntry;

  return (
    <section className="mt-10 md:mt-14">
      <h1 className="mb-10 text-center text-[28px] font-semibold leading-tight text-ruangpulih-text md:text-[48px]">
        Perasaanmu Bulan Ini
      </h1>

      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.1fr)]">
        {/* ====================== */}
        {/* KALENDER BULAN (KIRI) */}
        {/* ====================== */}
        <div className="rounded-[40px] border border-[#C7C7C7] bg-ruangpulih-mint px-6 py-8 shadow-[0_10px_25px_rgba(0,0,0,0.06)] sm:px-8 sm:py-10 md:px-10">
          <p className="mb-8 text-center text-[24px] font-medium text-ruangpulih-text sm:text-[28px] md:text-[40px]">
            {monthLabel}
          </p>

          {/* di layar kecil tidak dipaksa 7 kolom */}
          <div className="grid grid-cols-4 gap-3 sm:grid-cols-7 sm:gap-4">
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              // menggunakan makeYMD supaya sinkron dengan entry_date
              const dateStr = makeYMD(year, month, day);

              const entry = entriesByDate[dateStr];
              const mood = entry?.mood;

              const base =
                mood && isMood(mood)
                  ? MOOD_OPTIONS.find((m) => m.value === mood)
                  : undefined;

              const hasMood = !!entry && !!base;
              const isSelected = !!entry && selectedEntry?.id === entry.id;

              // kalau ada selection: mood lain sedikit transparan
              const iconOpacityClass =
                hasSelection && entry && !isSelected
                  ? "opacity-35"
                  : "opacity-100";

              const dateOpacityClass =
                hasSelection && !isSelected ? "opacity-40" : "opacity-80";

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => entry && setSelectedEntry(entry)}
                  className="flex flex-col items-center gap-1"
                  style={{
                    transform: isSelected ? "scale(1.1)" : "scale(1)",
                    transition: "transform 0.15s ease-out",
                  }}
                >
                  {/* area icon/tanggal – TANPA background putih / ring */}
                  <div className="flex h-12 w-12 items-center justify-center">
                    {hasMood && base ? (
                      <Image
                        src={base.iconSrc}
                        alt={base.label}
                        width={56}
                        height={56}
                        className={`h-12 w-12 ${iconOpacityClass}`}
                      />
                    ) : (
                      <span
                        className={`text-[14px] font-medium text-[#555555] ${dateOpacityClass}`}
                      >
                        {day}
                      </span>
                    )}
                  </div>

                  {/* angka tanggal kecil di bawah kalau ada mood */}
                  {hasMood && (
                    <span className="text-[12px] font-medium text-[#555555]">
                      {day}
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* ============================== */}
        {/* KANAN: OVERVIEW / DETAIL CARD  */}
        {/* ============================== */}
        {!selectedEntry ? (
          <div className="flex flex-col items-end gap-7">
            {recentEntries.map((entry) => {
              const mood = entry.mood;
              const base =
                mood && isMood(mood)
                  ? MOOD_OPTIONS.find((m) => m.value === mood)
                  : undefined;

              const colors =
                mood && isMood(mood)
                  ? MOOD_CARD_COLORS[mood]
                  : { top: "#E5E5E5", bg: "#F7F7F7" };

              const title =
                entry.title && entry.title.trim().length > 0
                  ? entry.title
                  : entry.note && entry.note.trim().length > 0
                  ? entry.note
                  : "Jurnal tanpa judul";

              return (
                <button
                  key={entry.id}
                  type="button"
                  onClick={() =>
                    router.push(`/mood/detail?entryId=${entry.id}`)
                  }
                  className="flex w-full flex-col overflow-hidden rounded-b-[24px] border border-[#C7C7C7] bg-transparent text-left shadow-[0_8px_20px_rgba(0,0,0,0.08)] transition hover:translate-y-[1px] md:w-[90%]"
                >
                  <div
                    className="h-[10px] w-full"
                    style={{ backgroundColor: colors.top }}
                  />
                  <div
                    className="flex flex-1 items-start justify-between rounded-b-[24px] px-5 py-4"
                    style={{ backgroundColor: colors.bg }}
                  >
                    <div className="max-w-full md:max-w-[260px]">
                      <p className="break-words text-[18px] sm:text-[22px] md:text-[27.62px] font-normal leading-snug text-ruangpulih-grey">
                        {title}
                      </p>
                    </div>
                    <div className="ml-3 flex flex-shrink-0 flex-col items-center gap-1">
                      {base && (
                        <Image
                          src={base.iconSrc}
                          alt={base.label}
                          width={40}
                          height={40}
                          className="h-10 w-10"
                        />
                      )}
                      <p className="text-[13px] font-normal text-ruangpulih-grey">
                        {formatDateShortEn(entry.entry_date)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          /* DETAIL CARD */
          <div className="flex justify-end">
            <div className="relative flex w-full max-w-[480px] flex-col rounded-[32px] border border-[#C7C7C7] bg-ruangpulih-mint px-6 py-8 shadow-[0_10px_25px_rgba(0,0,0,0.06)] sm:px-8 md:px-10">
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button text-lg font-bold text-white shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
              >
                ×
              </button>

              <h2 className="mb-6 text-center text-[22px] font-normal text-ruangpulih-text md:text-[32px]">
                Details
              </h2>

              <div className="flex flex-col text-[#444444]">
                <div className="flex items-center gap-4">
                  {selectedEntry.mood && isMood(selectedEntry.mood) && (
                    <Image
                      src={
                        MOOD_OPTIONS.find(
                          (m) => m.value === selectedEntry.mood
                        )!.iconSrc
                      }
                      alt={
                        MOOD_OPTIONS.find(
                          (m) => m.value === selectedEntry.mood
                        )!.label
                      }
                      width={32}
                      height={32}
                    />
                  )}
                  <p className="break-words text-[18px] font-normal text-ruangpulih-text md:text-[24px]">
                    {selectedEntry.title ||
                      selectedEntry.note ||
                      "Jurnal tanpa judul"}
                  </p>
                </div>

                <div className="mt-4 flex items-center gap-3 text-[14px] text-[#6A6A6A] md:text-[20px]">
                  <Image
                    src="/images/icons/calendar.png"
                    alt="Kalender"
                    width={18}
                    height={18}
                  />
                  <span>{formatDateLong(selectedEntry.entry_date)}</span>
                </div>

                <div className="mt-4 flex items-start gap-3 text-[16px] leading-relaxed text-[#6A6A6A] md:text-[20px]">
                  <Image
                    src="/images/icons/paragraph.png"
                    alt="Isi jurnal"
                    width={18}
                    height={18}
                    className="mt-1 h-4 w-4 flex-shrink-0"
                  />
                  <div className="flex-1 max-h-[260px] overflow-y-auto">
                    <p className="whitespace-pre-wrap break-words">
                      {selectedEntry.note || "Belum ada isi jurnal."}
                    </p>
                  </div>
                </div>

                <div className="mt-6 flex justify-end gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      router.push(`/mood/detail?entryId=${selectedEntry.id}`)
                    }
                    className="flex h-7 w-7 items-center justify-center"
                  >
                    <Image
                      src="/images/icons/edit.png"
                      alt="Edit"
                      width={20}
                      height={20}
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDelete(selectedEntry)}
                    className="flex h-7 w-7 items-center justify-center"
                  >
                    <Image
                      src="/images/icons/delete.png"
                      alt="Hapus"
                      width={20}
                      height={20}
                    />
                  </button>

                  <button
                    type="button"
                    className="flex h-7 w-7 items-center justify-center"
                  >
                    <Image
                      src="/images/icons/more.png"
                      alt="Lainnya"
                      width={18}
                      height={18}
                    />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
