import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import { auth } from "@/auth";
import Link from "next/link";
import ChapterNav from "@/components/ChapterNav";
import Navbar from "@/components/Navbar";

export default async function ChapterReader({
  params,
}: {
  params: Promise<{ id: string; chapterId: string }>;
}) {
  const { id, chapterId } = await params;

  const chapter = await prisma.chapter.findUnique({
    where: { id: Number(chapterId) },
    include: { pages: { orderBy: { pageNumber: "asc" } }, manga: true },
  });

  if (!chapter) return notFound();

  const allChapters = await prisma.chapter.findMany({
    where: { mangaId: Number(id) },
    orderBy: { number: "asc" },
    select: { id: true, number: true },
  });

  const currentIndex = allChapters.findIndex((c) => c.id === chapter.id);
  const prevId = currentIndex > 0 ? allChapters[currentIndex - 1].id : null;
  const nextId =
    currentIndex < allChapters.length - 1 ? allChapters[currentIndex + 1].id : null;

  // Эрх шалгах
  const session = await auth();
  let hasAccess = false;

  if (session?.user?.email) {
    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });
    hasAccess = !!(user?.subscriptionUntil && user.subscriptionUntil > new Date());
  }

  // Эхний бvлгийг vнэгvй vзvvлэх (заавал биш, хvсвэл устгаж болно)
  const isFirstChapter = currentIndex === 0;
  const canRead = hasAccess || isFirstChapter;

  if (!canRead) {
    return (
      <main className="min-h-screen bg-black text-white">
        <Navbar />
        <div className="max-w-md mx-auto px-6 py-24 text-center">
          <p className="text-4xl mb-4">🔒</p>
          <h1 className="text-xl font-bold mb-2">Энэ бvлэг түгжээтэй байна</h1>
          <p className="text-zinc-400 text-sm mb-6">
            {chapter.manga.title} — Бvлэг {chapter.number}-г уншихын тулд идэвхтэй эрх шаардлагатай.
          </p>
          <Link
            href="/pricing"
            className="inline-block bg-orange-600 hover:bg-orange-700 px-6 py-2.5 rounded-full font-medium"
          >
            Багц авах
          </Link>
          {!session?.user && (
            <p className="text-zinc-500 text-sm mt-4">
              Аль хэдийн эрхтэй юу?{" "}
              <Link href="/login" className="text-orange-500 hover:underline">
                Нэвтрэх
              </Link>
            </p>
          )}
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <ChapterNav
        mangaId={chapter.manga.id}
        mangaTitle={chapter.manga.title}
        currentChapterId={chapter.id}
        currentNumber={chapter.number}
        chapters={allChapters}
        prevId={prevId}
        nextId={nextId}
      />

      <div className="max-w-3xl mx-auto py-6 flex flex-col items-center">
        <h1 className="text-lg font-semibold mb-6 text-zinc-300">
          {chapter.manga.title} — Бvлэг {chapter.number}
        </h1>

        {chapter.pages.map((page) => (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            key={page.id}
            src={page.imageUrl}
            alt={`Хуудас ${page.pageNumber}`}
            className="w-full"
            loading="lazy"
          />
        ))}

        <div className="flex items-center gap-4 mt-10 mb-16">
          <button
            disabled={!prevId}
            className="px-6 py-2.5 rounded-full bg-zinc-800 disabled:opacity-30 hover:bg-zinc-700 transition"
          >
            {prevId ? (
              <a href={`/manga/${chapter.manga.id}/chapter/${prevId}`}>← Өмнөх бvлэг</a>
            ) : (
              "← Өмнөх бvлэг"
            )}
          </button>
          <button
            disabled={!nextId}
            className="px-6 py-2.5 rounded-full bg-orange-600 disabled:opacity-30 hover:bg-orange-700 transition"
          >
            {nextId ? (
              <a href={`/manga/${chapter.manga.id}/chapter/${nextId}`}>Дараах бvлэг →</a>
            ) : (
              "Дараах бvлэг →"
            )}
          </button>
        </div>
      </div>
    </main>
  );
}