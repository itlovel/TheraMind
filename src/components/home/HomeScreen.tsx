"use client";

import Image from "next/image";
import Link from "next/link";
import { Niconne } from "next/font/google";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

const niconne = Niconne({
  subsets: ["latin"],
  weight: "400",
});

type FeatureCard = {
  key: string;
  title: string;
  description: string;
  imageSrc: string;
  href: string;
};

type AuthState = "unknown" | "loggedOut" | "loggedIn";

const FEATURES: FeatureCard[] = [
  {
    key: "quiz",
    title: "Daily Emotion Quiz",
    description: "Jawab pertanyaan untuk mengukur perasaanmu hari ini.",
    imageSrc: "/images/home/features/daily-quiz(2).png",
    href: "/game/daily-quiz",
  },
  {
    key: "regulation",
    title: "Regulation Game",
    description:
      "Mainkan game interaktif untuk menenangkan dan menstabilkan emosimu.",
    imageSrc: "/images/home/features/regulation-game(2).png",
    href: "/game/regulation",
  },
  {
    key: "tracker",
    title: "Mood Tracker",
    description:
      "Pantau pola emosi harianmu agar lebih sadar dengan suasana hati sendiri.",
    imageSrc: "/images/home/features/mood-tracker(2).png",
    href: "/mood/tracker",
  },
  {
    key: "journaling",
    title: "Journaling",
    description: "Simpan cerita dan ekspresikan perasaanmu secara digital.",
    imageSrc: "/images/home/features/journaling(2).png",
    href: "/mood/detail",
  },
  {
    key: "chat-ai",
    title: "Curhat dengan AI",
    description:
      "Lampiskan emosi dengan AI dan dapatkan respon saran menangani emosimu.",
    imageSrc: "/images/home/features/ai-chat(2).png",
    href: "/chat-ai",
  },
  {
    key: "article",
    title: "Artikel",
    description: "Temukan informasi dan tips seputar kesehatan mental.",
    imageSrc: "/images/home/features/articles(2).png",
    href: "/artikel",
  },
];

