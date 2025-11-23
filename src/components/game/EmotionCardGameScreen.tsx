"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

type MoodKey = "happy" | "calm" | "dizzy" | "angry" | "sad";

type MoodCardConfig = {
  key: MoodKey;
  label: string;
  bg: string;
  iconSrc: string;
};

const MOOD_CARDS: MoodCardConfig[] = [
  {
    key: "happy",
    label: "senang",
    bg: "#FFF0F5",
    iconSrc: "/images/moods/happy.png",
  },
  {
    key: "calm",
    label: "tenang",
    bg: "#FFF0EA",
    iconSrc: "/images/moods/calm.png",
  },
  {
    key: "dizzy",
    label: "gugup",
    bg: "#FFF1EB",
    iconSrc: "/images/moods/dizzy.png",
  },
  {
    key: "angry",
    label: "marah",
    bg: "#FFECF0",
    iconSrc: "/images/moods/angry.png",
  },
  {
    key: "sad",
    label: "sedih",
    bg: "#F2F3FF",
    iconSrc: "/images/moods/sad.png",
  },
];

type MoodModalConfig = {
  title: string;
  description: string;
  bottomLine: string;
  modalColor: string;
};

const MOOD_MODAL_CONFIG: Record<MoodKey, MoodModalConfig> = {
  happy: {
    modalColor: "#FF9ABB",
    title: "Wow, mood kamu bagus yaa",
    description:
      "Kamu bisa menikmati momen ini, memberi ruang untuk diri sendiri, dan melakukan hal kecil yang membuatmu tetap berada di perasaan yang hangat ini. Simpan rasa nyaman ini sebagai pengingat ketika hari lain terasa lebih berat.",
    bottomLine: "Kamu layak menikmati hari dengan ringan.",
  },
  calm: {
    modalColor: "#FFA37B",
    title: "Kamu lagi tenang, itu keren",
    description:
      "Rasa tenang ini boleh kamu nikmati tanpa rasa bersalah. Nikmati jeda, tarik napas pelan, dan rasakan bagaimana tubuhmu sedikit demi sedikit lebih rileks.",
    bottomLine: "Tenang juga bentuk produktif untuk jiwamu.",
  },
  dizzy: {
    modalColor: "#D79F86",
    title: "Kelihatan kamu lagi gugup yaa",
    description:
      "Rasa gugup muncul karena ada hal yang penting buat kamu. Tidak apa-apa kalau semuanya terasa menekan sekarang. Kamu sudah berusaha sebisamu sejauh ini.",
    bottomLine: "Pelan-pelan, satu langkah dulu sudah cukup.",
  },
  angry: {
    modalColor: "#F1627E",
    title: "Kamu lagi kesal, itu wajar",
    description:
      "Marah adalah sinyal bahwa ada batas yang terusik. Kamu boleh mengambil jarak dulu, tidak harus menjelaskan semuanya sekarang. Emosimu valid dan pantas didengar.",
    bottomLine: "Kamu tetap orang baik meskipun sedang marah.",
  },
  sad: {
    modalColor: "#787EE3",
    title: "Kamu lagi sedih, aku paham",
    description:
      "Sedih tidak berarti kamu lemah. Tubuh dan pikiranmu sedang memberi tahu bahwa kamu butuh jeda, butuh ditemani, dan butuh dimengerti. Tidak apa-apa kalau hari ini terasa berat.",
    bottomLine: "Pelan-pelan saja, kamu tidak sendirian.",
  },
};

