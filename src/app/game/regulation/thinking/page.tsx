"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";

export default function ThinkingGamePage() {
  const router = useRouter();

  return (
    <main className="relative min-h-screen bg-white">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none select-none absolute bottom-0 right-0 -z-10">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/background/wave-bottom-right.png"
          alt=""
          className="w-[260px] md:w-[380px] lg:w-[460px]"
        />
      </div>

      <div className="relative z-10 px-4 pb-16 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          {/* Konten utama */}
          <section className="mt-10 md:mt-12 lg:mt-14">
            {/* Bar atas: kembali & (opsional) lainnya */}
            <div className="mb-8 flex items-center justify-between">
              <button
                type="button"
                onClick={() => router.push("/game/regulation/cards")}
                className="flex items-center gap-3 text-[18px] md:text-[20px] font-medium text-[#000000]"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]">
                  <Image
                    src="/images/icons/arrow-left-white.png"
                    alt="Kembali"
                    width={14}
                    height={14}
                  />
                </span>
                <span>Kembali</span>
              </button>

              {/* Boleh diarahkan ke game pernapasan atau daily quiz, bebas */}
              <button
                type="button"
                onClick={() => router.push("/game/breathing")}
                className="flex items-center gap-3 text-[18px] md:text-[20px] font-medium text-[#000000]"
              >
                <span>Lainnya</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]">
                  <Image
                    src="/images/icons/arrow-right-white.png"
                    alt="Game lain"
                    width={14}
                    height={14}
                  />
                </span>
              </button>
            </div>

            {/* Judul + placeholder content */}
            <div className="flex flex-col items-center text-center">
              <h1 className="text-[32px] font-semibold text-[#000000] md:text-[40px] lg:text-[48px]">
                Game Uji Pikiran
              </h1>

              {/* Card “We’re still developing this page” */}
              <div className="mt-10 w-full max-w-xl rounded-[32px] border border-[#C7C7C7] bg-[#FFF3EE] px-8 py-10 shadow-[0_6px_18px_rgba(0,0,0,0.08)]">
                <p className="text-[22px] md:text-[24px] font-medium text-[#000000]">
                  We&apos;re still developing this page ✨
                </p>
                <p className="mt-4 text-[16px] md:text-[18px] text-[#6A6A6A]">
                  Nantinya, di sini kamu akan menemukan game untuk membantu
                  melihat situasi dari berbagai sudut pandang dan melatih pola
                  pikir yang lebih sehat.
                </p>

                <p className="mt-4 text-[16px] md:text-[18px] text-[#6A6A6A]">
                  Sementara menunggu, kamu bisa mencoba game regulasi emosi
                  yang lain dulu.
                </p>

                <div className="mt-8 flex flex-wrap justify-center gap-4">
                  <button
                    type="button"
                    onClick={() => router.push("/game/breathing")}
                    className="h-10 rounded-[9999px] border border-black bg-[#696FC7] px-6 text-[16px] md:text-[18px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.18)]"
                  >
                    Ke Game Pernapasan
                  </button>
                  <button
                    type="button"
                    onClick={() => router.push("/game/regulation/cards")}
                    className="h-10 rounded-[9999px] border border-black bg-[#A7ACEC] px-6 text-[16px] md:text-[18px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.18)]"
                  >
                    Ke Game Kartu Perasaan
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
