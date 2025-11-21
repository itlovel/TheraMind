"use client";

import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";

type MoodType = "happy" | "calm" | "dizzy" | "angry" | "sad";

type MoodEntry = {
  id: string;
  user_id: string;
  entry_date: string; // "YYYY-MM-DD"
  mood: MoodType | null;
  note: string | null;
};

const MOOD_OPTIONS: { value: MoodType; label: string; iconSrc: string }[] = [
  { value: "happy", label: "Senang", iconSrc: "/images/moods/happy.png" },
  { value: "calm", label: "Tenang", iconSrc: "/images/moods/calm.png" },
  { value: "dizzy", label: "Pusing", iconSrc: "/images/moods/dizzy.png" },
  { value: "angry", label: "Kesal", iconSrc: "/images/moods/angry.png" },
  { value: "sad", label: "Sedih", iconSrc: "/images/moods/sad.png" },
];

// warna utama per mood (buat header card mini & donut)
const MOOD_COLORS: Record<MoodType, string> = {
  happy: "#F2AEBB",
  calm: "#A7AAE1",
  dizzy: "#F5D3C4",
  angry: "#F2AEBB",
  sad: "#A7AAE1",
};

function isMood(val: any): val is MoodType {
  return ["happy", "calm", "dizzy", "angry", "sad"].includes(val);
}

function getGreeting() {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 11) return "Selamat Pagi,";
  if (hour >= 11 && hour < 15) return "Selamat Siang,";
  if (hour >= 15 && hour < 18) return "Selamat Sore,";
  return "Selamat Malam,";
}

