// src/app/mood/detail/page.tsx
import { Suspense } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { JournalDetailScreen } from "@/components/mood/JournalDetailScreen";

export default function MoodDetailPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave kanan bawah (opsional, sama seperti page lain) */}
      <div className="pointer-events-none select-none absolute bottom-0 right-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/background/wave-bottom-right.png"
          alt=""
          className="w-[260px] md:w-[380px] lg:w-[460px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-20 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          {/* GAP antara navbar & konten */}
          <div className="mt-10 md:mt-12 lg:mt-14">
            {/* WAJIB: bungkus komponen yang pakai useSearchParams di dalam Suspense */}
            <Suspense
              fallback={
                <p className="text-sm text-[#8B8B8B]">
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
