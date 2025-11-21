import Image from "next/image";
import { Navbar } from "@/components/layout/Navbar";
import MoodScreen from "@/components/mood/MoodScreen";

export default function MoodPage() {
  return (
    <main className="relative min-h-screen bg-background">
      <div className="px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        {/* konten mood */}
        <section className="mx-auto mt-10 max-w-6xl">
          <MoodScreen />
        </section>
      </div>

      {/* wave kanan bawah */}
      <div className="pointer-events-none absolute bottom-0 right-0 w-[55vw] min-w-[320px]">
        <Image
          src="/images/signup-wave.png" // samakan dengan file yang kamu punya
          alt=""
          width={900}
          height={260}
          className="h-auto w-full"
        />
      </div>
    </main>
  );
}