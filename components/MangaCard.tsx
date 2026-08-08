import Image from "next/image";
import Link from "next/link";

type CardManga = {
  id: number;
  title: string;
  coverImage: string | null;
  rating: number;
  status: string;
};

export default function MangaCard({ manga }: { manga: CardManga }) {
  return (
    <Link
      href={`/manga/${manga.id}`}
      className="group block bg-zinc-900 rounded-lg overflow-hidden hover:ring-2 hover:ring-orange-600 transition"
    >
      <div className="relative w-full aspect-[3/4]">
        {manga.coverImage && (
          <Image
  src={manga.coverImage}
  alt={manga.title}
  fill
  sizes="(max-width: 768px) 50vw, 20vw"
  className="object-cover group-hover:scale-105 transition"
/>
        )}
        <span className="absolute top-2 left-2 bg-black/70 text-yellow-400 text-xs px-2 py-0.5 rounded">
          ★ {manga.rating.toFixed(1)}
        </span>
      </div>
      <div className="p-2">
        <p className="text-sm font-medium line-clamp-1">{manga.title}</p>
        <p className="text-xs text-zinc-500">
          {manga.status === "completed" ? "Дууссан" : "Гарч байгаа"}
        </p>
      </div>
    </Link>
  );
}