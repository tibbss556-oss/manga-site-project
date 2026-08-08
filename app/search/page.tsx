import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import MangaCard from "@/components/MangaCard";
import Link from "next/link";

const ALL_GENRES = [
  "Action",
  "Drama",
  "Comedy",
  "School Life",
  "Mystery",
  "Horror",
  "Romance",
  "Fantasy",
];

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; genre?: string }>;
}) {
  const { q, genre } = await searchParams;

  const mangas = await prisma.manga.findMany({
    where: {
      AND: [
        q
          ? {
              title: {
                contains: q,
              },
            }
          : {},
        genre
          ? {
              genres: {
                contains: genre,
              },
            }
          : {},
      ],
    },
    orderBy: { updatedAt: "desc" },
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-6xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-1">Хайлтын vр дvн</h1>
        <p className="text-zinc-500 mb-6">
          {q ? `"${q}" гэсэн vгээр хайв` : "Бvх манга"}
          {genre && ` — ${genre} төрөл`}
        </p>

        <div className="flex flex-wrap gap-2 mb-8">
          <Link
            href={q ? `/search?q=${encodeURIComponent(q)}` : "/search"}
            className={`text-sm px-4 py-1.5 rounded-full ${
              !genre
                ? "bg-orange-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            Бvгд
          </Link>
          {ALL_GENRES.map((g) => (
            <Link
              key={g}
              href={`/search?${q ? `q=${encodeURIComponent(q)}&` : ""}genre=${encodeURIComponent(g)}`}
              className={`text-sm px-4 py-1.5 rounded-full ${
                genre === g
                  ? "bg-orange-600 text-white"
                  : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
              }`}
            >
              {g}
            </Link>
          ))}
        </div>

        {mangas.length === 0 ? (
          <p className="text-zinc-500">Тохирох манга олдсонгvй.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {mangas.map((m) => (
              <MangaCard key={m.id} manga={m} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}