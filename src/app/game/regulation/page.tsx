import { Navbar } from "@/components/layout/Navbar";
import { RegulationGameScreen } from "@/components/game/RegulationGameScreen";
import Image from "next/image";

export const metadata = {
  title: "Regulatiaon Game | RuangPulih",
};

export default function GamePage() {
  return (
    <main className="relative min-h-screen bg-white overflow-hidden">
      {/* konten utama */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <RegulationGameScreen />
        </div>
      </div>

      {/* WAVE DI POJOK KANAN BAWAH */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] max-w-[520px] min-w-[260px] z-0 md:w-[40vw]">
        <Image
          src="/images/game-wave(2).png"
          alt="wave"
          width={520}
          height={260}
          className="block h-auto w-full"
        />
      </div>
    </main>
  );
}
