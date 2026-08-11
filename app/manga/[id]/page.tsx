import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import BookmarkButton from "@/components/BookmarkButton";
import { auth } from "@/auth";
import { getBookmarkStatus } from "./bookmark-actions";
export default async function MangaDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const manga = await prisma.manga.findUnique({
    where: { id: Number(id) },
    include: { chapters: { orderBy: { number: "desc" } } },
  });

  if (!manga) return notFound();
  const session = await auth();
const bookmarkStatus = session?.user ? await getBookmarkStatus(manga.id) : null;

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="relative w-48 h-64 shrink-0 rounded-lg overflow-hidden shadow-xl">
            {manga.coverImage && (
              <Image
                src={manga.coverImage}
                alt={manga.title}
                fill
                sizes="192px"
                priority
                className="object-cover"
              />
            )}
          </div>

          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-2">{manga.title}</h1>
            <div className="flex items-center gap-3 mb-4">
              <span className="text-yellow-400 text-sm">★ {manga.rating.toFixed(1)}</span>
              <span className="text-zinc-500 text-sm">
                {manga.status === "completed" ? "Дууссан" : "Гарч байгаа"}
              </span>
              <span className="text-zinc-500 text-sm">👁 {manga.views.toLocaleString()}</span>
            </div>
            <div className="flex gap-2 mb-4">
              {manga.genres.split(",").filter(Boolean).map((g) => (
                <span key={g} className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full">
                  {g}
                </span>
              ))}
            </div>
            <p className="text-zinc-400 leading-relaxed">{manga.description}</p>

            <div className="flex items-center gap-3 mt-6">
  {manga.chapters.length > 0 && (
    <Link
      href={`/manga/${manga.id}/chapter/${manga.chapters[manga.chapters.length - 1].id}`}
      className="inline-block bg-orange-600 hover:bg-orange-700 px-6 py-2.5 rounded-full font-medium"
    >
      1-р бvлгээс унших
    </Link>
  )}
  {session?.user && (
    <BookmarkButton mangaId={manga.id} initialStatus={bookmarkStatus} />
  )}
</div>
          </div>
        </div>

        <div className="mt-10">
          <h2 className="text-xl font-bold mb-4">Бүлгүүд ({manga.chapters.length})</h2>
          <div className="bg-zinc-900 rounded-lg divide-y divide-zinc-800">
            {manga.chapters.map((ch) => (
              <Link
                key={ch.id}
                href={`/manga/${manga.id}/chapter/${ch.id}`}
                className="flex items-center justify-between p-4 hover:bg-zinc-800 transition"
              >
                <span>
                  Бүлэг {ch.number} {ch.title && `— ${ch.title}`}
                </span>
                <span className="text-zinc-500 text-sm">
                  {new Date(ch.createdAt).toLocaleDateString("mn-MN")}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}