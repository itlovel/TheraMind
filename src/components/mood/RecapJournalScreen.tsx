"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "@/lib/supabaseClient";
import {
  MOOD_OPTIONS,
  type MoodType,
  isMood,
} from "@/types/mood";

type MoodEntry = {
  id: string;
  user_id: string;
  entry_date: string;
  mood: MoodType | null;
  title: string | null;
  note: string | null;
};

// warna kartu recap – sesuai mapping terbaru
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

function formatDateIdShort(dateStr: string) {
  const d = new Date(dateStr);
  return d.toLocaleDateString("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "short",
  });
}

export function RecapJournalScreen() {
  const router = useRouter();
  const [entries, setEntries] = useState<MoodEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();
      if (!user) {
        router.push("/auth/signin");
        return;
      }

      const { data, error } = await supabase
        .from("mood_entries")
        .select("id, user_id, entry_date, mood, title, note")
        .eq("user_id", user.id)
        .order("entry_date", { ascending: true });

      if (error) {
        console.error(error);
      }

      setEntries((data as MoodEntry[]) ?? []);
      setLoading(false);
    })();
  }, [router]);

  if (loading) {
    return (
      <section className="mt-10 md:mt-14">
        <p className="text-sm text-thera-muted">
          Memuat kumpulan jurnal digitalmu...
        </p>
      </section>
    );
  }

  return (
    <section className="mt-10 md:mt-14">
      {/* Judul – Poppins semibold 48px, center */}
      <h1 className="mb-10 text-center text-[48px] font-semibold leading-tight text-[#000000]">
        Kumpulan Jurnal Digitalmu
      </h1>

      {/* Grid: 5 kolom di desktop */}
      <div className="grid gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
        {entries.map((entry) => {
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
              ? entry.title.trim()
              : "Jurnal tanpa judul";

          const fullText = (entry.note || "").trim();
          let snippet = fullText;
          if (snippet.length > 90) {
            snippet = snippet.slice(0, 90).trimEnd() + "...";
          }

          return (
            <button
              key={entry.id}
              type="button"
              onClick={() => router.push(`/mood/detail?entryId=${entry.id}`)}
              className="flex h-full flex-col overflow-hidden rounded-b-[24px] border border-[#C7C7C7] bg-white text-left shadow-[0_10px_24px_rgba(0,0,0,0.08)] transition hover:-translate-y-[2px]"
            >
              {/* bar atas warna pekat – tinggi 10, tanpa sudut melengkung */}
              <div
                className="h-[10px] w-full"
                style={{ backgroundColor: colors.top }}
              />

              {/* badan kartu – hanya sudut bawah yang melengkung mengikuti container */}
              <div
                className="flex flex-1 flex-col px-4 pb-4 pt-4"
                style={{ backgroundColor: colors.bg }}
              >
                {/* judul + icon mood */}
                <div className="mb-3 flex items-start justify-between gap-2">
                  <p className="max-w-[170px] text-[15px] font-medium leading-snug text-[#000000]">
                    {title}
                  </p>
                  {base && (
                    <Image
                      src={base.iconSrc}
                      alt={base.label}
                      width={28}
                      height={28}
                    />
                  )}
                </div>

                {/* sneak peek isi jurnal */}
                <p className="mb-4 text-[12px] leading-snug text-[#8B8B8B]">
                  {snippet || "Belum ada isi jurnal..."}
                </p>

                {/* tanggal + ikon kalender di bawah kiri */}
                <div className="mt-auto flex items-center gap-2 text-[12px] font-medium text-[#000000]">
                  <Image
                    src="/images/icons/calendar.png"
                    alt="Kalender"
                    width={14}
                    height={14}
                  />
                  <span>{formatDateIdShort(entry.entry_date)}</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}