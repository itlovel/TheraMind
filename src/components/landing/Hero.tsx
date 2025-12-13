import Image from "next/image";
import Link from "next/link";
import { Niconne } from "next/font/google";

const niconne = Niconne({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export function Hero() {
  return (
    <section className="mt-14 flex flex-col items-center gap-10 pb-24 md:mt-20 md:flex-row md:items-start md:justify-between">
      {/* =================== KIRI: TEKS =================== */}
      <div className="max-w-4xl">
        {/* Badge Misi Kami */}
        <div className="mb-10 inline-flex items-center rounded-full bg-ruangpulih-mint px-6 py-2">
          <span className="text-[18px] font-medium text-ruangpulih-text md:text-[20px]">
            Misi Kami
          </span>
        </div>

        {/* Heading utama */}
        <h1 className="text-[40px] font-medium leading-[1.1] text-ruangpulih-text md:text-[56px] lg:text-[64px] xl:text-[80px]">
          {/* Baris 1 */}
          <span>Balance your </span>
          <span
            className={`${niconne.className} block text-[72px] leading-[0.9] text-ruangpulih-primary md:inline md:text-[100px] lg:text-[112px] xl:text-[128px]`}
          >
            mind
          </span>
          <br />
          {/* Baris 2 */}
          <span>Track your </span>
          <span
            className={`${niconne.className} block text-[72px] leading-[0.9] text-[#E5D098] md:inline md:text-[100px] lg:text-[112px] xl:text-[128px]`}
          >
            mood
          </span>
        </h1>

        {/* Deskripsi */}
        <p className="mt-8 max-w-xl text-[16px] italic text-ruangpulih-text-desc md:text-[20px] xl:text-[24px]">
          Pahami emosimu dengan lebih baik dan bangun hidup yang lebih
          seimbang melalui mood tracker harian.
        </p>

        {/* CTA: Ayo Mulai! */}
        <div className="mt-10 flex justify-center md:justify-center">
          <Link
            href="/beranda" 
            className="inline-flex items-center gap-4 rounded-full bg-ruangpulih-primary px-10 py-3 text-[18px] font-normal text-ruangpulih-text shadow-[0_6px_18px_rgba(0,0,0,0.16)] transition hover:bg-ruangpulih-primary-hover md:text-[20px] xl:text-[24px]"
          >
            Ayo Mulai!
            <span className="flex h-11 w-11 items-center justify-center rounded-full bg-ruangpulih-white">
              <svg
                aria-hidden="true"
                viewBox="0 0 20 20"
                className="h-5 w-5 -rotate-45 text-ruangpulih-text"
                fill="none"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  d="M5 10h8M9 6l4 4-4 4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </span>
          </Link>
        </div>
      </div>

      {/* =================== KANAN: ILUSTRASI =================== */}
      <div className="w-full max-w-[420px] md:max-w-[460px] lg:max-w-[520px]">
        <Image
          src="/images/landing-hero(2).png"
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