import { Navbar } from "@/components/layout/Navbar";
import { UpdatePasswordCard } from "@/components/auth/UpdatePasswordCard";

export const metadata = {
  title: "Update Password | RuangPulih",
};

export default function UpdatePasswordPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-ruagpulih-white">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        {/* Jarak vertikal */}
        <section className="mx-auto mt-20 flex max-w-5xl justify-center md:mt-24 lg:mt-28">
          <UpdatePasswordCard />
        </section>
      </div>
    </main>
  );
}
