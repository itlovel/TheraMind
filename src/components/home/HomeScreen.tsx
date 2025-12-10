"use client";

import Image from "next/image";
import Link from "next/link";
import { Niconne } from "next/font/google";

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

const FEATURES: FeatureCard[] = [
  {
    key: "quiz",
    title: "Daily Emotion Quiz",
    description: "Jawab pertanyaan untuk mengukur perasaanmu hari ini.",
    imageSrc: "/images/home/features/daily-quiz.png",
    href: "/game/daily-quiz",
  },
  {
    key: "regulation",
    title: "Regulation Game",
    description:
      "Mainkan game interaktif untuk menenangkan dan menstabilkan emosimu.",
    imageSrc: "/images/home/features/regulation-game.png",
    href: "/game/regulation",
  },
  {
    key: "tracker",
    title: "Mood Tracker",
    description:
      "Pantau pola emosi harianmu agar lebih sadar dengan suasana hati sendiri.",
    imageSrc: "/images/home/features/mood-tracker.png",
    href: "/mood/tracker",
  },
  {
    key: "journaling",
    title: "Journaling",
    description: "Simpan cerita dan ekspresikan perasaanmu secara digital.",
    imageSrc: "/images/home/features/journaling.png",
    href: "/mood/detail",
  },
  {
    key: "chat-ai",
    title: "Curhat dengan AI",
    description:
      "Lampiskan emosi dengan AI dan dapatkan respon saran menangani emosimu.",
    imageSrc: "/images/home/features/ai-chat.png",
    href: "/chat-ai",
  },
  {
    key: "article",
    title: "Artikel",
    description: "Temukan informasi dan tips seputar kesehatan mental.",
    imageSrc: "/images/home/features/articles.png",
    href: "/artikel",
  },
];

export function HomeScreen() {
  return (
    <main className="relative min-h-screen bg-white">
      {/* =============== HERO (PUTIH) =============== */}
      <section className="bg-white">
        <div className="mx-auto flex max-w-10xl flex-col gap-8 px-4 pb-12 pt-8 md:flex-row md:items-center md:px-8 lg:px-20 lg:pb-10 lg:pt-8 2xl:pb-16 2xl:pt-10 lg:min-h-[calc(100vh-120px)] 2xl:min-h-[calc(100vh-140px)]">
          {/* Kiri: teks */}
          <div className="flex-1">
            <h1 className="text-[32px] font-medium leading-tight text-black md:text-[48px] lg:text-[56px] 2xl:text-[80px]">
              Apa itu
              <br />
              TheraMind?
            </h1>

            <p
              className="mt-3 max-w-xl text-[16px] leading-relaxed text-[#8B8B8B] md:text-[18px] lg:text-[20px] 2xl:text-[24px]"
              style={{ textAlign: "justify" }} // rata kiri–kanan
            >
              TheraMind adalah website yang membantumu mengenali dan mengatur
              emosi, serta meningkatkan kesadaran kesehatan mental melalui
              artikel, quiz, dan mini-game interaktif.
            </p>

            {/* ===== Tujuan TheraMind ===== */}
            <h2 className="mt-8 text-[40px] md:text-[48px] lg:text-[64px] font-semibold leading-tight text-black">
  Tujuan TheraMind
</h2>

<div className="mt-6 space-y-4">
  {[
    "Membantu mengenali emosi.",
    "Membantu mengelola emosi.",
    "Meningkatkan literasi kesehatan mental.",
  ].map((text, idx) => (
    <div key={idx} className="relative">
      {/* Pill pink: tinggi fleksibel, ikut isi */}
      <div className="flex items-center rounded-full bg-[#F9C9D6] pl-16 pr-6 py-2 md:pl-20 md:py-3">
        <p className="text-[14px] sm:text-[16px] md:text-[18px] lg:text-[20px] font-light leading-snug text-[#222222]">
          {text}
        </p>
      </div>

      {/* Bulatan angka: ukuran tetap, diposisikan di tengah pill */}
      <div className="absolute left-0 top-1/2 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-[#696FC7] text-[18px] md:h-11 md:w-11 md:text-[20px] lg:h-13 lg:w-13 lg:text-[24px] font-normal text-white">
        {idx + 1}
      </div>
    </div>
  ))}
</div>

          </div>

          {/* Kanan: ilustrasi */}
          <div className="flex flex-1 justify-center md:justify-end">
            <Image
              src="/images/home/hero-theramind.png"
              alt="Ilustrasi TheraMind"
              width={640}
              height={640}
              className="h-auto w-[360px] md:w-[520px] lg:w-[600px]"
              priority
            />
          </div>
        </div>
      </section>

      {/* ========== FITUR INTERAKTIF (PEACH PENUH) ========== */}
      <section className="bg-[#F5D3C4]">
        <div className="mx-auto max-w-10xl px-4 py-12 md:px-8 lg:px-20">
          {/* Judul */}
          <div className="mb-10">
            <div className="flex items-baseline gap-2">
              <span className="font-medium text-black text-[40px] md:text-[64px] lg:text-[80px] leading-none">
                Fitur
              </span>
              <span
                className={`${niconne.className} leading-none text-[72px] md:text-[96px] lg:text-[128px]`}
              >
                 interaktif
              </span>
            </div>
          </div>

          {/* Grid card */}
          <div className="grid gap-8 md:grid-cols-3">
            {FEATURES.map((feature) => (
              <article
                key={feature.key}
                className="flex min-h-[400px] flex-col rounded-[30px] bg-white p-5 shadow-[0_12px_25px_rgba(0,0,0,0.08)]"
              >
                {/* Gambar – diperbesar */}
                <div className="mb-5 flex h-[300px] items-center justify-center rounded-[24px] bg-[#A7AAE1] px-5 pt-5 pb-4">
                  <Image
                    src={feature.imageSrc}
                    alt={feature.title}
                    width={480}
                    height={360}
                    className="h-[200px] w-auto object-contain"
                  />
                </div>

                {/* Teks */}
                <h3 className="text-[20px] font-medium text-[#111111] md:text-[24px] lg:text-[32px]">
                  {feature.title}
                </h3>
                <p className="mt-2 text-[14px] leading-relaxed text-[#8B8B8B] md:text-[16px] lg:text-[20px]">
                  {feature.description}
                </p>

                {/* Tombol panah */}
                <div className="mt-4 flex flex-1 items-end justify-end">
                  <Link
                    href={feature.href}
                    className="mt-5 ml-auto flex h-8 w-[72px] items-center justify-center rounded-[999px] bg-[#696FC7] shadow-[0_2px_6px_rgba(0,0,0,0.18)]"
                  >
                    <Image
                      src="/images/icons/arrow-right-white.png"
                      alt="Lihat fitur"
                      width={18}
                      height={18}
                      className="h-[18px] w-[18px]"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =============== CONTACT (PUTIH) =============== */}
      <section className="bg-white">
        {/* wave kanan bawah */}
        <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] max-w-[520px] min-w-[260px]">
          <Image
            src="/images/home/contact-wave.png"
            alt=""
            width={700}
            height={220}
            className="h-auto w-full"
          />
        </div>

        <div className="relative mx-auto max-w-10xl px-4 py-12 md:px-8 lg:px-20">
          <h2 className="mb-6 font-medium text-black text-[32px] md:text-[40px] lg:text-[48px]">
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
              <span>info@theramind.co</span>
            </div>

            {/* Alamat – icon tidak dipaksa skalanya supaya bentuknya natural */}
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