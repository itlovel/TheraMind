"use client";

import Image from "next/image";
import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";

type ResultMood = "happy" | "sad" | "angry" | "dizzy";

type QuizOption = {
  id: string;
  text: string;
  mood: ResultMood;
};

type QuizQuestion = {
  id: number;
  step: number;
  title: string;
  helper: string;
  illustrationSrc: string;
  options: QuizOption[];
};

// ==========================
//  DATA 10 PERTANYAAN
// ==========================
const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    step: 1,
    title: "Saat bangun tidur, bagaimana perasaan Anda terhadap hari ini?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-1(2).png",
    options: [
      {
        id: "1a",
        text: "Merasa berat dan sulit untuk bangkit dari tempat tidur.",
        mood: "sad",
      },
      {
        id: "1b",
        text: "Merasa sedikit kesal karena ada hal yang harus segera diselesaikan.",
        mood: "angry",
      },
      {
        id: "1c",
        text: "Merasa sudah lelah, seolah belum tidur sama sekali.",
        mood: "dizzy",
      },
      {
        id: "1d",
        text: "Merasa segar dan siap untuk memulai hari dengan hal baru.",
        mood: "happy",
      },
    ],
  },
  {
    id: 2,
    step: 2,
    title: "Bagaimana cara Anda menanggapi rencana yang tiba-tiba berubah?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-2(2).png",
    options: [
      {
        id: "2a",
        text: "Menganggapnya sebagai kemunduran besar yang harus diterima.",
        mood: "sad",
      },
      {
        id: "2b",
        text: "Langsung merasa frustrasi dan menyalahkan perubahan tersebut.",
        mood: "angry",
      },
      {
        id: "2c",
        text: "Merasa kewalahan karena harus memikirkan ulang semuanya dari awal.",
        mood: "dizzy",
      },
      {
        id: "2d",
        text: "Saya menyesuaikan diri dan melihatnya sebagai tantangan baru.",
        mood: "happy",
      },
    ],
  },
  {
    id: 3,
    step: 3,
    title: "Bagaimana interaksi Anda dengan orang di sekitar Anda hari ini?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-3(2).png",
    options: [
      {
        id: "3a",
        text: "Cenderung menarik diri, lebih suka sendiri.",
        mood: "sad",
      },
      {
        id: "3b",
        text: "Cepat tersinggung atau mudah mengkritik perkataan mereka.",
        mood: "angry",
      },
      {
        id: "3c",
        text: "Menghindari interaksi karena takut menambah beban pikiran.",
        mood: "dizzy",
      },
      {
        id: "3d",
        text: "Terbuka dan senang berbagi cerita atau ide dengan mereka.",
        mood: "happy",
      },
    ],
  },
  {
    id: 4,
    step: 4,
    title: "Bagaimana kondisi fokus Anda saat ini?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-4(2).png",
    options: [
      {
        id: "4a",
        text: "Sulit mengingat hal kecil, pikiran terasa lamban.",
        mood: "dizzy",
      },
      {
        id: "4b",
        text: "Terganggu karena ada satu hal yang terus mengganjal dan membuat kesal.",
        mood: "angry",
      },
      {
        id: "4c",
        text: "Pikiran penuh dan bingung harus mulai dari mana saking banyaknya tugas.",
        mood: "dizzy",
      },
      {
        id: "4d",
        text: "Jelas, saya bisa fokus pada satu hal dengan baik dan berurutan.",
        mood: "happy",
      },
    ],
  },
  {
    id: 5,
    step: 5,
    title: "Ketika menghadapi masalah kecil, apa reaksi spontan Anda?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-5(2).png",
    options: [
      {
        id: "5a",
        text: "Saya cenderung menunda atau memilih mengabaikannya.",
        mood: "sad",
      },
      {
        id: "5b",
        text: "Saya merasa harus menyelesaikannya secepat mungkin.",
        mood: "dizzy",
      },
      {
        id: "5c",
        text: "Saya merasa panik dan tidak tahu harus mencari solusi ke mana.",
        mood: "dizzy",
      },
      {
        id: "5d",
        text: "Saya menyusun rencana dan menyelesaikannya perlahan.",
        mood: "happy",
      },
    ],
  },
  {
    id: 6,
    step: 6,
    title: "Bagaimana pandangan Anda tentang masa depan saat ini?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-6(2).png",
    options: [
      {
        id: "6a",
        text: "Merasa pesimis dan kurang melihat harapan yang jelas.",
        mood: "sad",
      },
      {
        id: "6b",
        text: "Saya yakin bisa melewatinya, tapi ada banyak hal yang menghalangi.",
        mood: "dizzy",
      },
      {
        id: "6c",
        text: "Terlalu banyak hal yang harus saya pikirkan, jadi saya tidak memikirkan.",
        mood: "dizzy",
      },
      {
        id: "6d",
        text: "Optimis, saya punya tujuan yang baik dan saya tahu cara mencapainya.",
        mood: "happy",
      },
    ],
  },
  {
    id: 7,
    step: 7,
    title: "Saat melihat media sosial, apa yang paling sering Anda rasakan?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-7(2).png",
    options: [
      {
        id: "7a",
        text: "Membandingkan diri dengan pencapaian orang lain.",
        mood: "sad",
      },
      {
        id: "7b",
        text: "Merasa jengkel dengan konten yang provokatif atau komentar tertentu.",
        mood: "angry",
      },
      {
        id: "7c",
        text: "Merasa terpaksa untuk terus scrolling meskipun sudah lelah.",
        mood: "dizzy",
      },
      {
        id: "7d",
        text: "Santai, hanya melihat hal-hal yang menghibur dan menyenangkan.",
        mood: "happy",
      },
    ],
  },
  {
    id: 8,
    step: 8,
    title:
      "Apa yang kamu rasakan terhadap pencapaian kecil yang kamu lakukan hari ini?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-8(2).png",
    options: [
      {
        id: "8a",
        text: "Tidak berarti banyak, sesuatu yang semua orang bisa dapatkan.",
        mood: "sad",
      },
      {
        id: "8b",
        text: "Merasa itu adalah kewajiban, tidak ada yang spesial.",
        mood: "sad",
      },
      {
        id: "8c",
        text: "Saya terlalu lelah untuk memikirkannya atau merayakannya.",
        mood: "dizzy",
      },
      {
        id: "8d",
        text: "Saya bangga dan menghargai usaha kecil yang sudah saya lakukan.",
        mood: "happy",
      },
    ],
  },
  {
    id: 9,
    step: 9,
    title: "Bagaimana kondisi fisik tubuh Anda saat ini?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-9(2).png",
    options: [
      {
        id: "9a",
        text: "Merasa lesu, lambat, atau sakit-sakitan. Tidak ada semangat apapun.",
        mood: "sad",
      },
      {
        id: "9b",
        text: "Merasa tegang, bahu atau rahang terasa kaku.",
        mood: "dizzy",
      },
      {
        id: "9c",
        text: "Merasa sakit kepala atau sulit untuk rileks secara fisik.",
        mood: "dizzy",
      },
      {
        id: "9d",
        text: "Merasa nyaman dan bugar, tidak ada keluhan berarti.",
        mood: "happy",
      },
    ],
  },
  {
    id: 10,
    step: 10,
    title:
      "Bagaimana Anda menilai motivasi Anda untuk menyelesaikan tugas yang tersisa?",
    helper: "Pilih salah satu jawaban",
    illustrationSrc: "/images/quiz/quiz-10(2).png",
    options: [
      {
        id: "10a",
        text: "Merasa tugas-tugas itu sia-sia atau tidak layak dikerjakan.",
        mood: "sad",
      },
      {
        id: "10b",
        text: "Merasa terdorong, tapi dengan didasari tekanan atau kritik diri.",
        mood: "angry",
      },
      {
        id: "10c",
        text: "Merasa sangat tertekan oleh tenggat waktu dan jumlahnya.",
        mood: "dizzy",
      },
      {
        id: "10d",
        text: "Merasa termotivasi dan yakin bisa menyelesaikannya dengan baik.",
        mood: "happy",
      },
    ],
  },
];

