import { Navbar } from "@/components/layout/Navbar";
import { EmailSentCard } from "@/components/auth/EmailSentCard";

export const metadata = {
  title: "Email Sent | RuangPulih",
};

type SearchParams = {
  type?: string;
  email?: string;
};

export default async function EmailSentPage({
  searchParams,
}: {
  // mengirim searchParams sebagai Promise
  searchParams: Promise<SearchParams>;
}) {
  const params = await searchParams;

  const rawType = params.type;
  const type = rawType === "reset" ? "reset" : "signup";

  const email = params.email
    ? decodeURIComponent(params.email)
    : undefined;

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-10 lg:px-20">
        <Navbar />

        {/* CARD */}
        <section className="mx-auto mt-20 flex max-w-4xl justify-center md:mt-24 lg:mt-28">
          <EmailSentCard type={type} email={email} />
        </section>
      </div>
    </main>
  );
}
