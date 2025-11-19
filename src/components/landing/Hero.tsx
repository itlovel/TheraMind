import Image from "next/image";
import { Niconne } from "next/font/google";

const niconne = Niconne({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export function Hero() {
  return (
    <section className="relative mx-auto mt-14 flex max-w-6xl flex-col items-center gap-10 px-4 pb-24 md:mt-20 md:flex-row md:items-start md:justify-between md:px-10 lg:px-0">
      {/* Kiri: teks */}
      <div className="max-w-xl">
        {/* Our Mission badge: Poppins Medium 20, bg F2AEBB */}
        <div className="mb-6 inline-flex items-center rounded-[9999px] bg-thera-pink px-6 py-2">
          <span className="text-[20px] font-medium text-foreground">
            Our Mission
          </span>
        </div>

        {/* Heading 1: Balance your mind */}
        <h1 className="text-[40px] font-medium leading-[1.1] text-black md:text-[56px] lg:text-[80px]">
          Balance your{" "}
          <span
            className={`${niconne.className} block text-[72px] leading-[0.9] text-thera-primary-soft md:inline md:text-[96px] lg:text-[128px]`}
          >
            mind
          </span>
        </h1>

        {/* Heading 2: Track your mood */}
        <h1 className="mt-2 text-[40px] font-medium leading-[1.1] text-black md:text-[56px] lg:text-[80px]">
          Track your{" "}
          <span
            className={`${niconne.className} block text-[72px] leading-[0.9] text-thera-pink md:inline md:text-[96px] lg:text-[128px]`}
          >
            mood
          </span>
        </h1>

        {/* Subtitle: Poppins Italic 24, #8B8B8B */}
        <p className="mt-6 text-[18px] italic text-[#8B8B8B] md:text-[20px] lg:text-[24px]">
          Understand your emotions better and build a more balanced life with
          daily mood tracking
        </p>

        {/* CTA Get Started: Poppins Regular 24, bg 696FC7, teks putih + icon panah */}
        <div className="mt-10">
          <button className="inline-flex items-center gap-4 rounded-[9999px] bg-thera-primary px-10 py-3 text-[20px] font-normal text-white shadow-cta transition hover:bg-[#5a61c0] md:text-[22px] lg:text-[24px]">
            Get Started
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="h-4 w-4 text-black"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  d="M5 10h8M9 6l4 4-4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </button>
        </div>
      </div>

      {/* Kanan: ilustrasi */}
      <div className="w-full max-w-[420px] md:max-w-[460px] lg:max-w-[500px]">
        <Image
          src="/images/landing-hero.png"
          alt="Woman tracking her mood over the week"
          width={540}
          height={540}
          className="h-auto w-full"
          priority
        />
      </div>
    </section>
  );
}
