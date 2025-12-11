"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabaseClient";

type GameId = "breathing" | "emotion-cards" | "thought-test";

type GameCardConfig = {
  id: GameId;
  title: string;
  description: string;
  imageSrc: string;
  href: string;
  cardBg: string;
  imageBg: string;
};

const ALL_GAMES: GameCardConfig[] = [
  {
    id: "breathing",
    title: "Game Pernapasan",
    description:
      "Ikuti ritme napas untuk menurunkan ketegangan. Atur fokus agar lebih rileks.",
    imageSrc: "/images/game/regulation-breathing.png",
    href: "/game/breathing",
    cardBg: "#FFF0F5",
    imageBg: "#F2AEBB",
  },
  {
    id: "emotion-cards",
    title: "Game Kartu Perasaan",
    description:
      "Pilih kartu yang menggambarkan emosi. Coba pahami apa yang sedang kamu rasakan saat ini.",
    imageSrc: "/images/game/regulation-emotion-cards.png",
    href: "/game/regulation/cards",
    cardBg: "#F2F3FF",
    imageBg: "#A7AAE1",
  },
  {
    id: "thought-test",
    title: "Game Uji Pikiran",
    description:
      "Pilih respon terbaik untuk sebuah situasi. Belajar untuk berpikir yang lebih sehat.",
    imageSrc: "/images/game/regulation-thought-test.png",
    href: "/game/regulation/thinking",
    cardBg: "#FFF1EB",
    imageBg: "#F5D3C4",
  },
];

export function RegulationGameScreen() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authChecked, setAuthChecked] = useState(false); // ➜ untuk hilangkan flicker
  const router = useRouter();

  // cek login via Supabase
  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data } = await supabase.auth.getUser();
      if (!mounted) return;

      setIsLoggedIn(!!data.user);
      setAuthChecked(true);
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_e, session) => {
      if (!mounted) return;
      setIsLoggedIn(!!session?.user);
      setAuthChecked(true);
    });

    return () => {
      mounted = false;
      sub?.subscription.unsubscribe();
    };
  }, []);

  const gamesToShow =
    !authChecked
      ? [] // masih cek auth → jangan tampilkan card dulu biar tidak 2→3
      : isLoggedIn
      ? ALL_GAMES
      : ALL_GAMES.filter((g) => g.id !== "emotion-cards");

  const gridCols =
    gamesToShow.length === 3 ? "md:grid-cols-3" : "md:grid-cols-2";

  return (
    <section className="mt-12 md:mt-16">
      <div className="mx-auto max-w-10xl">
        <h1 className="text-center text-[32px] md:text-[40px] lg:text-[48px] font-semibold text-black">
          Regulation Game
        </h1>

        {!authChecked ? (
          // state loading singkat saat cek auth, supaya tidak kelihatan 2 card dulu
          <p className="mt-8 text-center text-sm text-[#8B8B8B]">
            Menyiapkan daftar game untukmu...
          </p>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 ${gridCols} items-stretch gap-8 md:gap-10`}
          >
            {gamesToShow.map((game) => (
              <GameCard
                key={game.id}
                config={game}
                onClick={() => router.push(game.href)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

type GameCardProps = {
  config: GameCardConfig;
  onClick: () => void;
};

function GameCard({ config, onClick }: GameCardProps) {
  const { title, description, imageSrc, cardBg, imageBg } = config;

  return (
    <article
      className="flex h-full flex-col overflow-hidden rounded-[32px] border border-[#DBDBDB] shadow-[0_4px_16px_rgba(0,0,0,0.08)]"
      style={{ backgroundColor: cardBg }}
    >
      {/* isi card di-stretch sampai bawah */}
      <div className="flex h-full flex-col px-6 pt-8 pb-6 sm:px-10 sm:pt-10 sm:pb-8">
        {/* blok ilustrasi – tinggi sama di semua card */}
        <div
          className="relative mx-auto mb-8 w-full max-w-[390px] overflow-hidden rounded-[32px]"
          style={{ backgroundColor: imageBg, minHeight: "230px" }}
        >
          <Image
            src={imageSrc}
            alt={title}
            fill
            sizes="(max-width: 768px) 80vw, 320px"
            className="object-contain object-center"
          />
        </div>

        {/* judul & deskripsi */}
        <h2 className="text-[20px] md:text-[24px] lg:text-[28px] font-medium text-[#000000]">
          {title}
        </h2>
        <p className="mt-3 text-[16px] md:text-[18px] font-normal leading-relaxed text-[#6A6A6A] break-words">
          {description}
        </p>

        {/* tombol panah selalu di pojok kanan-bawah card */}
        <button
          type="button"
          onClick={onClick}
          className="mt-auto ml-auto inline-flex h-[40px] w-[80px] items-center justify-center rounded-[9999px] bg-[#696FC7] text-white shadow-[0_3px_8px_rgba(0,0,0,0.18)] hover:brightness-105"
        >
          <Image
            src="/images/icons/arrow-right-white.png"
            alt="Mulai game"
            width={22}
            height={22}
          />
        </button>
      </div>
    </article>
  );
}