export default function MoodScreen() {
  const router = useRouter();

  const [userId, setUserId] = useState<string | null>(null);
  const [userName, setUserName] = useState<string>("Pengguna");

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

  // ====== LOAD USER + DATA ======
  useEffect(() => {
    async function init() {
      try {
        setLoadingPage(true);
        setError(null);

        const {
          data: { user },
          error: userError,
        } = await supabase.auth.getUser();

        if (userError) throw userError;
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
        console.error("init mood error:", err);
        setError(err.message || "Gagal memuat data mood.");
      } finally {
        setLoadingPage(false);
      }
    }

    init();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [router, todayYMD]);

  async function loadTodayEntry(uid: string, dateYMD: string) {
    const { data, error } = await supabase
      .from("mood_entries")
      .select("*")
      .eq("user_id", uid)
      .eq("entry_date", dateYMD)
      .maybeSingle();

    // PGRST116 = no rows
    if (error && error.code !== "PGRST116") throw error;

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
      .select("*")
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

    (data ?? []).forEach((row: { mood: string | null }) => {
      if (row.mood && isMood(row.mood)) {
        const m = row.mood as MoodType;
        counts[m] = counts[m] + 1;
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

  const donutStyle: CSSProperties = useMemo(() => {
    if (totalSummary === 0) {
      return { backgroundColor: "#E5E5E5" };
    }

    let offset = 0;
    const segments: string[] = [];

    (Object.keys(summaryCounts) as MoodType[]).forEach((mood) => {
      const value = summaryCounts[mood];
      if (!value) return;

      const start = offset * 360;
      const end = (offset + value / totalSummary) * 360;
      segments.push(`${MOOD_COLORS[mood]} ${start}deg ${end}deg`);
      offset += value / totalSummary;
    });

    return {
      backgroundImage: `conic-gradient(${segments.join(",")})`,
    };
  }, [summaryCounts, totalSummary]);

  // ====== SAVE MOOD & NOTE ======
  async function handleSaveToday(goToDetail?: boolean) {
    if (!userId) return;
    if (!selectedMood) {
      setError("Pilih mood terlebih dahulu.");
      return;
    }

    try {
      setSaving(true);
      setError(null);

      let entryId = todayEntryId;

      if (todayEntryId) {
        const { error } = await supabase
          .from("mood_entries")
          .update({
            mood: selectedMood,
            note,
          })
          .eq("id", todayEntryId);

        if (error) throw error;
      } else {
        const { data, error } = await supabase
          .from("mood_entries")
          .insert({
            user_id: userId,
            entry_date: todayYMD,
            mood: selectedMood,
            note,
          })
          .select("id")
          .single();

        if (error) throw error;
        entryId = (data as { id: string }).id;
        setTodayEntryId(entryId);
      }

      // refresh preview & ringkasan (3 hari & 1 bulan)
      await Promise.all([
        loadRecentEntries(userId),
        loadMonthlySummary(userId),
      ]);

      if (goToDetail && entryId) {
        router.push(`/journal/${entryId}`);
      }
    } catch (err: any) {
      console.error("handleSaveToday error:", err);
      setError(err.message || "Gagal menyimpan mood hari ini.");
    } finally {
      setSaving(false);
    }
  }

  // ====== UI ======
  if (loadingPage) {
    return (
      <div className="py-10">
        <p className="text-sm text-thera-muted">Memuat mood kamu...</p>
      </div>
    );
  }

  return (
    <>
      {/* Greeting */}
      <div className="mb-6">
        <p className="text-sm text-thera-muted">{greeting}</p>
        <h1 className="mt-1 text-2xl font-semibold text-foreground">
          {userName}
        </h1>
      </div>

      {/* 3 kartu mood terakhir + panah */}
      <div className="flex items-center gap-4">
        <div className="flex flex-1 flex-wrap gap-4">
          {recentEntries.map((entry) => {
            const mood = entry.mood;
            const option =
              mood && isMood(mood)
                ? MOOD_OPTIONS.find((m) => m.value === mood)
                : undefined;

            const headerColor =
              (mood && isMood(mood) && MOOD_COLORS[mood]) || "#F5D3C4";

            return (
              <div
                key={entry.id}
                className="flex w-[220px] flex-col overflow-hidden rounded-[18px] bg-white shadow-[0_8px_20px_rgba(0,0,0,0.06)]"
              >
                {/* strip warna atas */}
                <div
                  className="h-2 w-full"
                  style={{ backgroundColor: headerColor }}
                />
                <button
                  type="button"
                  onClick={() => router.push(`/journal/${entry.id}`)}
                  className="flex flex-1 items-center justify-between px-4 py-3 text-left"
                >
                  <div className="mr-2 flex-1">
                    <p className="max-w-[140px] overflow-hidden text-ellipsis text-xs font-medium text-foreground">
                      {entry.note && entry.note.trim().length > 0
                        ? entry.note
                        : "Jurnal tanpa judul"}
                    </p>
                    <p className="mt-1 text-[10px] text-thera-muted">
                      {new Date(entry.entry_date).toLocaleDateString("id-ID", {
                        weekday: "short",
                        day: "numeric",
                        month: "short",
                      })}
                    </p>
                  </div>

                  {option && (
                    <div className="flex h-9 w-9 items-center justify-center">
                      <Image
                        src={option.iconSrc}
                        alt={option.label}
                        width={32}
                        height={32}
                        className="h-8 w-8"
                      />
                    </div>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* panah ke daftar jurnal lengkap */}
        <button
          type="button"
          className="flex h-12 w-12 items-center justify-center rounded-full bg-[#696FC7] text-white shadow-md"
          onClick={() => router.push("/journal")}
        >
          <span className="sr-only">Lihat semua jurnal</span>
          <svg
            viewBox="0 0 20 20"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
          >
            <path
              d="M7 5l5 5-5 5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* Bagian bawah: card mood & ringkasan */}
      <div className="mt-10 grid gap-8 md:grid-cols-2">
        {/* ==== CARD MOOD HARI INI (kiri) ==== */}
        <div className="rounded-[32px] bg-[#F5D3C4]/60 p-8 shadow-[0_18px_45px_rgba(0,0,0,0.06)]">
          <h2 className="text-lg font-semibold text-foreground">
            Apa yang kamu rasakan hari ini?
          </h2>

          {/* pilihan mood: icon tanpa background putih */}
          <div className="mt-6 flex gap-4">
            {MOOD_OPTIONS.map((mood) => {
              const isSelected = selectedMood === mood.value;
              return (
                <button
                  key={mood.value}
                  type="button"
                  onClick={() => setSelectedMood(mood.value)}
                  className={`flex h-14 w-14 items-center justify-center rounded-full transition ${
                    isSelected ? "ring-4 ring-[#F2AEBB]" : ""
                  }`}
                >
                  <Image
                    src={mood.iconSrc}
                    alt={mood.label}
                    width={44}
                    height={44}
                    className="h-11 w-11"
                  />
                </button>
              );
            })}
          </div>

          {/* area tulis + ikon foto + tombol Detail */}
          <div className="mt-6 grid gap-4 md:grid-cols-[minmax(0,1.6fr)_auto]">
            {/* text area dengan ikon pesawat di kanan bawah */}
            <div className="relative rounded-[24px] bg-[#F2AEBB]/40 p-4">
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Ingin menulis sesuatu tentang hari ini?"
                className="h-28 w-full resize-none bg-transparent text-sm text-foreground outline-none"
              />
              {/* ikon kirim (pesawat) */}
              <button
                type="button"
                onClick={() => handleSaveToday(false)}
                disabled={saving}
                className="absolute bottom-4 right-4 flex h-8 w-8 items-center justify-center rounded-full bg-white shadow-md disabled:opacity-60"
              >
                <svg
                  viewBox="0 0 20 20"
                  className="h-4 w-4 rotate-45 text-black"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    d="M4 10l12-6-6 12-1-5-5-1z"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            </div>

            {/* kolom kanan: ikon foto + tombol Detail */}
            <div className="flex flex-col items-center justify-between gap-3">
              {/* ikon tambah gambar (pakai Image) */}
              <button
                type="button"
                onClick={() => handleSaveToday(true)}
                className="flex h-14 w-14 items-center justify-center rounded-[18px] bg-[#696FC7] shadow-md"
              >
                <span className="sr-only">Tambah gambar / ke detail</span>
                <Image
                  src="/images/icons/add-image.png" // ganti dengan file ikon kamu
                  alt="Tambah gambar"
                  width={24}
                  height={24}
                  className="h-6 w-6"
                />
              </button>

              {/* tombol Detail */}
              <button
                type="button"
                onClick={() => handleSaveToday(true)}
                className="rounded-[14px] bg-white px-5 py-2 text-xs font-medium text-foreground shadow-sm hover:bg-[#F4F4FF]"
              >
                Detail
              </button>
            </div>
          </div>

          {/* error text di kiri bawah card */}
          <div className="mt-3 min-h-[18px] text-xs text-red-600">
            {error && <span>{error}</span>}
          </div>
        </div>

        {/* ==== CARD RINGKASAN (kanan) ==== */}
        <div className="relative rounded-[32px] bg-[#FDF5F0] p-8 shadow-[0_18px_45px_rgba(0,0,0,0.06)]">
          <h2 className="text-center text-sm font-semibold text-foreground">
            Ringkasan
          </h2>

          <div className="mt-6 flex flex-col items-center justify-center gap-6 md:flex-row md:items-center md:justify-between">
            {/* donut */}
            <div className="flex items-center justify-center">
              <div
                className="relative flex h-44 w-44 items-center justify-center rounded-full"
                style={donutStyle}
              >
                <div className="flex h-24 w-24 flex-col items-center justify-center rounded-full bg-white px-3 text-center text-[11px] leading-snug text-foreground">
                  {totalSummary === 0 ? (
                    <span>Belum ada data mood bulan ini</span>
                  ) : dominantMood ? (
                    <>
                      <Image
                        src={
                          MOOD_OPTIONS.find((m) => m.value === dominantMood)!
                            .iconSrc
                        }
                        alt={
                          MOOD_OPTIONS.find((m) => m.value === dominantMood)!
                            .label
                        }
                        width={32}
                        height={32}
                        className="mb-1 h-8 w-8"
                      />
                      <span>
                        Sebagian besar mood kamu adalah{" "}
                        <strong>
                          {
                            MOOD_OPTIONS.find(
                              (m) => m.value === dominantMood
                            )!.label
                          }
                        </strong>
                      </span>
                    </>
                  ) : null}
                </div>
              </div>
            </div>

            {/* legend kanan */}
            <div className="space-y-2 text-sm">
              {(Object.keys(summaryCounts) as MoodType[]).map((mood) => (
                <div
                  key={mood}
                  className="flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-2">
                    <span
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: MOOD_COLORS[mood] }}
                    />
                    <span>
                      {MOOD_OPTIONS.find((m) => m.value === mood)?.label}
                    </span>
                  </div>
                  <span className="text-xs text-thera-muted">
                    {summaryCounts[mood]} hari
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* “pill” panah di sisi kanan card seperti di Figma */}
          <button
            type="button"
            onClick={() => router.push("/journal")}
            className="absolute top-1/2 right-[-18px] flex h-16 w-10 -translate-y-1/2 items-center justify-center rounded-[999px] bg-[#F5D3C4] shadow-md"
          >
            <span className="sr-only">Lihat ringkasan lain</span>
            <svg
              viewBox="0 0 20 20"
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              strokeWidth={2}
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
    </>
  );
}
