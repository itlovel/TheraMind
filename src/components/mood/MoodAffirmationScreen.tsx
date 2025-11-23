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
      className="inline-flex min-w-[420px] max-w-[460px] items-center justify-center rounded-[9999px] border border-[#C7C7C7] px-10 py-3 shadow-[0_4px_10px_rgba(0,0,0,0.18)]"
      style={{ backgroundColor: bg }}
    >
      <p className="text-center text-[20px] font-normal text-[#3A3A3A]">
        {text}
      </p>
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
      <h1 className="mb-16 md:mb-20 text-center text-[32px] font-semibold text-[#000000] md:text-[40px] lg:text-[48px]">
  {config.title}
</h1>


      <div className="flex flex-col items-center">
        {/* grid 3 kolom: kiri - lingkaran - kanan */}
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] grid-rows-[auto_auto_auto] items-center gap-x-10 gap-y-6">
          {/* BARIS ATAS – lebih dekat ke lingkaran */}
          <div className="flex justify-end -mr-6 md:-mr-10 -mb-2">
            <AffirmationPill
              text={config.affirmations[0].text}
              bg={config.affirmations[0].bg}
            />
          </div>

          {/* lingkaran tengah (row-span 3) */}
          <div className="row-span-3 flex justify-center">
            <div
              className="relative flex h-[380px] w-[380px] flex-col items-center justify-center rounded-full border border-[#C7C7C7] shadow-[0_8px_20px_rgba(0,0,0,0.08)]"
              style={{ backgroundColor: config.circleBg }}
            >
              {moodMeta && (
                <div className="mb-6 flex items-center justify-center">
                  <Image
                    src={moodMeta.iconSrc}
                    alt={moodMeta.label}
                    width={86}
                    height={86}
                  />
                </div>
              )}
              <div className="max-w-[260px] px-4 text-center">
                <p className="whitespace-pre-line text-[24px] font-normal text-[#3A3A3A]">
                  {config.centerText}
                </p>
              </div>
            </div>
          </div>

          <div className="flex justify-start -ml-6 md:-ml-10 -mb-2">
            <AffirmationPill
              text={config.affirmations[1].text}
              bg={config.affirmations[1].bg}
            />
          </div>

          {/* BARIS TENGAH – jarak standar (paling jauh) */}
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

          {/* BARIS BAWAH – lebih dekat ke lingkaran */}
          <div className="flex justify-end -mr-6 md:-mr-10 mt-1">
            <AffirmationPill
              text={config.affirmations[4].text}
              bg={config.affirmations[4].bg}
            />
          </div>
          <div className="flex justify-start -ml-6 md:-ml-10 mt-1">
            <AffirmationPill
              text={config.affirmations[5].text}
              bg={config.affirmations[5].bg}
            />
          </div>
        </div>

        {/* tombol bawah */}
        <div className="mt-28 flex justify-center gap-10">
          <button
            type="button"
            onClick={() => router.push("/game/daily-quiz")}
            className="h-9 w-[240px] rounded-[9999px] border border-black bg-[#A7ACEC] text-[20px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105"
          >
            Coba Kuis
          </button>

          <button
            type="button"
            onClick={() => router.push("/chat-ai")}
            className="h-9 w-[240px] rounded-[9999px] border border-black bg-[#696FC7] text-[20px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105"
          >
            Curhat ke AI
          </button>
        </div>
      </div>
    </section>
  );
}
