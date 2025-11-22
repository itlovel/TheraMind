import { Navbar } from "@/components/layout/Navbar";
import { ArticleScreen } from "@/components/article/ArticleScreen";

export const metadata = {
  title: "Artikel Edukasi | TheraMind",
};

export default function ArtikelPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        {/* wrapper supaya lebar konten sejajar dengan halaman lain */}
        <div className="mx-auto max-w-10xl">
          <Navbar />
          <ArticleScreen />
        </div>
      </div>
    </main>
  );
}