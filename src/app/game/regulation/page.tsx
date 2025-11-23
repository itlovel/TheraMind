// src/app/game/page.tsx (atau page regulation game-mu)
import { Navbar } from "@/components/layout/Navbar";
import { RegulationGameScreen } from "@/components/game/RegulationGameScreen";

export default function GamePage() {
  return (
    <main className="relative min-h-screen bg-white">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <RegulationGameScreen />
        </div>
      </div>

      {/* WAVE DI KANAN BAWAH */}
      <div className="pointer-events-none fixed bottom-0 right-0 w-[40vw] max-w-[520px] min-w-[260px] -z-10">
        <img
          src="/images/game-wave.png"  // ganti ke image lain kalau punya wave khusus kanan
          alt="wave"
          className="block h-auto w-full"
        />
      </div>
    </main>
  );
}
