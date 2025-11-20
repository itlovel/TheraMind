import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { ForgotPasswordCard } from "@/components/auth/ForgotPasswordCard";

export default function ForgotPasswordPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      {/* Wave kanan bawah – sesuaikan path kalau nama filenya beda */}
      <div className="pointer-events-none absolute -bottom-0 right-0 w-[32vw] max-w-[420px] min-w-[220px]">
        <Image
          src="/images/signup-wave.png"
          alt="forgot password wave"
          width={600}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        <section className="mx-auto mt-10 flex max-w-6xl flex-col items-center gap-12 md:mt-16 md:flex-row md:items-start md:justify-between">
          {/* Card Forgot Password – diturunkan sama seperti SignUp */}
          <div className="flex justify-center md:flex-1 md:mt-10 lg:mt-12">
            <ForgotPasswordCard />
          </div>

          {/* Oh, No! + ilustrasi di kanan */}
          <div className="flex flex-1 flex-col items-center md:mt-6 md:items-center">
            <div className="mb-8 text-center">
              <h2 className="text-[32px] md:text-[36px] font-semibold text-foreground">
                Oh, Tidak!
              </h2>
            </div>

            <div className="w-full max-w-[420px]">
              <Image
                src="/images/forgot-illustration.png" // ganti kalau namanya beda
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