export default function EmotionCardGameScreen() {
  const router = useRouter();
  const [selectedMood, setSelectedMood] = useState<MoodKey | null>(null);
  const [showResult, setShowResult] = useState(false);

  const activeModal =
    selectedMood !== null ? MOOD_MODAL_CONFIG[selectedMood] : null;

  function handleSeeResult() {
    if (!selectedMood) return;
    setShowResult(true);
  }

  function handleClose() {
    setShowResult(false);
  }

  function handleGotoHelp() {
    setShowResult(false);
    router.push("/bantuan-profesional");
  }

  return (
    <section>
      {/* Bar atas: kembali & lainnya */}
      <div className="mb-8 flex items-center justify-between">
        <button
          type="button"
          onClick={() => router.push("/game/regulation")}
          className="flex items-center gap-3 text-[18px] md:text-[20px] font-medium text-[#000000]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]">
            <Image
              src="/images/icons/arrow-left-white.png"
              alt="Kembali"
              width={14}
              height={14}
            />
          </span>
          <span>Kembali</span>
        </button>

        <button
          type="button"
          onClick={() => router.push("/game/regulation/thinking")}
          className="flex items-center gap-3 text-[18px] md:text-[20px] font-medium text-[#000000]"
        >
          <span>Lainnya</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]">
            <Image
              src="/images/icons/arrow-right-white.png"
              alt="Game selanjutnya"
              width={14}
              height={14}
            />
          </span>
        </button>
      </div>

      {/* Judul */}
      <div className="text-center">
        <h1 className="text-[32px] font-semibold text-[#000000] md:text-[40px] lg:text-[48px]">
          Game Kartu Perasaan
        </h1>
        <p className="mt-3 text-[16px] text-[#6A6A6A] md:text-[18px] lg:text-[22px]">
          Pilih emosi yang paling mewakili dirimu saat ini
        </p>
      </div>

      {/* Kartu mood */}
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {MOOD_CARDS.map((card) => {
          const isSelected = selectedMood === card.key;
          return (
            <button
              key={card.key}
              type="button"
              onClick={() => setSelectedMood(card.key)}
              className={`flex h-[260px] w-full flex-col items-center justify-center rounded-[28px] border bg-white shadow-[0_4px_14px_rgba(0,0,0,0.12)] transition-transform ${
                isSelected
                  ? "border-[#696FC7] scale-[1.02]"
                  : "border-black/70 hover:scale-[1.01]"
              }`}
              style={{ backgroundColor: card.bg }}
            >
              <div className="flex flex-col items-center justify-center gap-4">
                <Image
                  src={card.iconSrc}
                  alt={card.label}
                  width={90}
                  height={90}
                  className="h-[90px] w-[90px] object-contain"
                />
                <span className="text-[22px] md:text-[26px] lg:text-[32px] font-medium text-[#000000]">
                  {card.label}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Tombol lihat hasil */}
      <div className="mt-10 flex justify-center">
        <button
          type="button"
          disabled={!selectedMood}
          onClick={handleSeeResult}
          className="h-10 rounded-[9999px] border border-black bg-[#696FC7] px-10 text-[18px] md:text-[20px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.18)] disabled:cursor-not-allowed disabled:opacity-60"
        >
          Lihat Hasilnya
        </button>
      </div>

      {/* Info emosi bawah */}
      <div className="mt-8 text-center">
        <p className="text-[16px] md:text-[18px] lg:text-[20px] text-[#6A6A6A]">
          Cocok untuk membantu mengatasi emosi:
        </p>

        <div className="mt-4 flex flex-wrap justify-center gap-4">
          {["Sedih", "Demotivasi", "Bingung"].map((label) => (
            <span
              key={label}
              className="rounded-[9999px] bg-[#F5D3C4] px-6 py-1 text-[18px] md:text-[20px] font-normal text-[#6A6A6A]"
            >
              {label}
            </span>
          ))}
        </div>
      </div>

      {/* POP-UP */}
      {showResult && activeModal && (
        <div className="fixed inset-0 z-30 flex items-center justify-center bg-[#FFF3EE]/80 px-4">
          <div
            className="relative w-full max-w-[720px] rounded-[32px] px-8 py-10 text-center shadow-[0_10px_30px_rgba(0,0,0,0.18)]"
            style={{ backgroundColor: activeModal.modalColor }}
          >
            <button
              type="button"
              onClick={handleClose}
              className="absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]"
            >
              <Image
                src="/images/icons/close-x-white.png"
                alt="Tutup"
                width={14}
                height={14}
              />
            </button>

            <h2 className="text-[28px] font-semibold text-[#000000] md:text-[36px] lg:text-[48px]">
              {activeModal.title}
            </h2>

            <p className="mt-6 text-[14px] font-normal leading-relaxed text-[#000000] md:text-[16px] lg:text-[18px]">
              {activeModal.description}
            </p>

            <p className="mt-6 text-[14px] font-normal text-[#000000] md:text-[16px] lg:text-[18px]">
              {activeModal.bottomLine}
            </p>

            <button
              type="button"
              onClick={handleGotoHelp}
              className="mt-4 text-[14px] font-semibold text-[#000000] underline md:text-[16px]"
            >
              Klik disini untuk mendapat bantuan profesional
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
