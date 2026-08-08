import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import HeroCarousel from "@/components/HeroCarousel";
import MangaCard from "@/components/MangaCard";
import RankingSidebar from "@/components/RankingSidebar";

export default async function Home() {
  const featured = await prisma.manga.findMany({
    where: { featured: true },
    take: 5,
  });

  const latest = await prisma.manga.findMany({
    orderBy: { updatedAt: "desc" },
    take: 10,
  });

  const topRanked = await prisma.manga.findMany({
    orderBy: { views: "desc" },
    take: 7,
  });

  const completed = await prisma.manga.findMany({
    where: { status: "completed" },
    take: 5,
  });

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <HeroCarousel mangas={featured} />

      <div className="max-w-6xl mx-auto px-6 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3 space-y-10">
          {completed.length > 0 && (
            <section>
              <h2 className="text-xl font-bold mb-4">Гаргалт гүйцсэн</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                {completed.map((m) => (
                  <MangaCard key={m.id} manga={m} />
                ))}
              </div>
            </section>
          )}

          <section>
            <h2 className="text-xl font-bold mb-4">Сүүлд нэмэгдсэн</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
              {latest.map((m) => (
                <MangaCard key={m.id} manga={m} />
              ))}
            </div>
          </section>
        </div>

        <aside>
          <RankingSidebar mangas={topRanked} />
        </aside>
      </div>
    </main>
  );
}