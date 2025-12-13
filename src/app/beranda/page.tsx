import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import { HomeScreen } from "@/components/home/HomeScreen";

export const metadata = {
  title: "RuangPulih – Balance Your Mind, Track Your Mood",
};

export default function HomePage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-white">
      {/* NAVBAR */}
      <div className="relative z-10 px-4 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
        </div>
      </div>

      {/* KONTEN HOME */}
      <div className="relative z-10">
        <HomeScreen />
      </div>
    </main>
  );
}