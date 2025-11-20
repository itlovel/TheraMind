import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { SignInCard } from "@/components/auth/SignInCard";

export default function SignInPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Wave kanan bawah (ganti path kalau namanya beda) */}
      <div className="pointer-events-none absolute -bottom-0 right-0 w-[32vw] max-w-[420px] min-w-[220px]">
        <Image
          src="/images/signup-wave.png"
          alt="sign in wave"
          width={600}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        <section className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-12 md:mt-16 md:flex-row md:items-start md:justify-between">
          {/* Card Sign In (kiri) – sama offset vertikal seperti SignUp */}
          <div className="flex justify-center md:flex-1 md:mt-10 lg:mt-12">
            <SignInCard />
          </div>

          {/* Judul + ilustrasi (kanan) */}
          <div className="flex flex-1 flex-col items-center md:mt-6 md:items-center">
            <div className="mb-8 text-center">
              <h2 className="text-[32px] md:text-[36px] font-semibold text-foreground">
                Selamat Datang Kembali!
              </h2>
              <p className="mt-2 text-sm md:text-base text-thera-muted">
                Silahkan masuk ke akun mu
              </p>
            </div>

            <div className="w-full max-w-[420px]">
              <Image
                src="/images/signin-illustration.png" // ganti kalau namanya beda
                alt="Secure sign in illustration"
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
