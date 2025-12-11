"use client";

import type { JSX } from "react";
import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import { upsertTodayEntry as upsertTodayEntryApi } from "@/lib/moodApi";
import { MOOD_OPTIONS, type MoodType, isMood } from "@/types/mood";

/* ===========================
   TIPE & KONSTAN WARNA
   =========================== */

type MoodEntry = {
  id: string;
  user_id: string;
  entry_date: string; // YYYY-MM-DD
  mood: MoodType | null;
  title: string | null;
  note: string | null;
};

const CARD_TEXT_COLOR = "#8B8B8B";

// warna 3 kartu di bawah username
const MOOD_CARD_COLORS: Record<MoodType, { top: string; bg: string }> = {
  happy: {
    top: "#FF9ABB",
    bg: "#FFF0F5",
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
  sad: {
    top: "#787EE3",
    bg: "#F2F3FF",
  },
};

// warna lingkaran mood di card “Apa yang kamu rasakan hari ini?”
const MOOD_CIRCLE_COLORS: Record<MoodType, string> = {
  happy: "#FF9ABB",
  calm: "#FFA37B",
  dizzy: "#D79F86",
  angry: "#F1627E",
  sad: "#787EE3",
};

// warna segmen donut ringkasan
const MOOD_RING_COLORS: Record<MoodType, string> = {
  happy: "#FF9ABB",
  calm: "#FFA37B",
  dizzy: "#D79F86",
  angry: "#F1627E",
  sad: "#787EE3",
};

// label teks untuk ringkasan
const MOOD_LABELS: Record<MoodType, string> = {
  happy: "senang",
  calm: "tenang",
  dizzy: "bingung",
  angry: "marah",
  sad: "sedih",
};

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "Selamat Pagi,";
  if (hour >= 11 && hour < 15) return "Selamat Siang,";
  if (hour >= 15 && hour < 18) return "Selamat Sore,";
  return "Selamat Malam,";
}

/* ===========================
   DONUT UNTUK CARD RINGKASAN
   =========================== */

type MoodSummaryDonutProps = {
  counts: Record<MoodType, number>;
  dominantMood: MoodType | null;
};

function MoodSummaryDonut({ counts, dominantMood }: MoodSummaryDonutProps) {
  const thickness = 58; // tebal ring

  const total = (Object.keys(counts) as MoodType[]).reduce(
    (acc, key) => acc + counts[key],
    0
  );

  const ORDER: MoodType[] = ["happy", "calm", "dizzy", "angry", "sad"];

  // ukuran SVG (tetap, nanti diskalakan via CSS)
  const SVG_SIZE = 220;
  const CX = SVG_SIZE / 2;
  const CY = SVG_SIZE / 2;
  const OUTER_RADIUS = 110;
  const STROKE_WIDTH = thickness;
  const INNER_RADIUS = OUTER_RADIUS - STROKE_WIDTH;
  const RING_RADIUS = (OUTER_RADIUS + INNER_RADIUS) / 2;

  // gap antar warna
  const BASE_GAP_DEG = 8;

  function polarToCartesian(
    centerX: number,
    centerY: number,
    radius: number,
    angleInDegrees: number
  ) {
    const angleInRadians = ((angleInDegrees - 90) * Math.PI) / 180.0;
    return {
      x: centerX + radius * Math.cos(angleInRadians),
      y: centerY + radius * Math.sin(angleInRadians),
    };
  }

  function describeArc(
    x: number,
    y: number,
    radius: number,
    startAngle: number,
    endAngle: number
  ) {
    const start = polarToCartesian(x, y, radius, endAngle);
    const end = polarToCartesian(x, y, radius, startAngle);
    const largeArcFlag = endAngle - startAngle <= 180 ? "0" : "1";

    return [
      "M",
      start.x,
      start.y,
      "A",
      radius,
      radius,
      0,
      largeArcFlag,
      0,
      end.x,
      end.y,
    ].join(" ");
  }

  const arcs: JSX.Element[] = [];
  let currentAngle = 0;

  if (total > 0) {
    ORDER.forEach((mood) => {
      const value = counts[mood];
      if (!value) return;

      const rawAngle = (value / total) * 360;
      const gap = Math.min(BASE_GAP_DEG, rawAngle * 0.3);
      const startAngle = currentAngle + gap / 2;
      const endAngle = currentAngle + rawAngle - gap / 2;

      if (endAngle > startAngle) {
        const d = describeArc(CX, CY, RING_RADIUS, startAngle, endAngle);
        arcs.push(
          <path
            key={mood}
            d={d}
            fill="none"
            stroke={MOOD_RING_COLORS[mood]}
            strokeWidth={STROKE_WIDTH}
            strokeLinecap="round"
          />
        );
      }

      currentAngle += rawAngle;
    });
  }

  const dominant = dominantMood
    ? MOOD_OPTIONS.find((m) => m.value === dominantMood)
    : undefined;

  return (
  <div className="relative mx-auto flex aspect-square w-full max-w-[210px] sm:max-w-[240px] md:max-w-[270px] lg:max-w-[300px] items-center justify-center">
    {/* background ring putih */}
    <svg viewBox="0 0 220 220" className="h-full w-full">
      <circle
        cx={CX}
        cy={CY}
        r={RING_RADIUS}
        fill="none"
        stroke="#FFFFFF"
        strokeWidth={STROKE_WIDTH + 6}
      />
      {arcs}
    </svg>

    {/* lingkaran putih tengah */}
    <div className="absolute flex h-[58%] w-[58%] flex-col items-center justify-center rounded-full bg-white px-3 text-center text-[12px] sm:text-[13px] md:text-[14px] leading-snug text-[#000000]">
      {total === 0 ? (
        <span>Belum ada data mood bulan ini</span>
      ) : dominant ? (
        <>
          <Image
            src={dominant.iconSrc}
            alt={dominant.label}
            width={42}
            height={42}
            className="mb-1 h-[32px] w-[32px] sm:h-[38px] sm:w-[38px]"
          />
          <span>
            Sebagian besar mood kamu adalah{" "}
            <strong>{dominant.label.toLowerCase()}</strong>
          </span>
        </>
      ) : null}
    </div>
  </div>
);
}

