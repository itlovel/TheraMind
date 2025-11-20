import Image from "next/image";
import { Niconne } from "next/font/google";

const niconne = Niconne({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export function Hero() {
  return (
    <section className="relative mx-auto mt-12 flex max-w-6xl flex-col items-center gap-10 px-4 pb-24 md:mt-16 md:flex-row md:items-start md:justify-between md:px-10 lg:px-0">
      {/* KIRI: TEKS */}
      <div className="max-w-xl">
        {/* Badge Misi Kami */}
        <div className="mb-8 inline-flex items-center rounded-[9999px] bg-thera-pink px-6 py-2">
          <span className="text-[18px] md:text-[20px] font-medium text-black">
            Misi Kami
          </span>
        </div>

        {/* Heading 1 */}
        <h2 className="text-[26px] md:text-[38px] lg:text-[50px] xl:text-[58px] font-medium leading-tight text-black">
          Balance your{" "}
          <span
            className={`${niconne.className} text-thera-primary-soft block text-[64px] leading-[0.9] md:inline md:text-[76px] lg:text-[88px] xl:text-[96px]`}
          >
            mind
          </span>
        </h2>

        {/* Heading 2 */}
        <h2 className="mt-2 text-[26px] md:text-[38px] lg:text-[50px] xl:text-[58px] font-medium leading-tight text-black">
          Track your{" "}
          <span
            className={`${niconne.className} text-thera-pink block text-[64px] leading-[0.9] md:inline md:text-[76px] lg:text-[88px] xl:text-[96px]`}
          >
            mood
          </span>
        </h2>

        {/* Deskripsi (bahasa Indonesia) */}
        <p className="mt-6 max-w-xl text-[16px] md:text-[18px] lg:text-[20px] italic text-[#8B8B8B]">
          Pahami emosimu dengan lebih baik dan bangun hidup yang lebih
          seimbang melalui mood tracker harian.
        </p>

        {/* CTA: Ayo Mulai! */}
        <div className="mt-10">
          <button className="inline-flex items-center gap-4 rounded-[9999px] bg-thera-primary px-9 py-3 text-[18px] md:text-[20px] font-medium text-white shadow-cta transition hover:bg-[#5a61c0]">
            Ayo Mulai!
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="h-4 w-4 text-black -rotate-45"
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

      {/* KANAN: ILUSTRASI PEREMPUAN + KALENDER */}
      <div className="w-full max-w-[420px] md:max-w-[460px] lg:max-w-[500px]">
        <Image
          src="/images/landing-hero.png"
          alt="Ilustrasi perempuan melacak suasana hati"
          width={540}
          height={540}
          className="h-auto w-full"
          priority
        />
      </div>
    </section>
  );
}
