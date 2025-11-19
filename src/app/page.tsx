import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">

      {/* Wave di kiri bawah */}
            <div className="pointer-events-none absolute -bottom-0 left-0 w-[50vw] max-w-[600px] min-w-[320px]">
              <Image
                src="/images/landing-wave.png"
                alt=""
                width={900}
                height={260}
                className="h-auto w-full"
                priority
              />
            </div>

      {/* Konten utama */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />
        <Hero />
      </div>
    </main>
  );
}
