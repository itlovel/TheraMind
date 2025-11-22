import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { JournalDetailScreen } from "@/components/mood/JournalDetailScreen";

export const metadata = {
  title: "Detail Journal | Theramind",
};

export default function JournalPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Wave kiri bawah */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[55vw] max-w-[640px] min-w-[320px]">
        <Image
          src="/images/detailjournal-wave.png" // ganti ke file wave yang kamu punya
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      {/* Konten utama */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        {/* SATU wrapper untuk Navbar + konten supaya sejajar */}
        <div className="mx-auto max-w-6xl">
          <Navbar />
          <section className="mt-10">
            <JournalDetailScreen />
          </section>
        </div>
      </div>
    </main>
  );
}
