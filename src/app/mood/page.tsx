import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import MoodScreen from "@/components/mood/MoodScreen";

export const metadata = {
  title: "Mood | Theramind",
};

export default function MoodPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave bawah kanan */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] max-w-[640px] min-w-[320px]">
        <Image
          src="/images/mood-wave.png"
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      {/* Konten utama sejajar dengan navbar (10xl) */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <section className="mt-10">
            <MoodScreen />
          </section>
        </div>
      </div>
    </main>
  );
}