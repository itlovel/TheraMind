import { Navbar } from "@/components/layout/Navbar";
import { ArticleDetailScreen } from "@/components/article/ArticleDetailScreen";

// ✅ di Next 16, params adalah Promise
type Props = {
  params: Promise<{ id: string }>;
};

export default async function ArticleDetailPage({ params }: Props) {
  // harus di-await dulu
  const { id } = await params;

  return (
    <main className="relative min-h-screen overflow-hidden bg-background">
      <div className="relative z-10 px-4 pb-24 pt-6 md:px-8 lg:px-20">
        <div className="mx-auto max-w-10xl">
          <Navbar />
          {/* kirim id yang sudah di-unwrap ke client component */}
          <ArticleDetailScreen articleId={id} />
        </div>
      </div>
    </main>
  );
}
