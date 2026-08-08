import Image from "next/image";
import Link from "next/link";

type RankedManga = {
  id: number;
  title: string;
  coverImage: string | null;
  genres: string;
};

export default function RankingSidebar({ mangas }: { mangas: RankedManga[] }) {
  return (
    <div className="bg-zinc-900 rounded-lg p-4">
      <h3 className="text-orange-500 text-xs font-semibold mb-1">♦ ЖАГСААЛТ</h3>
      <h2 className="text-lg font-bold mb-4">Эрэлттэй</h2>
      <div className="flex flex-col gap-3">
        {mangas.map((m, i) => (
          <Link
            key={m.id}
            href={`/manga/${m.id}`}
            className="flex items-center gap-3 hover:bg-zinc-800 rounded p-1 transition"
          >
            <span className="text-orange-500 font-bold w-4 text-center">{i + 1}</span>
            <div className="relative w-10 h-14 rounded overflow-hidden shrink-0">
              {m.coverImage && (
                <Image src={m.coverImage} alt={m.title} fill sizes="40px" className="object-cover" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm line-clamp-1">{m.title}</p>
              <p className="text-xs text-zinc-500 line-clamp-1">
                {m.genres.split(",")[0]}
              </p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}