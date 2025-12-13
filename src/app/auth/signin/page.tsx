import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { SignInCard } from "@/components/auth/SignInCard";

export const metadata = {
  title: "Singin | RuangPulih",
};

export default function SignInPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[32vw] max-w-[420px] min-w-[220px]">
        <Image
          src="/images/signup-wave(2).png"
          alt="sign in wave"
          width={600}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      {/* Wrapper utama */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          <section className="mt-10 flex flex-col items-center gap-12 md:mt-16 md:flex-row md:items-start md:justify-between">
            {/* Card Sign In */}
            <div className="flex justify-start md:flex-1 md:mt-6 lg:mt-8">
              <SignInCard />
            </div>

            {/* Teks selamat datang + ilustrasi */}
            <div className="flex flex-1 flex-col items-center">
              <div className="mb-8 text-center">
                <h2 className="text-[32px] font-semibold text-ruangpulih-text md:text-[48px]">
                  Selamat Datang Kembali!
                </h2>
                <p className="mt-2 text-[16px] font-light text-ruangpulih-text-desc md:text-[20px]">
                  Silakan masuk ke akun mu
                </p>
              </div>

              <div className="w-full max-w-[420px] md:max-w-[460px] lg:max-w-[500px] mx-auto">
                <Image
                  src="/images/signin-illustration(2).png"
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
      </div>
    </main>
  );
}
