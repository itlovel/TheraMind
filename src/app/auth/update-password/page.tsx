import { Navbar } from "@/components/layout/Navbar";
import { UpdatePasswordCard } from "@/components/auth/UpdatePasswordCard";

export default function UpdatePasswordPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        <section className="mx-auto mt-24 flex max-w-4xl justify-center">
          <UpdatePasswordCard />
        </section>
      </div>
    </main>
  );
}
