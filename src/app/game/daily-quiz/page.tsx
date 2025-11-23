import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { DailyEmotionQuizScreen } from "@/components/game/DailyEmotionQuizScreen";

export const metadata = {
  title: "Daily Emotion Quiz | TheraMind",
};

export default function DailyEmotionQuizPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* wave kiri bawah */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[40vw] min-w-[260px]">
        <Image
          src="/images/quiz-wave.png" // sesuaikan nama file wave
          alt="wave"
          width={600}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <div className="mt-10 md:mt-14 lg:mt-16"></div>
          <DailyEmotionQuizScreen />
        </div>
      </div>
    </main>
  );
}
