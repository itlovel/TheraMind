import { Navbar } from "@/components/layout/Navbar";
import { ChatAIScreen } from "@/components/chat/ChatAIScreen";

export const metadata = {
  title: "Curhat ke AI | RuangPulih",
};

export default function ChatAIPage() {
  return (
    <main className="relative min-h-screen bg-ruangpulih-white">
      <div className="relative z-10 px-4 pb-28 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <ChatAIScreen />
        </div>
      </div>
    </main>
  );
}