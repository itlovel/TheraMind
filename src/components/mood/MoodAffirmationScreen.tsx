"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useRouter } from "next/navigation";
import { MOOD_OPTIONS, type MoodType, isMood } from "@/types/mood";

/* ============================
   Konfigurasi per mood
   ============================ */

type AffirmationConfig = {
  title: string;
  circleBg: string;
  centerText: string;
  affirmations: { text: string; bg: string }[];
};

const AFFIRMATION_CONFIG: Record<MoodType, AffirmationConfig> = {
  happy: {
    title: "Wah, kamu lagi bahagia yaa",
    circleBg: "#FFF0F5",
    centerText: "Nikmati momen bahagia ini",
    affirmations: [
      { text: "Kamu berhak merasa bahagia sepenuhnya.", bg: "#F2AEBB" },
      { text: "Syukuri hal-hal kecil yang bikin kamu tersenyum.", bg: "#F2AEBB" },
      { text: "Bagikan energimu ke orang lain seperlunya saja.", bg: "#A7ACEC" },
      { text: "Tidak apa-apa istirahat di tengah euforia.", bg: "#F2AEBB" },
      { text: "Kamu sudah melangkah sejauh ini, hebat!", bg: "#F5D3C4" },
      {
        text: "Simpan momen ini sebagai pengingat di hari-hari berat.",
        bg: "#A7ACEC",
      },
    ],
  },
  calm: {
    title: "Oh, kamu lagi tenang yaa",
    circleBg: "#FFF0EA",
    centerText: "Rasa tenang ini boleh kamu nikmati",
    affirmations: [
      { text: "Tarik napas pelan, rasakan tubuhmu rileks.", bg: "#F2AEBB" },
      {
        text: "Tidak semua hal perlu segera diselesaikan sekarang.",
        bg: "#F2AEBB",
      },
      { text: "Kamu boleh bergerak pelan, sesuai ritmemu.", bg: "#A7ACEC" },
      { text: "Tenang juga adalah bentuk produktif untuk jiwa.", bg: "#F2AEBB" },
      {
        text: "Terima kasih sudah menjaga dirimu sampai sejauh ini.",
        bg: "#F5D3C4",
      },
      { text: "Nikmati jeda ini sebelum kembali melangkah.", bg: "#A7ACEC" },
    ],
  },
  dizzy: {
    title: "Oh, kamu lagi gugup yaa",
    circleBg: "#FFF1EB",
    centerText: "Kamu sedang mengejar sesuatu",
    affirmations: [
      { text: "Semua akan baik-baik saja.", bg: "#F2AEBB" },
      { text: "Kamu akan baik-baik saja.", bg: "#F2AEBB" },
      { text: "Gugup itu wajar. Biarkan rasa gugup itu ada.", bg: "#A7ACEC" },
      { text: "Lakukan yang kamu bisa.", bg: "#F2AEBB" },
      {
        text: "Kamu sudah melakukan yang terbaik untuk ini.",
        bg: "#F5D3C4",
      },
      { text: "Satu langkah demi satu langkah.", bg: "#A7ACEC" },
    ],
  },
  angry: {
    title: "Oh, kamu lagi kesal yaa",
    circleBg: "#FFECF0",
    centerText: "Marah juga perasaan yang valid.",
    affirmations: [
      {
        text: "Tarik jarak sebentar, kamu tidak harus merespons sekarang.",
        bg: "#F2AEBB",
      },
      { text: "Emosimu menunjukkan sesuatu yang penting bagimu.", bg: "#F2AEBB" },
      { text: "Kamu boleh marah tanpa menyakiti dirimu sendiri.", bg: "#A7ACEC" },
      {
        text: "Kata-kata bisa ditahan dulu sampai kamu lebih tenang.",
        bg: "#F2AEBB",
      },
      { text: "Kamu tetap orang baik meskipun sedang marah.", bg: "#F5D3C4" },
      {
        text: "Pelan-pelan, fokus pada apa yang bisa kamu kendalikan.",
        bg: "#A7ACEC",
      },
    ],
  },
  sad: {
    title: "Oh, kamu lagi sedih yaa",
    circleBg: "#F2F3FF",
    centerText: "Sedih bukan berarti lemah",
    affirmations: [
      { text: "Menangis tidak membuatmu lemah.", bg: "#F2AEBB" },
      { text: "Perasaanmu penting dan layak didengar.", bg: "#F2AEBB" },
      {
        text: "Pelan-pelan saja, kamu tidak harus kuat setiap saat.",
        bg: "#A7ACEC",
      },
      {
        text: "Ada orang-orang yang akan senang kalau kamu bercerita.",
        bg: "#F2AEBB",
      },
      { text: "Istirahat juga bentuk keberanian untuk bertahan.", bg: "#F5D3C4" },
      { text: "Suatu saat, rasa ini akan lebih ringan.", bg: "#A7ACEC" },
    ],
  },
};

/* ============================
   Komponen pill
   ============================ */

