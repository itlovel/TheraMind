import { Navbar } from "@/components/layout/Navbar";
import { JournalDetailScreen } from "@/components/mood/JournalDetailScreen";

export const metadata = {
  title: "Detail Journal | Theramind",
};

export default function JournalPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <Navbar />
        <JournalDetailScreen />
      </div>
    </main>
  );
}
