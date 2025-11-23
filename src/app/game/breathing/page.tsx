import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import BreathingGameScreen from "@/components/game/BreathingGameScreen";

export const metadata = {
  title: "Game Pernapasan | TheraMind",
};

export default function BreathingGamePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <BreathingGameScreen />
        </div>
      </div>

      {/* Wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 right-0 -z-0 w-[420px] max-w-full">
        <Image
          src="/images/breath-wave.png" // ganti ke path wave-mu
          alt=""
          width={800}
          height={400}
          className="h-auto w-full"
        />
      </div>
    </main>
  );
}