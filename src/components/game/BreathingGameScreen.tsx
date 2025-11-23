"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";

type Phase = "inhale" | "hold" | "exhale";

export default function BreathingGameScreen() {
  const router = useRouter();

  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<Phase>("inhale");
  const [countdown, setCountdown] = useState(4);

  // Simple loop: tarik 4s -> tahan 4s -> buang 4s
  useEffect(() => {
    if (!isPlaying) return;

    setPhase("inhale");
    setCountdown(4);

    let currentPhase: Phase = "inhale";
    let remaining = 4;

    const interval = setInterval(() => {
      remaining -= 1;

      if (remaining <= 0) {
        if (currentPhase === "inhale") {
          currentPhase = "hold";
          remaining = 4;
        } else if (currentPhase === "hold") {
          currentPhase = "exhale";
          remaining = 4;
        } else {
          currentPhase = "inhale";
          remaining = 4;
        }
      }

      setPhase(currentPhase);
      setCountdown(remaining);
    }, 1000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  function handleStart() {
    setIsPlaying(true);
  }

  function handleBack() {
    router.push("/game/regulation");
  }

  function handleNext() {
    router.push("/game/regulation/cards");
  }

  const phaseLabel: Record<Phase, string> = {
    inhale: "Tarik napas…",
    hold: "Tahan napas…",
    exhale: "Buang napas…",
  };

  return (
    <section className="mt-10 md:mt-12 lg:mt-14">
      {/* Bar atas: kembali & lainnya */}
      <div className="mb-6 flex items-center justify-between md:mb-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-3 text-[18px] font-medium text-[#000000] md:text-[24px]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]">
            <Image
              src="/images/icons/arrow-left-white.png"
              alt="Kembali"
              width={16}
              height={16}
            />
          </span>
          <span>Kembali</span>
        </button>

        <button
          type="button"
          onClick={handleNext}
          className="inline-flex items-center gap-3 text-[18px] font-medium text-[#000000] md:text-[24px]"
        >
          <span>Lainnya</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#696FC7]">
            <Image
              src="/images/icons/arrow-right-white.png"
              alt="Game lain"
              width={16}
              height={16}
            />
          </span>
        </button>
      </div>

      {/* Judul */}
      <h1 className="mb-10 text-center text-[32px] font-semibold text-[#000000] md:mb-12 md:text-[40px] lg:text-[48px]">
        Game Pernapasan
      </h1>

      {/* 2 kolom utama */}
      <div className="grid gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center">
        {/* KIRI: lingkaran & tombol mulai */}
        <div className="flex flex-col items-center">
          <div
            className={[
              "breathing-circle mb-6 flex items-center justify-center rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.16)]",
              "h-[240px] w-[240px] md:h-[300px] md:w-[300px] lg:h-[340px] lg:w-[340px]",
              isPlaying ? "breathing-circle--active" : "",
            ].join(" ")}
          >
            {isPlaying && (
              <div className="text-center text-[20px] font-medium text-white md:text-[24px]">
                <p>{phaseLabel[phase]}</p>
                <p className="mt-1 text-[18px] font-normal">
                  {countdown}s
                </p>
              </div>
            )}
          </div>

          {/* ⬇️ lebih lebar dari sebelumnya */}
          <p className="max-w-[540px] text-center text-[18px] font-normal text-[#000000] md:text-[22px]">
            Bernapaslah sesuai dengan ritme pada bola ini
          </p>

          <button
            type="button"
            onClick={handleStart}
            className="mt-6 inline-flex h-10 items-center justify-center rounded-[999px] border border-black bg-[#696FC7] px-10 text-[20px] font-normal text-white shadow-[0_3px_8px_rgba(0,0,0,0.25)] hover:brightness-105"
          >
            Mulai
          </button>
        </div>

        {/* KANAN: card hasil */}
        <div className="flex justify-center md:justify-end">
          {/* ⬇️ card dibuat lebih lebar */}
          <div className="w-full max-w-[540px] rounded-[32px] border border-[#C7C7C7] bg-[#FFF3EE] px-8 py-8 shadow-[0_6px_18px_rgba(0,0,0,0.12)] md:px-10 md:py-9">
            <h2 className="mb-6 text-center text-[24px] font-medium text-[#000000] md:text-[28px] lg:text-[32px]">
              Result
            </h2>

            <div className="mb-5 space-y-1 text-center text-[18px] font-medium text-[#000000] md:text-[20px]">
              <p>Tarik napas 4 detik</p>
              <p>Tahan napas 4 detik</p>
              <p>Buang napas 4 detik</p>
            </div>

            <div className="mb-5 text-center text-[18px] font-normal text-[#6A6A6A] md:text-[20px]">
              Latihan ini cocok untuk membantu mengatasi emosi:
            </div>

            {/* ⬇️ md:flex-nowrap supaya di desktop 1 baris */}
            <div className="flex flex-wrap justify-center gap-3 md:flex-nowrap">
              {["Cemas", "Overthinking", "Grogi"].map((label) => (
                <span
                  key={label}
                  className="rounded-[999px] bg-[#F5D3C4] px-5 py-2 text-[18px] font-normal text-[#000000] md:text-[20px]"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}