function AffirmationPill({ text, bg }: { text: string; bg: string }) {
  return (
    <div
      className="inline-flex w-full max-w-[460px] items-center justify-center rounded-[9999px] border border-[#C7C7C7] px-6 py-3 shadow-[0_4px_10px_rgba(0,0,0,0.18)] sm:px-8 md:px-10"
      style={{ backgroundColor: bg }}
    >
      <p className="text-center text-[18px] font-normal text-[#3A3A3A] sm:text-[20px]">
        {text}
      </p>
    </div>
  );
}

/* ============================
   Lingkaran tengah
   ============================ */

function CenterMoodCircle({
  config,
  moodMeta,
}: {
  config: AffirmationConfig;
  moodMeta?: { iconSrc: string; label: string };
}) {
  return (
    <div
      className="relative flex h-[260px] w-[260px] flex-col items-center justify-center rounded-full border border-[#C7C7C7] shadow-[0_8px_20px_rgba(0,0,0,0.08)] sm:h-[300px] sm:w-[300px] lg:h-[380px] lg:w-[380px]"
      style={{ backgroundColor: config.circleBg }}
    >
      {moodMeta && (
        <div className="mb-5 flex items-center justify-center sm:mb-6">
          <Image
            src={moodMeta.iconSrc}
            alt={moodMeta.label}
            width={86}
            height={86}
            className="h-[64px] w-[64px] sm:h-[76px] sm:w-[76px] lg:h-[86px] lg:w-[86px]"
          />
        </div>
      )}
      <div className="max-w-[260px] px-4 text-center">
        <p className="whitespace-pre-line text-[18px] font-normal text-[#3A3A3A] sm:text-[20px] lg:text-[24px]">
          {config.centerText}
        </p>
      </div>
    </div>
  );
}

/* ============================
   Screen utama
   ============================ */

type Props = {
  initialMood?: string;
};

export function MoodAffirmationScreen({ initialMood }: Props) {
  const router = useRouter();

  const mood: MoodType = useMemo(() => {
    if (initialMood && isMood(initialMood as MoodType)) {
      return initialMood as MoodType;
    }
    return "calm";
  }, [initialMood]);

  const config = AFFIRMATION_CONFIG[mood];
  const moodMeta = MOOD_OPTIONS.find((m) => m.value === mood);

  return (
    <section className="mt-10 md:mt-14">
      <h1 className="mb-12 text-center text-[28px] font-semibold text-[#000000] sm:mb-16 sm:text-[32px] md:text-[40px] lg:mb-20 lg:text-[48px]">
        {config.title}
      </h1>

      <div className="flex flex-col items-center">
        {/* ========= Layout mobile & tablet (< lg): stack ========= */}
        <div className="flex w-full flex-col items-center gap-8 lg:hidden">
          <CenterMoodCircle config={config} moodMeta={moodMeta} />

          <div className="mt-2 flex w-full flex-col items-center gap-4">
            {config.affirmations.map((a, idx) => (
              <AffirmationPill key={idx} text={a.text} bg={a.bg} />
            ))}
          </div>
        </div>

        {/* ========= Layout desktop (>= lg): mirip Figma 3 kolom ========= */}
        <div className="hidden w-full lg:grid lg:grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] lg:grid-rows-[auto_auto_auto] lg:items-center lg:gap-x-10 lg:gap-y-6">
          {/* BARIS ATAS */}
          <div className="flex justify-end -mr-10 -mb-2">
            <AffirmationPill
              text={config.affirmations[0].text}
              bg={config.affirmations[0].bg}
            />
          </div>

          <div className="row-span-3 flex justify-center">
            <CenterMoodCircle config={config} moodMeta={moodMeta} />
          </div>

          <div className="flex justify-start -ml-10 -mb-2">
            <AffirmationPill
              text={config.affirmations[1].text}
              bg={config.affirmations[1].bg}
            />
          </div>

          {/* BARIS TENGAH */}
          <div className="flex justify-end">
            <AffirmationPill
              text={config.affirmations[2].text}
              bg={config.affirmations[2].bg}
            />
          </div>
          <div className="flex justify-start">
            <AffirmationPill
              text={config.affirmations[3].text}
              bg={config.affirmations[3].bg}
            />
          </div>

          {/* BARIS BAWAH */}
          <div className="flex justify-end -mr-10 mt-1">
            <AffirmationPill
              text={config.affirmations[4].text}
              bg={config.affirmations[4].bg}
            />
          </div>
          <div className="flex justify-start -ml-10 mt-1">
            <AffirmationPill
              text={config.affirmations[5].text}
              bg={config.affirmations[5].bg}
            />
          </div>
        </div>

        {/* Tombol bawah – responsive */}
        <div className="mt-16 flex w-full flex-col items-center gap-4 sm:mt-20 sm:flex-row sm:justify-center sm:gap-10">
          <button
            type="button"
            onClick={() => router.push("/game/daily-quiz")}
            className="w-full max-w-[240px] h-9 rounded-[9999px] border border-black bg-[#A7ACEC] text-[18px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105 sm:text-[20px]"
          >
            Coba Kuis
          </button>

          <button
            type="button"
            onClick={() => router.push("/chat-ai")}
            className="w-full max-w-[240px] h-9 rounded-[9999px] border border-black bg-[#696FC7] text-[18px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105 sm:text-[20px]"
          >
            Curhat ke AI
          </button>
        </div>
      </div>
    </section>
  );
}
