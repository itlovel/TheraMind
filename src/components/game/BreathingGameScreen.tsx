"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type Phase = "inhale" | "hold" | "exhale";

// Durasi pola napas (box breathing ringan: 4–4–4)
const INHALE_DURATION = 4;
const HOLD_DURATION = 4;
const EXHALE_DURATION = 4;

// Berapa kali siklus napas dilakukan sebelum otomatis berhenti
const TOTAL_CYCLES = 4;

export default function BreathingGameScreen() {
  const router = useRouter();

  const [isPlaying, setIsPlaying] = useState(false);
  const [phase, setPhase] = useState<Phase>("inhale");
  const [countdown, setCountdown] = useState(INHALE_DURATION);
  const [isLoggedIn, setIsLoggedIn] = useState<boolean | null>(null);

  /* =====================================
     Cek login (untuk navigasi "Lainnya")
     ===================================== */
  useEffect(() => {
    let mounted = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setIsLoggedIn(!!data.user);
    });

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!mounted) return;
      setIsLoggedIn(!!session?.user);
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, []);

  /* ========================================
     Loop pernapasan: tarik → tahan → buang
     ======================================== */
  useEffect(() => {
    if (!isPlaying) return;

    let currentPhase: Phase = "inhale";
    let remaining = INHALE_DURATION;
    let cyclesDone = 1;

    setPhase(currentPhase);
    setCountdown(remaining);

    const interval = setInterval(() => {
      remaining -= 1;

      if (remaining <= 0) {
        if (currentPhase === "inhale") {
          currentPhase = "hold";
          remaining = HOLD_DURATION;
        } else if (currentPhase === "hold") {
          currentPhase = "exhale";
          remaining = EXHALE_DURATION;
        } else {
          // exhale selesai → cek sudah berapa siklus
          if (cyclesDone >= TOTAL_CYCLES) {
            clearInterval(interval);
            setIsPlaying(false); // sesi selesai
            return;
          }
          cyclesDone += 1;
          currentPhase = "inhale";
          remaining = INHALE_DURATION;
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

  // Kembali ke daftar Regulation Game
  function handleBack() {
    router.push("/game/regulation");
  }

  // Navigasi "Lainnya":
  // - user belum login → langsung ke Game Uji Pikiran
  // - user sudah login → ke Game Kartu Perasaan
  function handleNext() {
    const nextHref = isLoggedIn
      ? "/game/regulation/cards"
      : "/game/regulation/thinking";
    router.push(nextHref);
  }

  const phaseLabel: Record<Phase, string> = {
    inhale: "Tarik napas…",
    hold: "Tahan napas…",
    exhale: "Buang napas…",
  };

  // Kelas animasi lingkaran sesuai fase napas
  const circlePhaseClass =
    !isPlaying
      ? ""
      : phase === "inhale"
      ? "breathing-circle--inhale"
      : phase === "hold"
      ? "breathing-circle--hold"
      : "breathing-circle--exhale";

  return (
    <section className="mt-10 md:mt-12 lg:mt-14">
      {/* Bar atas: kembali & lainnya */}
      <div className="mb-6 flex items-center justify-between md:mb-8">
        <button
          type="button"
          onClick={handleBack}
          className="inline-flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text md:text-[24px]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button">
            <Image
              src="/images/icons/arrow-left-black.png"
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
          className="inline-flex items-center gap-3 text-[18px] font-medium text-ruangpulih-text md:text-[24px]"
        >
          <span>Lainnya</span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-ruangpulih-button">
            <Image
              src="/images/icons/arrow-right-black.png"
              alt="Game lain"
              width={16}
              height={16}
            />
          </span>
        </button>
      </div>

      {/* Judul */}
      <h1 className="mb-10 text-center text-[32px] font-semibold text-ruangpulih-text md:mb-12 md:text-[40px] lg:text-[48px]">
        Game Pernapasan
      </h1>

      {/* 2 kolom utama */}
      <div className="grid gap-12 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-center">
        {/* KIRI: lingkaran & tombol mulai */}
        <div className="flex flex-col items-center">
          <div
            className={[
              "breathing-circle mb-6 flex items-center justify-center rounded-full shadow-[0_12px_30px_rgba(0,0,0,0.16)]",
              "h-[220px] w-[220px] sm:h-[240px] sm:w-[240px] md:h-[300px] md:w-[300px] lg:h-[340px] lg:w-[340px]",
              circlePhaseClass,
            ].join(" ")}
          >
            {isPlaying && (
              <div className="text-center text-[18px] font-medium text-ruangpulih-text md:text-[22px]">
                <p>{phaseLabel[phase]}</p>
                <p className="mt-1 text-[16px] font-normal md:text-[18px]">
                  {countdown}s
                </p>
              </div>
            )}
          </div>

          <p className="max-w-[540px] text-center text-[16px] font-normal text-ruangpulih-text md:text-[20px]">
            Bernapaslah sesuai dengan ritme pada bola ini
          </p>

          <button
            type="button"
            onClick={handleStart}
            className="mt-6 inline-flex h-10 items-center justify-center rounded-[999px] border border-black bg-ruangpulih-button px-10 text-[18px] font-normal text-ruangpulih-text shadow-[0_3px_8px_rgba(0,0,0,0.25)] hover:brightness-105"
          >
            Mulai
          </button>
        </div>

        {/* KANAN: card hasil */}
        <div className="flex justify-center md:justify-end">
          <div className="w-full max-w-[540px] rounded-[32px] border border-[#C7C7C7] bg-ruangpulih-mint px-6 py-7 shadow-[0_6px_18px_rgba(0,0,0,0.12)] sm:px-8 sm:py-8 md:px-10 md:py-9">
            <h2 className="mb-6 text-center text-[22px] font-medium text-ruangpulih-text md:text-[26px] lg:text-[32px]">
              Result
            </h2>

            <div className="mb-5 space-y-1 text-center text-[16px] font-medium text-ruangpuliih-text md:text-[18px] lg:text-[20px]">
              <p>Tarik napas {INHALE_DURATION} detik</p>
              <p>Tahan napas {HOLD_DURATION} detik</p>
              <p>Buang napas {EXHALE_DURATION} detik</p>
            </div>

            <div className="mb-5 text-center text-[16px] font-normal text-[#6A6A6A] md:text-[18px]">
              Latihan ini cocok untuk membantu mengatasi emosi:
            </div>

            <div className="flex flex-wrap justify-center gap-3">
              {["Cemas", "Overthinking", "Grogi"].map((label) => (
                <span
                  key={label}
                  className="rounded-[999px] bg-[#88CE9C] px-5 py-2 text-[15px] font-normal text-ruangpulih-text md:text-[18px]"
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
