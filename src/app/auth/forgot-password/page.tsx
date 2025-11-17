import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ForgotPasswordCard } from "@/components/auth/ForgotPasswordCard";

export default function ForgotPasswordPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Wave peach kanan bawah (boleh pakai file wave yang sama dengan halaman lain) */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] min-w-[320px]">
        <Image
          src="/images/signup-wave.png" // atau landing-wave.png kalau sama
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        <section className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-12 md:mt-16 md:flex-row md:items-start md:justify-between">
          {/* Kartu Forgot Password (kiri) */}
          <div className="flex justify-center md:flex-1">
            <ForgotPasswordCard />
          </div>

          {/* Judul + ilustrasi (kanan) */}
          <div className="flex flex-1 flex-col items-center md:items-start">
            <div className="mb-6 text-center md:text-left">
              <h2 className="text-[32px] font-semibold text-foreground">
                Oh, No!
              </h2>
              {/* Kalau di Figma ada subteks, bisa ditambah di sini */}
            </div>

            <div className="w-full max-w-[420px]">
              <Image
                src="/images/forgot-illustration.png"
                alt="Forgot password illustration"
                width={504}
                height={760}
                className="h-auto w-full"
                priority
              />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
