"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";

export default function ThinkingGamePage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen bg-white overflow-x-hidden">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none select-none fixed bottom-0 right-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/game-wave(2).png"
          alt=""
          className="block h-auto w-[220px] md:w-[340px] lg:w-[430px] xl:w-[520px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-20 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          {/* Konten utama */}
          <section className="mt-10 md:mt-12 lg:mt-14">
            {/* Bar atas: kembali & lainnya */}
            <div className="mb-8 flex items-center justify-between">
              {/* Kembali SELALU ke halaman Regulation Game */}
              <button
                type="button"
                onClick={() => router.push("/game/regulation")}
                className="flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text md:text-[24px]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button">
                  <Image
                    src="/images/icons/arrow-left-black.png"
                    alt="Kembali"
                    width={14}
                    height={14}
                  />
                </span>
                <span>Kembali</span>
              </button>

              {/* Lainnya → Game Pernapasan (aman, tersedia untuk semua user) */}
              <button
                type="button"
                onClick={() => router.push("/game/breathing")}
                className="flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text md:text-[24px]"
              >
                <span>Lainnya</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button">
                  <Image
                    src="/images/icons/arrow-right-black.png"
                    alt="Game lain"
                    width={14}
                    height={14}
                  />
                </span>
              </button>
            </div>

            {/* Judul + card konten */}
            <div className="flex flex-col items-center text-center">
              <h1 className="text-[32px] font-semibold text-ruangpulih md:text-[40px] lg:text-[48px]">
                Game Uji Pikiran
              </h1>

              <div className="mt-10 w-full max-w-xl rounded-[32px] border border-[#C7C7C7] bg-ruangpulih-mint px-6 py-8 shadow-[0_6px_18px_rgba(0,0,0,0.08)] md:px-8 md:py-10">
                <p className="text-[20px] font-medium text-[#000000] md:text-[22px]">
                  We&apos;re still developing this page ✨
                </p>

                <p className="mt-4 text-[15px] text-ruangpulih-text-desc md:text-[16px] lg:text-[18px] leading-relaxed">
                  Nantinya, di sini kamu akan menemukan game untuk membantu
                  melihat situasi dari berbagai sudut pandang dan melatih pola
                  pikir yang lebih sehat.
                </p>

                <p className="mt-4 text-[15px] text-ruangpulih-text-desc md:text-[16px] lg:text-[18px] leading-relaxed">
                  Sementara menunggu, kamu bisa kembali ke halaman Regulation
                  Game dan mencoba game regulasi emosi lain yang sudah tersedia.
                </p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
