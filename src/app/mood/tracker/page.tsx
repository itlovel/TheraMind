// src/app/mood/tracker/page.tsx
import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { MoodTrackerScreen } from "@/components/mood/MoodTrackerScreen";

export const metadata = {
  title: "Recap Mood Tracker | Theramind",
};

export default function TrackerPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] max-w-[640px] min-w-[320px]">
        <Image
          src="/images/mood-wave.png"
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
        />
      </div>

      {/* wrapper utama: navbar + konten pakai lebar yang sama (10xl) */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          {/* konten recap mood tracker */}
          <section className="mt-10 md:mt-14">
            <MoodTrackerScreen />
          </section>
        </div>
      </div>
    </main>
  );
}
