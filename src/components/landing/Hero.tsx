import Image from "next/image";
import { Niconne } from "next/font/google";

const niconne = Niconne({
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

export function Hero() {
  return (
    <section
      id="home"
      className="mx-auto flex max-w-5xl flex-col items-center gap-10 pt-16 md:flex-row md:items-start md:gap-14 lg:pt-20"
    >
      {/* Kiri: teks hero */}
      <div className="flex-1">
        {/* Badge Our Mission */}
        <div className="inline-flex items-center rounded-[9999px] bg-thera-badge px-5 py-1.5 text-badge font-semibold text-thera-muted">
          Our Mission
        </div>

        {/* Judul + deskripsi */}
        <div className="mt-6 space-y-3">
          <h1 className="text-hero-title font-medium tracking-tight text-foreground">
            {/* Poppins medium */}
            Balance your{" "}
            {/* Niconne untuk "mind" */}
            <span
              className={`${niconne.className} text-hero-title text-thera-mind`}
            >
              mind
            </span>
            <br />
            Track your{" "}
            {/* Niconne untuk "mood" */}
            <span
              className={`${niconne.className} text-hero-title text-thera-mood`}
            >
              mood
            </span>
          </h1>

          <p className="mt-2 max-w-md text-hero-body text-thera-muted">
            Understand your emotions better and build a more balanced life with
            daily mood tracking, mini games, expressive journaling, and
            educational resources about mental health.
          </p>
        </div>

        {/* Tombol Get Started */}
        <div className="mt-10">
          <button className="inline-flex items-center gap-3 rounded-[9999px] bg-thera-button px-8 py-3 text-sm font-semibold text-white shadow-cta transition hover:bg-[#5c63b8]">
            Get Started
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[0.8rem] text-thera-button">
              ↗
            </span>
          </button>
        </div>
      </div>

      {/* Kanan: ilustrasi hero */}
      <div className="flex flex-1 justify-center md:justify-end">
        <div className="relative h-auto w-full max-w-[420px]">
          <Image
            src="/images/landing-hero.png"
            alt="Woman tracking her mood with calendar and emojis"
            width={504}
            height={760}
            className="h-auto w-full"
            priority
          />
        </div>
      </div>
    </section>
  );
}
