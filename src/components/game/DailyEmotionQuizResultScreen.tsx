"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";

type ResultMood = "happy" | "calm" | "dizzy" | "angry" | "sad";

type ResultConfig = {
  titleLine1: string;
  titleLine2: string;
  description: string;
  imageSrc: string;
};

const RESULT_CONFIG: Record<ResultMood, ResultConfig> = {
  happy: {
    titleLine1: "Bagus Sekali!!",
    titleLine2: "Kamu sudah melakukan yang terbaik",
    description:
      "Selamat! Hasil check-in hari ini menunjukkan energi positif dan ketenangan yang dominan. Jangan lewatkan momen ini. Kami sarankan kamu mencatat hal-hal yang membuatmu senang.",
    imageSrc: "/images/quiz/result(2).png",
  },
  calm: {
    titleLine1: "Kamu cukup tenang",
    titleLine2: "Langkahmu sudah di jalur yang baik",
    description:
      "Hari ini kamu tampak bisa mengelola emosi dengan stabil. Tetap jaga ritme dan jangan lupa memberi ruang istirahat untuk diri sendiri.",
    imageSrc: "/images/quiz/result(2).png",
  },
  dizzy: {
    titleLine1: "Hari ini melelahkan ya?",
    titleLine2: "Pelan-pelan saja, kamu tidak sendiri",
    description:
      "Beberapa jawabanmu menunjukkan rasa kewalahan. Coba luangkan waktu sejenak untuk bernapas, mengurai prioritas, dan beristirahat sejenak.",
    imageSrc: "/images/quiz/result(2).png",
  },
  angry: {
    titleLine1: "Emosimu kuat",
    titleLine2: "Terima kasih sudah jujur pada dirimu",
    description:
      "Ada tanda-tanda rasa kesal atau frustrasi yang cukup kuat hari ini. Wajar sekali. Coba berikan ruang aman untuk mengekspresikannya tanpa menyakiti diri sendiri maupun orang lain.",
    imageSrc: "/images/quiz/result(2).png",
  },
  sad: {
    titleLine1: "Sepertinya hari ini berat",
    titleLine2: "Tidak apa-apa untuk merasa sedih",
    description:
      "Jawabanmu menggambarkan adanya rasa lelah atau sedih yang mengendap. Kamu tidak harus kuat terus. Beri dirimu waktu, dan kalau bisa, ceritakan perasaanmu pada orang yang kamu percaya.",
    imageSrc: "/images/quiz/result(2).png",
  },
};

type Props = {
  mood: ResultMood;
};

export function DailyEmotionResultScreen({ mood }: Props) {
  const router = useRouter();
  const config = RESULT_CONFIG[mood] ?? RESULT_CONFIG.calm;

  return (
    <section className="mt-10 md:mt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0">
        {/* Card hasil */}
        <div className="rounded-[40px] bg-ruangpulih-mint px-6 py-10 shadow-[0_4px_16px_rgba(0,0,0,0.08)] md:px-10 lg:px-14">
          <div className="flex flex-col items-center gap-10 md:flex-row md:items-center">
            {/* KIRI: gambar */}
            <div className="flex w-full justify-center md:flex-1">
              <div className="relative w-full max-w-[320px] sm:max-w-[420px] md:max-w-[460px]">
                <Image
                  src={config.imageSrc}
                  alt="Daily emotion quiz result illustration"
                  width={460}
                  height={360}
                  className="h-auto w-full object-contain"
                  priority
                />
              </div>
            </div>

            {/* KANAN: teks + tombol */}
            <div className="w-full md:flex-1">
              <h1 className="text-center text-[24px] font-medium leading-tight text-ruangpulih-text sm:text-[28px] md:text-left md:text-[34px] lg:text-[40px]">
                {config.titleLine1}
                <br />
                {config.titleLine2}
              </h1>

              <p className="mt-6 text-center text-[16px] leading-relaxed text-[#6A6A6A] sm:text-[18px] md:text-left md:text-[20px] lg:text-[24px]">
                {config.description}
              </p>

              <div className="mt-10 flex justify-center md:justify-center">
                <button
                  type="button"
                  onClick={() => router.push("/game/daily-quiz")}
                  className="rounded-[9999px] border border-black bg-ruangpulih-button px-10 py-2.5 text-[18px] font-normal text-black shadow-[0_3px_8px_rgba(0,0,0,0.22)] hover:brightness-105 sm:text-[20px]"
                >
                  Coba Lagi
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