type AnswersState = Record<number, string | undefined>;

export function DailyEmotionQuizScreen() {
  const router = useRouter();

  const [currentStep, setCurrentStep] = useState(1);
  const [answers, setAnswers] = useState<AnswersState>({});

  const todayLabel = useMemo(() => {
    const now = new Date();
    return now.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "short",
    });
  }, []);

  const currentQuestion = QUESTIONS.find((q) => q.step === currentStep)!;
  const selectedOptionId = answers[currentQuestion.id];

  function handleSelect(optionId: string) {
    setAnswers((prev) => ({
      ...prev,
      [currentQuestion.id]: optionId,
    }));
  }

  function goPrev() {
    setCurrentStep((s) => Math.max(1, s - 1));
  }

  function goNext() {
    setCurrentStep((s) => Math.min(QUESTIONS.length, s + 1));
  }

  function computeResultMood(): ResultMood {
    const scores: Record<ResultMood, number> = {
      happy: 0,
      sad: 0,
      angry: 0,
      dizzy: 0,
    };

    QUESTIONS.forEach((q) => {
      const optId = answers[q.id];
      const opt = q.options.find((o) => o.id === optId);
      if (opt) {
        scores[opt.mood] += 1;
      }
    });

    let bestMood: ResultMood = "happy";
    let bestScore = -1;

    (Object.keys(scores) as ResultMood[]).forEach((m) => {
      if (scores[m] > bestScore) {
        bestScore = scores[m];
        bestMood = m;
      }
    });

    return bestMood;
  }

  function handleSeeResult() {
    const resultMood = computeResultMood();
    router.push(`/game/daily-quiz/result?mood=${resultMood}`);
  }

  const isLast = currentStep === QUESTIONS.length;
  const isFirst = currentStep === 1;

  return (
    <section className="mt-10 md:mt-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-0">
        {/* GRID: card kiri + kolom kanan */}
        <div className="grid gap-10 md:auto-rows-min md:grid-cols-2 md:items-stretch">
          {/* CARD PERTANYAAN */}
          <div className="flex h-full">
            <div className="flex h-full w-full flex-col rounded-[32px] border border-[#C7C7C7] bg-ruangpulih-mint px-6 pb-8 pt-6 shadow-[0_4px_12px_rgba(0,0,0,0.08)] sm:px-8 md:px-10 md:pb-10 md:pt-8">
              {/* tombol kembali */}
              <button
                type="button"
                onClick={() => router.push("/beranda")}
                className="inline-flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text sm:text-[20px] md:text-[24px]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button text-black">
                  <svg
                    viewBox="0 0 20 20"
                    className="h-4 w-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                  >
                    <path
                      d="M11.5 5L7 9.5 11.5 14"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
                Kembali
              </button>

              {/* konten tengah card */}
              <div className="mt-8 flex flex-1 flex-col justify-center md:mt-10">
                <p className="mb-4 text-[20px] font-medium text-ruangpulih-text md:text-[22px]">
                  langkah {currentStep}/{QUESTIONS.length}
                </p>

                <h2 className="text-[22px] font-medium leading-snug text-ruangpulih-text sm:text-[26px] md:text-[32px] lg:text-[40px]">
                  {currentQuestion.title}
                </h2>

                <p className="mt-4 text-[16px] font-normal text-ruangpulih-text sm:text-[18px]">
                  {currentQuestion.helper}
                </p>
              </div>

              {/* detail tanggal */}
              <p className="mt-4 text-[16px] font-normal text-ruangpulih-text sm:text-[18px]">
                {todayLabel}
              </p>
            </div>
          </div>

          {/* KOLOM KANAN: ilustrasi + opsi */}
          <div className="flex h-full flex-col">
            {/* ilustrasi */}
            <div className="mb-6 flex justify-center">
              <Image
                src={currentQuestion.illustrationSrc}
                alt={`Ilustrasi langkah ${currentQuestion.step}`}
                width={360}
                height={240}
                className="h-auto w-full max-w-[280px] sm:max-w-[320px] object-contain"
              />
            </div>

            {/* opsi jawaban */}
            <div className="space-y-4">
              {currentQuestion.options.map((opt) => {
                const isSelected = selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelect(opt.id)}
                    className={`flex w-full items-center gap-4 rounded-[24px] border px-4 py-3 text-left shadow-[0_4px_10px_rgba(0,0,0,0.08)] sm:px-5 sm:py-4 ${
                      isSelected
                        ? "border-ruangpulih-primary"
                        : "border-[#C7C7C7] bg-white"
                    }`}
                  >
                    {/* radio circle */}
                    <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full border border-ruangpulih-black">
                      {isSelected && (
                        <span className="h-4 w-4 rounded-full bg-ruangpulih-primary" />
                      )}
                    </span>
                    <span className="text-[16px] font-normal text-ruangpulih-text sm:text-[18px] md:text-[20px]">
                      {opt.text}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* BARIS 2: tombol – di bawah kolom kanan */}
          <div className="mt-8 flex flex-wrap justify-center gap-4 md:col-start-2">
            {/* kiri: Batal / Sebelumnya */}
            {isFirst ? (
              <button
                type="button"
                onClick={() => router.push("/beranda")}
                className="h-10 w-full max-w-[220px] rounded-[9999px] border border-black bg-[#DCEDFF] px-6 text-[18px] font-normal text-ruangpulih-text shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105 md:w-auto md:max-w-none md:text-[20px]"
              >
                Batal
              </button>
            ) : (
              <button
                type="button"
                onClick={goPrev}
                className="h-10 w-full max-w-[220px] rounded-[9999px] border border-black bg-[#DCEDFF] px-6 text-[18px] font-normal text-ruangpulih-black shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105 md:w-auto md:max-w-none md:text-[20px]"
              >
                Sebelumnya
              </button>
            )}

            {/* kanan: Selanjutnya / Lihat Hasil */}
            <button
              type="button"
              disabled={!selectedOptionId}
              onClick={isLast ? handleSeeResult : goNext}
              className="h-10 w-full max-w-[240px] rounded-[9999px] border border-black bg-ruangpulih-button px-8 text-[18px] font-normal text-ruangpulih-text shadow-[0_3px_8px_rgba(0,0,0,0.2)] hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-60 md:w-auto md:max-w-none md:text-[20px]"
            >
              {isLast ? "Lihat Hasil" : "Selanjutnya"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
