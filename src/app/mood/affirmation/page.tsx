import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { MoodAffirmationScreen } from "@/components/mood/MoodAffirmationScreen";

export const metadata = {
  title: "Mood Affirmation | RuangPulih",
};


type PageProps = {
  // searchParams adalah Promise
  searchParams: Promise<{
    mood?: string;
    reason?: string;
  }>;
};

export default async function MoodAffirmationPage({ searchParams }: PageProps) {
  // di-await dulu sebelum dipakai
  const { mood } = await searchParams;

  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] max-w-[640px] min-w-[320px]">
        <Image
          src="/images/mood-wave(2).png"
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          {/* kirim nilai mood yang sudah di-await ke komponen client */}
          <MoodAffirmationScreen initialMood={mood} />
        </div>
      </div>
    </main>
  );
}