/* ===========================
   MAIN COMPONENT
   =========================== */

export default function MoodScreen() {
  const router = useRouter();

  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState("Pengguna");

  const [selectedMood, setSelectedMood] = useState<MoodType | null>(null);
  const [note, setNote] = useState("");
  const [todayEntryId, setTodayEntryId] = useState<string | null>(null);

  const [recentEntries, setRecentEntries] = useState<MoodEntry[]>([]);
  const [summaryCounts, setSummaryCounts] = useState<Record<MoodType, number>>({
    happy: 0,
    calm: 0,
    dizzy: 0,
    angry: 0,
    sad: 0,
  });

  const [loadingPage, setLoadingPage] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showAnalyzing, setShowAnalyzing] = useState(false);

  const greeting = useMemo(() => getGreeting(), []);
  const todayYMD = useMemo(
    () => new Date().toISOString().slice(0, 10),
    []
  );

  /* ============ INIT: user + data ============ */
  useEffect(() => {
    (async () => {
      try {
        setLoadingPage(true);
        setError(null);

        const {
          data: { user },
          error,
        } = await supabase.auth.getUser();
        if (error) throw error;
        if (!user) {
          router.push("/auth/signin");
          return;
        }

        setUserId(user.id);
        setUserName(
          (user.user_metadata?.full_name as string) ||
            (user.user_metadata?.name as string) ||
            user.email?.split("@")[0] ||
            "Pengguna"
        );

        await Promise.all([
          loadTodayEntry(user.id, todayYMD),
          loadRecentEntries(user.id),
          loadMonthlySummary(user.id),
        ]);
      } catch (err: any) {
        console.error("init mood error:", err?.message, err);
        setError(err?.message || "Gagal memuat data mood.");
      } finally {
        setLoadingPage(false);
      }
    })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, todayYMD]);

  async function loadTodayEntry(uid: string, dateYMD: string) {
    const { data, error } = await supabase
      .from("mood_entries")
      .select("id, entry_date, mood, note")
      .eq("user_id", uid)
      .eq("entry_date", dateYMD)
      .maybeSingle();

    if (error && error.code !== "PGRST116") {
      throw error;
    }

    if (data) {
      const entry = data as MoodEntry;
      setTodayEntryId(entry.id);
      if (isMood(entry.mood)) setSelectedMood(entry.mood);
      setNote(entry.note ?? "");
    }
  }

  async function loadRecentEntries(uid: string) {
  const { data, error } = await supabase
    .from("mood_entries")
    .select("id, entry_date, mood, title, note")
    .eq("user_id", uid)
    .order("entry_date", { ascending: false })
    .limit(30); // ambil lebih banyak dulu, nanti kita pilah di client

  if (error) throw error;

  const rows = (data ?? []) as MoodEntry[];

  // Ambil maksimal 3 entri dengan tanggal berbeda (3 hari terakhir)
  const uniqueByDate: MoodEntry[] = [];
  const seenDates = new Set<string>();

  for (const row of rows) {
    if (!row.entry_date) continue;

    if (seenDates.has(row.entry_date)) {
      // sudah ada card untuk tanggal ini, lewati
      continue;
    }

    uniqueByDate.push(row);
    seenDates.add(row.entry_date);

    if (uniqueByDate.length >= 3) break;
  }

  setRecentEntries(uniqueByDate);
}

  async function loadMonthlySummary(uid: string) {
    const now = new Date();
    const firstDay = new Date(now.getFullYear(), now.getMonth(), 1)
      .toISOString()
      .slice(0, 10);
    const lastDay = now.toISOString().slice(0, 10);

    const { data, error } = await supabase
      .from("mood_entries")
      .select("mood")
      .eq("user_id", uid)
      .gte("entry_date", firstDay)
      .lte("entry_date", lastDay);

    if (error) throw error;

    const counts: Record<MoodType, number> = {
      happy: 0,
      calm: 0,
      dizzy: 0,
      angry: 0,
      sad: 0,
    };

    (data ?? []).forEach((row: { mood: MoodType | null }) => {
      if (row.mood && isMood(row.mood)) {
        counts[row.mood] = counts[row.mood] + 1;
      }
    });

    setSummaryCounts(counts);
  }

  const totalSummary = useMemo(
    () =>
      (Object.keys(summaryCounts) as MoodType[]).reduce(
        (acc, key) => acc + summaryCounts[key],
        0
      ),
    [summaryCounts]
  );

  const dominantMood: MoodType | null = useMemo(() => {
    if (totalSummary === 0) return null;
    let maxMood: MoodType = "happy";
    let maxCount = -1;
    (Object.keys(summaryCounts) as MoodType[]).forEach((m) => {
      if (summaryCounts[m] > maxCount) {
        maxCount = summaryCounts[m];
        maxMood = m;
      }
    });
    return maxMood;
  }, [summaryCounts, totalSummary]);

  /* ============ SAVE (SEND / DETAIL) ============ */

  async function saveTodayEntry(): Promise<string | null> {
    if (!selectedMood) {
      setError("Pilih mood terlebih dahulu.");
      return null;
    }

    if (!userId) {
      setError("User tidak ditemukan.");
      return null;
    }

    try {
      setSaving(true);
      setError(null);

      const { entryId, error } = await upsertTodayEntryApi({
        userId,
        dateYMD: todayYMD,
        mood: selectedMood,
        note,
      });

      if (error) {
        console.error("saveTodayEntry / upsertTodayEntry error:", {
          message: error.message,
          details: error.details,
          hint: error.hint,
          code: error.code,
        });
        setError(error.message || "Gagal menyimpan mood hari ini.");
        return null;
      }

      if (entryId) {
        await Promise.all([
          loadRecentEntries(userId),
          loadMonthlySummary(userId),
        ]);

        setNote("");
        setTodayEntryId(entryId);
        return entryId;
      }

      return null;
    } catch (err: any) {
      console.error("saveTodayEntry error:", err);
      setError(err?.message || "Gagal menyimpan mood hari ini.");
      return null;
    } finally {
      setSaving(false);
    }
  }

  async function handleSend() {
  // pastikan mood sudah dipilih
  if (!selectedMood) {
    setError("Pilih mood terlebih dahulu.");
    return;
  }

  // tampilkan popup "menganalisis"
  setShowAnalyzing(true);

  const entryId = await saveTodayEntry();

  // jika gagal menyimpan, tutup popup dan jangan redirect
  if (!entryId) {
    setShowAnalyzing(false);
    return;
  }

  const reasonParam = encodeURIComponent(note || "");
  const moodParam = selectedMood;

  // beri sedikit jeda biar popup sempat kelihatan
  setTimeout(() => {
    router.push(`/mood/affirmation?mood=${moodParam}&reason=${reasonParam}`);
    // tidak perlu setShowAnalyzing(false) karena akan pindah halaman
  }, 800); // boleh kamu ubah durasinya (ms)
}

  async function handleGoDetail() {
    const entryId = await saveTodayEntry();
    if (entryId) {
      router.push(`/mood/detail?entryId=${entryId}`);
    }
  }

  if (loadingPage) {
    return (
      <div className="py-10">
        <p className="text-sm text-thera-muted">Memuat mood kamu...</p>
      </div>
    );
  }

  /* ===========================
     RENDER UI
     =========================== */

  return (
    <>
      {/* Greeting + nama user */}
      <div className="mb-8">
        <p className="text-[28px] sm:text-[32px] font-light text-[#696FC7]">
          {greeting}
        </p>
        <h1 className="mt-1 text-[34px] sm:text-[38px] font-medium text-[#000000]">
          {userName}
        </h1>
      </div>

      {/* 3 kartu terakhir + panah ke recap journal */}
      <div className="flex flex-wrap items-center gap-6 md:gap-10">
  <div className="flex flex-1 flex-wrap gap-6 md:gap-8">
    {recentEntries.map((entry) => {
      const mood = entry.mood && isMood(entry.mood) ? entry.mood : null;

      const moodOption = mood
        ? MOOD_OPTIONS.find((m) => m.value === mood)
        : undefined;

      const cardColors = mood
        ? MOOD_CARD_COLORS[mood]
        : { top: "#E5E5E5", bg: "#F7F7F7" };

      const dateObj = new Date(entry.entry_date);
      const dateLabel = dateObj.toLocaleDateString("id-ID", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });

      const titleText =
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
          className="flex w-full max-w-[310px] flex-col overflow-hidden rounded-b-[24px] border border-[#C7C7C7] bg-transparent shadow-[0_1px_6px_rgba(0,0,0,0.14)] transition hover:translate-y-[1px]"
        >
          {/* bar atas */}
          <div
            className="h-[10px] w-full"
            style={{ backgroundColor: cardColors.top }}
          />

          {/* badan card */}
          <div
            className="flex flex-1 flex-col justify-between rounded-b-[24px] px-5 py-4"
            style={{ backgroundColor: cardColors.bg }}
          >
            <div className="flex items-center justify-between gap-3">
              <p
                className="max-w-[220px] text-left text-[18px] sm:text-[20px] font-normal leading-snug"
                style={{ color: CARD_TEXT_COLOR }}
              >
                {titleText}
              </p>

              {moodOption && (
                <Image
                  src={moodOption.iconSrc}
                  alt={moodOption.label}
                  width={32}
                  height={32}
                  className="h-8 w-8"
                />
              )}
            </div>

            <p
              className="mt-3 text-right text-[11px] sm:text-[12px] font-normal"
              style={{ color: CARD_TEXT_COLOR }}
            >
              {dateLabel}
            </p>
          </div>
        </button>
      );
    })}
  </div>

  {/* tombol panah ke recap mood journal */}
  <button
    type="button"
    onClick={() => router.push("/mood/recap")}
    className="ml-auto flex h-16 w-16 flex-none items-center justify-center rounded-full bg-[#696FC7] shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
  >
    <span className="sr-only">Lihat rekapan mood</span>
    <svg
      viewBox="0 0 20 20"
      className="h-8 w-8 text-white"
      fill="none"
      stroke="currentColor"
      strokeWidth={2.4}
    >
      <path
        d="M7 5l5 5-5 5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  </button>