export function HomeScreen() {
  const [authState, setAuthState] = useState<AuthState>("unknown");
  const [blockedFeature, setBlockedFeature] = useState<FeatureCard | null>(
    null
  );

  // cek status login supabase (sama pola dengan Navbar)
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const { data } = await supabase.auth.getUser();
      if (!mounted) return;
      setAuthState(data.user ? "loggedIn" : "loggedOut");
    };

    init();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        setAuthState(session?.user ? "loggedIn" : "loggedOut");
      }
    );

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-ruangpulih-white">
      {/* Popup pembatasan fitur */}
      {blockedFeature && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ruangpulih-black/40 px-4">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-xl">
            <h2 className="text-lg font-semibold text-ruangpulih-text md:text-xl">
              Login dulu, ya ✨
            </h2>
            <p className="mt-2 text-sm text-[#555555] md:text-base">
              Kamu belum bisa mengakses fitur{" "}
              <span className="font-medium">{blockedFeature.title}</span>.
              Silakan masuk atau daftar terlebih dahulu untuk menggunakan fitur
              ini.
            </p>
            <div className="mt-5 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => setBlockedFeature(null)}
                className="rounded-full border border-[#696FC7] px-4 py-1.5 text-sm font-medium text-ruangpulih-button hover:bg-ruangpulih-button/10"
              >
                Nanti saja
              </button>
              <Link
                href="/auth/signin"
                className="rounded-full bg-[#696FC7] px-4 py-1.5 text-sm font-medium text-ruangpulih-button hover:bg-ruangpulih-primary-soft"
              >
                Masuk
              </Link>
              <Link
                href="/auth/signup"
                className="rounded-full bg-[#F49D37] px-4 py-1.5 text-sm font-medium text-white hover:bg-ruangpulih-almond]"
              >
                Daftar
              </Link>
            </div>
          </div>
        </div>
      )}

      {/* =============== HERO (PUTIH) =============== */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-10xl flex-col gap-8 px-4 pb-12 pt-8 md:flex-row md:items-center md:px-8 lg:px-20 lg:pb-10 lg:pt-8 2xl:pb-16 2xl:pt-10 lg:min-h-[calc(100vh-120px)] 2xl:min-h-[calc(100vh-140px)]">
          {/* Kiri: teks */}
          <div className="flex-1">
            <h1 className="text-[32px] font-medium leading-tight text-ruangpulih-text md:text-[48px] lg:text-[56px] 2xl:text-[80px]">
              Apa itu
              <br />
              RuangPulih?
            </h1>

            <p
              className="mt-3 max-w-xl text-[16px] leading-relaxed text-ruangpulih-text-desc md:text-[18px] lg:text-[20px] 2xl:text-[24px]"
              style={{ textAlign: "justify" }} // rata kiri–kanan
            >
              RuangPulih adalah website yang membantumu mengenali dan mengatur
              emosi, serta meningkatkan kesadaran kesehatan mental melalui
              artikel, quiz, dan mini-game interaktif.
            </p>

            {/* ===== Tujuan RuangPulih ===== */}
            <h2 className="mt-8 text-[40px] md:text-[48px] lg:text-[64px] font-semibold leading-tight text-ruangpulih-text">
  Tujuan RuangPulih
</h2>

<div className="mt-6 space-y-4">
  {[
    "Membantu mengenali emosi.",
    "Membantu mengelola emosi.",
    "Meningkatkan literasi kesehatan mental.",
  ].map((text, idx) => (
    <div key={idx} className="relative">
      {/* Pill pink */}
      <div className="flex items-center rounded-full bg-ruangpulih-almond pl-16 pr-6 py-2 md:pl-20 md:py-3">
        <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-light leading-snug text-ruangpulih-text">
          {text}
        </p>
      </div>

      {/* Bulatan angka */}
      <div className="absolute left-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-ruangpulih-primary text-[18px] md:h-11 md:w-11 md:text-[20px] lg:h-13 lg:w-13 lg:text-[24px] font-normal text-ruangpulih-text">
        {idx + 1}
      </div>
    </div>
  ))}
</div>

          </div>

          {/* Kanan: ilustrasi */}
          <div className="flex flex-1 justify-center md:justify-end">
            <Image
              src="/images/home/hero-ruangpulih.png"
              alt="Ilustrasi RuangPulih"
              width={640}
              height={640}
              className="h-auto w-[360px] md:w-[520px] lg:w-[600px]"
              priority
            />
          </div>
        </div>
      </section>

      {/* ========== FITUR INTERAKTIF ========== */}
      <section className="bg-ruangpulih-primary-soft">
  <div className="mx-auto max-w-10xl px-4 py-12 md:px-8 lg:px-20">
  {/* Judul */}
  <div className="mb-10">
    <h2 className="flex flex-col items-start text-ruangpulih-text leading-none md:flex-row md:items-baseline">
      <span className="font-medium text-[32px] sm:text-[40px] md:text-[64px] lg:text-[80px]">
        Fitur
      </span>
      <span
        className={`${niconne.className} mt-1 text-[40px] sm:text-[48px] md:mt-0 md:ml-4 md:text-[80px] lg:text-[96px]`}
      >
        interaktif
      </span>
    </h2>
  </div>

          {/* Grid card */}
          <div className="grid gap-8 md:grid-cols-3">
            {FEATURES.map((feature) => {
              // fitur yang butuh login dulu
              const isRestrictedKey =
                feature.key === "tracker" ||
                feature.key === "journaling" ||
                feature.key === "chat-ai";

              const shouldBlock = isRestrictedKey && authState !== "loggedIn";

              return (
                <article
                  key={feature.key}
                  className="flex min-h-[400px] flex-col rounded-[30px] bg-white p-5 shadow-[0_12px_25px_rgba(0,0,0,0.08)]"
                >
                  {/* Gambar */}
                  <div className="mb-5 flex h-[300px] items-center justify-center rounded-[24px] bg-ruangpulih-mint px-5 pt-5 pb-4">
                    <Image
                      src={feature.imageSrc}
                      alt={feature.title}
                      width={480}
                      height={360}
                      className="h-[200px] w-auto object-contain"
                    />
                  </div>

                  {/* Teks */}
                  <h3 className="text-[20px] font-medium text-ruangpulih-text md:text-[24px] lg:text-[32px]">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-ruangpulih-text-desc md:text-[16px] lg:text-[20px]">
                    {feature.description}
                  </p>

                  {/* Tombol panah */}
                  <div className="mt-4 flex flex-1 items-end justify-end">
                    <Link
                      href={feature.href}
                      onClick={(e) => {
                        if (shouldBlock) {
                          e.preventDefault();
                          setBlockedFeature(feature);
                        }
                      }}
                      className="mt-5 ml-auto flex h-8 w-[72px] items-center justify-center rounded-[999px] bg-ruangpulih-button shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
                    >
                      <Image
                        src="/images/icons/arrow-right-black.png"
                        alt="Lihat fitur"
                        width={18}
                        height={18}
                        className="h-[18px] w-[18px]"
                      />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* =============== CONTACT (PUTIH) =============== */}
      <section className="bg-white">
        {/* wave kanan bawah */}
        <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] max-w-[520px] min-w-[260px]">
          <Image
            src="/images/home/contact-wave(2).png"
            alt=""
            width={700}
            height={220}
            className="h-auto w-full"
          />
        </div>

        <div className="relative mx-auto max-w-10xl px-4 py-12 md:px-8 lg:px-20">
          <h2 className="mb-6 font-medium text-ruangpulih-text text-[32px] md:text-[40px] lg:text-[48px]">
            Contact Us
          </h2>

          <div className="space-y-3 text-[14px] leading-relaxed text-[#6A6A6A] md:text-[16px] lg:text-[20px]">
            {/* Telepon */}
            <div className="flex items-start gap-3">
              <Image
                src="/images/home/contact/phone.png"
                alt="Phone"
                width={20}
                height={20}
                className="mt-[2px]"
              />
              <span>+62 812-3456-7891</span>
            </div>

            {/* Email */}
            <div className="flex items-start gap-3">
              <Image
                src="/images/home/contact/mail.png"
                alt="Email"
                width={20}
                height={20}
                className="mt-[2px]"
              />
              <span>info@ruangpulih.com</span>
            </div>

            {/* Alamat */}
            <div className="flex items-start gap-3">
              <Image
                src="/images/home/contact/location.png"
                alt="Location"
                width={20}
                height={20}
                className="mt-[3px]"
              />
              <span>
                Jln. Veteran, Ketawanggede
                <br />
                Kota Malang 65113
              </span>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}