import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ThinkingGameScreen } from "@/components/game/ThinkingGameScreen";

export const metadata = {
  title: "Game Uji Pikiran | RuangPulih",
};

export default function ThinkingGamePage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden bg-white">
      {/* Wave */}
      <div className="pointer-events-none absolute bottom-0 right-0 -z-0 w-[420px] max-w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/game-wave(2).png"
          alt=""
          className="block h-auto w-[220px] md:w-[340px] lg:w-[430px] xl:w-[520px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-20 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <ThinkingGameScreen />
        </div>
      </div>
    </main>
  );
}