</div>

      {/* bawah: card mood hari ini + card ringkasan */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] lg:items-center">
        {/* CARD MOOD HARI INI */}
        <section className="relative rounded-[32px] border border-[#C7C7C7] bg-[#FFF3EE] px-5 pt-10 pb-8 shadow-[0_1px_6px_rgba(0,0,0,0.16)] sm:px-7 sm:pt-12 lg:px-10 lg:pt-16">
          <h2 className="text-center text-[24px] sm:text-[28px] lg:text-[32px] font-normal text-[#262626]">
            Apa yang kamu rasakan hari ini?
          </h2>

          {/* pilihan mood – responsive, bisa wrap */}
          <div className="mt-8 flex flex-wrap justify-center gap-6 sm:mt-10 sm:gap-8 lg:gap-10">
            {MOOD_OPTIONS.map((mood) => {
  const isSelected = selectedMood === mood.value;
  const circleColor = MOOD_CIRCLE_COLORS[mood.value];

  const baseSize = 90;
  const selectedSize = 100;
  const size = isSelected ? selectedSize : baseSize;
  const iconSize = size - 14; // margin tipis di tepi

  return (
    <button
      key={mood.value}
      type="button"
      onClick={() => setSelectedMood(mood.value)}
      className="flex items-center justify-center transition-transform"
      style={{
        transform: isSelected ? "scale(1.06)" : "scale(1)",
      }}
    >
      <div
        className="flex items-center justify-center rounded-full shadow-[0_3px_8px_rgba(0,0,0,0.16)]"
        style={{
          width: size,
          height: size,
          backgroundColor: circleColor,
        }}
      >
        <Image
          src={mood.iconSrc}
          alt={mood.label}
          width={iconSize}
          height={iconSize}
          className="h-full w-full"
        />
      </div>
    </button>
  );
})}

          </div>

          {/* area input + add image + detail */}
          <div className="mt-8 flex flex-col gap-6 md:mt-10 md:flex-row md:items-stretch">
            {/* textarea melebar, tetap di dalam card */}
            <div className="relative w-full flex-1 rounded-[24px] bg-[#F5D3C4] px-4 py-4 sm:px-6 sm:py-5">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ingin menulis sesuatu tentang hari ini?"
                className="min-h-[110px] w-full resize-none bg-transparent text-sm sm:text-[15px] md:text-base font-light text-[#37474F] placeholder:text-[#37474F] outline-none"
              />

              {/* ikon SEND */}
              <button
  type="button"
  onClick={handleSend}
  disabled={saving || showAnalyzing}
  className="absolute bottom-4 right-5 h-7 w-7 disabled:opacity-60"
