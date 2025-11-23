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

// warna kartu overview 3 hari terakhir (sesuai spesifikasi)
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

      const firstDay = new Date(year, month, 1).toISOString().slice(0, 10);
      const lastDay = new Date(year, month + 1, 0)
        .toISOString()
        .slice(0, 10);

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

      // 3 hari kebelakang (3 entry terakhir)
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
  }, [router, month, year]);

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
        <p className="text-sm text-thera-muted">Memuat rekapan mood...</p>
      </section>
    );
  }

  /* ==========================
     RENDER
     ========================== */

  const monthLabel = today
    .toLocaleDateString("en-US", { month: "long" })
    .toUpperCase();

  const hasSelection = !!selectedEntry; // ➜ dipakai untuk atur opacity mood lain

  return (
    <section className="mt-10 md:mt-14">
      {/* Judul utama – Poppins Semibold 48 */}
      <h1 className="mb-10 text-center text-[28px] font-semibold leading-tight text-[#000000] md:text-[48px]">
        Perasaanmu Bulan Ini
      </h1>

      <div className="grid items-start gap-12 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1.1fr)]">
        {/* ====================== */}
        {/* KARTU BULAN (KIRI)     */}
        {/* ====================== */}
        <div className="rounded-[40px] border border-[#C7C7C7] bg-[#FFEFE4] px-8 py-10 shadow-[0_10px_25px_rgba(0,0,0,0.06)] md:px-10">
          {/* judul bulan – Poppins Medium 40 + gap dari atas */}
          <p className="mb-8 text-center text-[26px] font-medium text-[#000000] md:text-[40px]">
            {monthLabel}
          </p>

          <div className="grid grid-cols-7 gap-4">
            {Array.from({ length: daysInMonth }).map((_, idx) => {
              const day = idx + 1;
              const dateStr = new Date(year, month, day)
                .toISOString()
                .slice(0, 10);

              const entry = entriesByDate[dateStr];
              const mood = entry?.mood;

              const base =
                mood && isMood(mood)
                  ? MOOD_OPTIONS.find((m) => m.value === mood)
                  : undefined;

              const isSelected = !!entry && selectedEntry?.id === entry.id;
              const iconSize = isSelected ? 60 : 54;

              // kalau ada yang dipilih, mood lain dibuat lebih transparan
              const iconOpacityClass =
                hasSelection && entry && !isSelected
                  ? "opacity-25"
                  : "opacity-100";

              return (
                <button
                  key={dateStr}
                  type="button"
                  onClick={() => entry && setSelectedEntry(entry)}
                  className={`flex h-16 w-16 items-center justify-center rounded-full transition-all duration-150 ${
                    entry ? "" : "opacity-30"
                  } ${isSelected ? "scale-110" : ""}`}
                  style={{ backgroundColor: "transparent" }}
                >
                  {entry && base ? (
                    <Image
                      src={base.iconSrc}
                      alt={base.label}
                      width={iconSize}
                      height={iconSize}
                      className={`transition-opacity ${iconOpacityClass}`}
                    />
                  ) : (
                    <span className="text-[10px] text-[#bbbbbb]">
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
          // ====== MODE OVERVIEW: 3 kartu terakhir ======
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
                  {/* bar atas (weight 13-ish di figma) */}
                  <div
                    className="h-[10px] w-full"
                    style={{ backgroundColor: colors.top }}
                  />

                  {/* badan card – tinggi fleksibel, judul dibatasi lebarnya */}
                  <div
                    className="flex flex-1 items-start justify-between rounded-b-[24px] px-5 py-4"
                    style={{ backgroundColor: colors.bg }}
                  >
                    {/* judul – Poppins regular 27.62, warna 8B8B8B */}
                    <div className="max-w-[260px]">
                      <p className="text-[27.62px] font-normal leading-snug text-[#8B8B8B]">
                        {title}
                      </p>
                    </div>

                    {/* mood + tanggal – di tengah atas, tidak terdorong turun */}
                    <div className="flex flex-shrink-0 flex-col items-center gap-1">
                      {base && (
                        <Image
                          src={base.iconSrc}
                          alt={base.label}
                          width={40}
                          height={40}
                        />
                      )}
                      <p className="text-[16.57px] font-normal text-[#8B8B8B]">
                        {formatDateShortEn(entry.entry_date)}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        ) : (
          // ====== MODE DETAIL: kartu detail ======
          <div className="flex justify-end">
            <div className="relative flex w-full flex-col rounded-[32px] border border-[#C7C7C7] bg-[#FFEFE4] px-6 py-8 shadow-[0_10px_25px_rgba(0,0,0,0.06)] md:px-10">
              {/* Tombol X di pojok kanan atas dengan jarak */}
              <button
                type="button"
                onClick={() => setSelectedEntry(null)}
                className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7] text-lg font-bold text-white shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
              >
                ×
              </button>

              {/* Judul Details – Poppins Regular 32 + gap dari atas */}
              <h2 className="mb-6 text-center text-[22px] font-normal text-[#000000] md:text-[32px]">
                Details
              </h2>

              <div className="flex flex-col text-[#444444]">
                {/* bar atas: mood + judul jurnal */}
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
                  {/* judul jurnal – Poppins Regular 24 */}
                  <p className="text-[18px] font-normal text-[#000000] md:text-[24px]">
                    {selectedEntry.title ||
                      selectedEntry.note ||
                      "Jurnal tanpa judul"}
                  </p>
                </div>

                {/* tanggal – Poppins Regular 20, warna 6A6A6A */}
                <div className="mt-4 flex items-center gap-3 text-[14px] text-[#6A6A6A] md:text-[20px]">
                  <Image
                    src="/images/icons/calendar.png"
                    alt="Kalender"
                    width={18}
                    height={18}
                  />
                  <span>{formatDateLong(selectedEntry.entry_date)}</span>
                </div>

                {/* isi jurnal – Poppins Regular 20, warna 6A6A6A */}
                <div className="mt-4 flex items-start gap-3 text-[16px] leading-relaxed text-[#6A6A6A] md:text-[20px]">
                  <Image
                    src="/images/icons/paragraph.png"
                    alt="Isi jurnal"
                    width={18}
                    height={18}
                    className="mt-1 h-4 w-4 flex-shrink-0"
                  />
                  <p className="flex-1 whitespace-pre-wrap break-words">
                    {selectedEntry.note || "Belum ada isi jurnal."}
                  </p>
                </div>

                {/* ikon action di pojok kanan bawah */}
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