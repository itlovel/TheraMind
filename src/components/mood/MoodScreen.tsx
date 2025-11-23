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

function MoodSummaryDonut({
  counts,
  dominantMood,
  thickness = 58, // tetap tebal
}: MoodSummaryDonutProps & { thickness?: number }) {
  const total = (Object.keys(counts) as MoodType[]).reduce(
    (acc, key) => acc + counts[key],
    0
  );

  const ORDER: MoodType[] = ["happy", "calm", "dizzy", "angry", "sad"];

  // ukuran SVG
  const CX = 110;
  const CY = 110;
  const OUTER_RADIUS = 110;
  const STROKE_WIDTH = thickness;
  const INNER_RADIUS = OUTER_RADIUS - STROKE_WIDTH;
  const RING_RADIUS = (OUTER_RADIUS + INNER_RADIUS) / 2;

  // gap antar warna (lebih besar)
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
    <div className="relative flex h-[320px] w-[320px] items-center justify-center">
      {/* background ring putih supaya antar warna ada gap putih */}
      <svg viewBox="0 0 220 220" className="h-[270px] w-[270px]">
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

      {/* lingkaran putih tengah – diperbesar untuk bikin jarak ke donut */}
      <div className="absolute flex h-[170px] w-[170px] flex-col items-center justify-center rounded-full bg-white px-4 text-center text-[15px] leading-snug text-[#000000]">
        {total === 0 ? (
          <span>Belum ada data mood bulan ini</span>
        ) : dominant ? (
          <>
            <Image
              src={dominant.iconSrc}
              alt={dominant.label}
              width={42}
              height={42}
              className="mb-1"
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
      .limit(3);

    if (error) throw error;
    setRecentEntries((data as MoodEntry[]) ?? []);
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
  // simpan dulu mood & note hari ini
  const entryId = await saveTodayEntry();

  // kalau gagal simpan / mood belum dipilih, jangan pindah halaman
  if (!entryId || !selectedMood) return;

  // setelah berhasil, pindah ke halaman affirmation
  router.push(
    `/mood/affirmation?mood=${selectedMood}&reason=${encodeURIComponent(
      note || ""
    )}`
  );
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
        <p className="text-[32px] font-light text-[#696FC7]">{greeting}</p>
        <h1 className="mt-1 text-[38px] font-medium text-[#000000]">
          {userName}
        </h1>
      </div>

      {/* 3 kartu terakhir + panah ke recap journal */}
      <div className="flex items-center gap-20">
        <div className="flex flex-1 flex-wrap gap-20">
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
                className="flex w-[310px] flex-col overflow-hidden rounded-b-[24px] border border-[#C7C7C7] bg-transparent shadow-[0_1px_6px_rgba(0,0,0,0.14)] transition hover:translate-y-[1px]"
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
                      className="max-w-[220px] text-left text-[20px] font-normal leading-snug"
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
                    className="mt-3 text-right text-[12px] font-normal"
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
          className="flex h-16 w-16 items-center justify-center rounded-full bg-[#696FC7] shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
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
      <div className="mt-10 grid gap-10 md:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)] md:items-center">

        {/* CARD MOOD HARI INI */}
        <div className="relative rounded-[32px] border border-[#C7C7C7] bg-[#FFF3EE] px-10 pt-16 pb-8 shadow-[0_1px_6px_rgba(0,0,0,0.16)]">
          <h2 className="text-center text-[32px] font-normal text-[#262626]">
            Apa yang kamu rasakan hari ini?
          </h2>

          {/* pilihan mood – diperbesar, tanpa ring putih */}
<div className="mt-10 flex justify-center gap-10">
  {MOOD_OPTIONS.map((mood) => {
    const isSelected = selectedMood === mood.value;
    const circleColor = MOOD_CIRCLE_COLORS[mood.value];

    const size = isSelected ? 105 : 90; // mood terpilih lebih besar
    const iconSize = isSelected ? 70 : 64;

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
            backgroundColor: circleColor, // langsung warna mood, TANPA halo putih
          }}
        >
          <Image
            src={mood.iconSrc}
            alt={mood.label}
            width={iconSize}
            height={iconSize}
            className={`h-[${iconSize}px] w-[${iconSize}px]`}
          />
        </div>
      </button>
    );
  })}
</div>


          {/* area input + add image + detail */}
          <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-stretch">
            {/* textarea lebih panjang ke samping */}
            <div className="relative flex-[1.25] rounded-[24px] bg-[#F5D3C4] px-6 py-5">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ingin menulis sesuatu tentang hari ini?"
                className="h-32 w-full resize-none bg-transparent text-[19px] font-light text-[#37474F] placeholder:text-[#37474F] outline-none"
              />

              {/* ikon SEND */}
              <button
                type="button"
                onClick={handleSend}
                disabled={saving}
                className="absolute bottom-5 right-6 h-7 w-7 disabled:opacity-60"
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

            {/* kolom kanan: add image + detail – dilebarkan textarea, tombol dipersempit */}
            <div className="flex flex-[0.4] flex-col items-stretch justify-center gap-4 md:ml-4 max-w-[90px]">
              <button
                type="button"
                onClick={handleGoDetail}
                className="flex h-[72px] w-full items-center justify-center rounded-[20px] bg-[#696FC7] shadow-[0_2px_6px_rgba(0,0,0,0.22)]"
              >
                <span className="sr-only">Tambah gambar</span>
                <Image
                  src="/images/icons/add-image.png"
                  alt="Tambah gambar"
                  width={28}
                  height={28}
                  className="h-[28px] w-[28px]"
                />
              </button>

              <button
                type="button"
                onClick={handleGoDetail}
                className="h-9 w-full rounded-[999px] bg-[#696FC7] text-[16px] font-normal text-white shadow-[0_2px_5px_rgba(0,0,0,0.2)] hover:bg-[#5a61c0]"
              >
                Detail
              </button>
            </div>
          </div>

          {/* area error */}
          <div className="mt-3 min-h-[18px] text-xs text-red-600">
            {error && <span>{error}</span>}
          </div>
        </div>

        {/* CARD RINGKASAN + PANAH MENEMPEL */}
        <div className="relative flex justify-end">
          <div className="flex w-full items-center justify-end">
            <div className="flex items-center">
              {/* CARD RINGKASAN – ada jarak lebih besar dari atas card ke judul */}
<div className="w-[380px] rounded-[32px] border border-[#C7C7C7] bg-[#FFF3EE] px-8 pt-8 pb-6 shadow-[0_4px_10px_rgba(0,0,0,0.06)]">
  <h2 className="mb-4 text-center text-[24px] font-normal text-[#000000]">
    Ringkasan
  </h2>

  <div className="flex justify-center">
    <MoodSummaryDonut
      counts={summaryCounts}
      dominantMood={dominantMood}
      thickness={58}
    />
  </div>
</div>

{/* PANAH KANAN – background lebih pendek, ikon lebih besar */}
<button
  type="button"
  onClick={() => router.push("/mood/tracker")}
  className="ml-[-1px] flex h-[140px] w-[40px] items-center justify-center rounded-l-none rounded-r-[32px] border border-[#C7C7C7] bg-[#FFF3EE] shadow-[0_4px_10px_rgba(0,0,0,0.12)]"
  aria-label="Lihat rekapan mood"
>
  <svg
    viewBox="0 0 20 20"
    className="h-7 w-7"
    fill="none"
    stroke="currentColor"
    strokeWidth={2.7}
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
        </div>
      </div>
    </>
  );
}