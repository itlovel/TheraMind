import { Navbar } from "@/components/layout/Navbar";
import EmotionCardGameScreen from "@/components/game/EmotionCardGameScreen";

export const metadata = {
  title: "Game Kartu Perasaan | RuangPulih",
};

export default function EmotionCardGamePage() {
  return (
    <main className="relative min-h-screen bg-ruangpulih-white overflow-x-hidden">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none select-none absolute bottom-0 right-0 z-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/game-wave(2).png"
          alt=""
          className="block h-auto w-[220px] md:w-[320px] lg:w-[420px] xl:w-[520px]"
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
