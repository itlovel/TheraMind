import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/landing/Hero";

export const metadata = {
  title: "TheraMind – Balance Your Mind, Track Your Mood",
};

export default function LandingPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* (Opsional) wave di bawah kanan, kalau punya asset-nya */}
      <div className="pointer-events-none absolute bottom-0 left-0 w-[55vw] max-w-[640px] min-w-[320px]">
        <Image
          src="/images/landing-wave.png" // ganti sesuai nama file wave-mu
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
          priority
        />
      </div>

      {/* Konten utama sejajar dengan navbar: max-w-10xl */}
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <Hero />
        </div>
      </div>
    </main>
  );
}