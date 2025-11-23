import { Navbar } from "@/components/layout/Navbar";
import EmotionCardGameScreen from "@/components/game/EmotionCardGameScreen";

export default function EmotionCardGamePage() {
  return (
    <main className="relative min-h-screen bg-white">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none select-none absolute bottom-0 right-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/background/wave-bottom-right.png"
          alt=""
          className="w-[260px] md:w-[380px] lg:w-[460px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-16 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <div className="mt-10 md:mt-12 lg:mt-14">
            <EmotionCardGameScreen />
          </div>
        </div>
      </div>
    </main>
  );
}