>
                <Image
                  src="/images/icons/send.png"
                  alt="Kirim"
                  width={28}
                  height={28}
                  className="h-7 w-7"
                />
              </button>
            </div>

            {/* kolom kanan: add image + detail */}
            {/* kolom kanan: add image + detail */}
<div className="mt-2 flex w-full max-w-[120px] flex-col items-stretch gap-4 self-center md:mt-0 md:ml-6 md:self-stretch">
  <button
    type="button"
    onClick={handleGoDetail}
    className="flex h-[84px] w-full items-center justify-center rounded-[24px] bg-[#696FC7] shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
  >
    <span className="sr-only">Tambah gambar</span>
    <Image
      src="/images/icons/add-image.png"
      alt="Tambah gambar"
      width={40}
      height={40}
      className="h-[40px] w-[40px]"
    />
  </button>

  <button
    type="button"
    onClick={handleGoDetail}
    className="h-11 w-full rounded-[999px] bg-[#696FC7] text-sm font-medium text-white shadow-[0_2px_5px_rgba(0,0,0,0.2)] hover:bg-[#5a61c0]"
  >
    Detail
  </button>
</div>

          </div>

          {/* area error */}
          <div className="mt-3 min-h-[18px] text-xs text-red-600">
            {error && <span>{error}</span>}
          </div>
        </section>

        {/* CARD RINGKASAN + PANAH MENEMPEL */}
        <section className="relative mt-4 flex justify-center lg:mt-0 lg:justify-center">
  <div className="flex w-full max-w-[420px] items-center justify-center">
    <div className="flex w-full items-center">
      {/* CARD RINGKASAN */}
      <div className="flex-1 rounded-[32px] border border-[#C7C7C7] bg-[#FFF3EE] px-6 pt-6 pb-6 shadow-[0_4px_10px_rgba(0,0,0,0.06)] sm:px-8 sm:pt-8 sm:pb-6">
        <h2 className="mb-4 text-center text-[20px] sm:text-[22px] lg:text-[24px] font-normal text-[#000000]">
          Ringkasan
        </h2>

        <div className="flex justify-center">
          <MoodSummaryDonut
            counts={summaryCounts}
            dominantMood={dominantMood}
          />
        </div>

        {/* tidak ada teks paragraf di bawah donut */}
      </div>

      {/* PANAH PIL MENEMPEL, TANPA GAP, BACKGROUND SAMA DENGAN CARD */}
      <button
        type="button"
        onClick={() => router.push("/mood/tracker")}
        className="flex h-[150px] w-[30px] flex-none items-center justify-center rounded-l-none rounded-r-[35px] border border-[#C7C7C7] border-l-0 bg-[#FFF3EE] shadow-[0_2px_6px_rgba(0,0,0,0.2)]">
        <span className="sr-only">Lihat rekapan mood</span>
        <svg
          viewBox="0 0 20 20"
          className="h-6 w-6 text-[#333333]"
          fill="none"
          stroke="currentColor"
          strokeWidth={2.4}
        >
          <path
            d="M7 5l5 5-5 5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  </div>
</section>
      </div>

      {showAnalyzing && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/30 backdrop-blur-[1px]">
    <div className="flex w-[260px] flex-col items-center gap-3 rounded-3xl bg-[#FFEFE4] px-6 py-8 shadow-[0_10px_30px_rgba(0,0,0,0.25)]">
      {/* "spinner" sederhana */}
      <div className="h-10 w-10 rounded-full border-4 border-[#696FC7]/30 border-t-[#696FC7] animate-spin" />
      <p className="mt-1 text-center text-[16px] font-medium text-[#3A3A3A]">
        Menganalisis mood kamu...
      </p>
      <p className="text-center text-[12px] text-[#7A7A7A]">
        Tunggu sebentar, kami sedang menyiapkan afirmasi yang cocok untukmu.
      </p>
    </div>
  </div>
)}
    </>
  );
}
