import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { JournalDetailScreen } from "@/components/mood/JournalDetailScreen";

export const metadata = {
  title: "Detail Jurnal | RuangPulih",
};

export default function MoodDetailPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 left-0 -z-0 w-[420px] max-w-full">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/jurnal-wave(2).png"
          alt=""
          className="w-[260px] md:w-[380px] lg:w-[460px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-20 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          {/* GAP antara navbar & konten */}
          <div className="mt-10 md:mt-12 lg:mt-14">
            {/* Bungkus komponen yang pakai useSearchParams di dalam Suspense */}
            <Suspense
              fallback={
                <p className="text-sm text-ruangpulih-grey">
                  Memuat detail mood...
                </p>
              }
            >
              <JournalDetailScreen />
            </Suspense>
          </div>
        </div>
      </div>
    </main>
  );
}
