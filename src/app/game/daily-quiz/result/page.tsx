import { Navbar } from "@/components/layout/Navbar";
import { DailyEmotionResultScreen } from "@/components/game/DailyEmotionQuizResultScreen";

const VALID_MOODS = ["happy", "calm", "dizzy", "angry", "sad"] as const;
type ResultMood = (typeof VALID_MOODS)[number];

type PageProps = {
  // ✅ di Next 16 searchParams adalah Promise
  searchParams: Promise<{ mood?: string }>;
};

export default async function DailyQuizResultPage({ searchParams }: PageProps) {
  // ✅ unwrap Promise dulu
  const sp = await searchParams;

  const rawMood = (sp.mood ?? "").toString().toLowerCase();

  const mood: ResultMood = (VALID_MOODS as readonly string[]).includes(rawMood)
    ? (rawMood as ResultMood)
    : "calm";

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave kiri bawah */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[40vw] min-w-[260px] max-w-[520px]">
        <img
          src="/images/quiz-wave.png" // ganti sesuai nama file wave-mu
          alt="decorative wave"
          className="h-auto w-full"
        />
      </div>

      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <DailyEmotionResultScreen mood={mood} />
        </div>
      </div>
    </main>
  );
}
