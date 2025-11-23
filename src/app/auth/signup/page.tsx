import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { SignUpCard } from "@/components/auth/SignUpCard";

export default function SignUpPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* Wave kanan bawah – sama seperti SignIn */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[32vw] max-w-[420px] min-w-[220px]">
        <Image
          src="/images/signup-wave.png"
          alt="sign up illustration"
          width={600}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      {/* Wrapper utama: navbar + konten sejajar (max-w-10xl) */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />

          <section className="mt-10 flex flex-col items-center gap-12 md:mt-16 md:flex-row md:items-start md:justify-between">
            {/* Card Sign Up – sejajar awal navbar, sama seperti SignIn */}
            <div className="flex justify-start md:flex-1 md:mt-6 lg:mt-8">
              <SignUpCard />
            </div>

            {/* Teks + ilustrasi – sejajar akhir navbar, sama pola dengan SignIn */}
            <div className="flex flex-1 flex-col items-center">
              <div className="mb-8 text-center">
                <h2 className="text-[32px] font-semibold text-[#000000] md:text-[48px]">
                  Ayo Buat Akun!
                </h2>
                <p className="mt-2 text-[16px] font-light text-[#8B8B8B] md:text-[20px]">
                  Beberapa hal singkat sebelum kamu mulai
                </p>
              </div>

              <div className="mx-auto w-full max-w-[420px] md:max-w-[460px] lg:max-w-[500px]">
                <Image
                  src="/images/signup-illustration.png"
                  alt="Mobile sign up illustration"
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