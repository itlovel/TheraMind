import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { RecapJournalScreen } from "@/components/mood/RecapJournalScreen";

export const metadata = {
  title: "Kumpulan Jurnal Digitalmu | Theramind",
};

export default function RecapJournalPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave kiri bawah */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[55vw] max-w-[640px] min-w-[320px]">
        <Image
          src="/images/detailjurnal-wave.png"
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      {/* Konten utama – max-w sejajar dengan navbar (10xl) */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <RecapJournalScreen />
        </div>
      </div>
    </main>
  );
}
