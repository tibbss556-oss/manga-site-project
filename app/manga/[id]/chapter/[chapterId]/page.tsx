import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ChapterNav from "@/components/ChapterNav";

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
          {chapter.manga.title} — Бүлэг {chapter.number}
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
              <a href={`/manga/${chapter.manga.id}/chapter/${prevId}`}>← Өмнөх бүлэг</a>
            ) : (
              "← Өмнөх бүлэг"
            )}
          </button>
          <button
            disabled={!nextId}
            className="px-6 py-2.5 rounded-full bg-orange-600 disabled:opacity-30 hover:bg-orange-700 transition"
          >
            {nextId ? (
              <a href={`/manga/${chapter.manga.id}/chapter/${nextId}`}>Дараах бүлэг →</a>
            ) : (
              "Дараах бүлэг →"
            )}
          </button>
        </div>
      </div>
    </main>
  );
}