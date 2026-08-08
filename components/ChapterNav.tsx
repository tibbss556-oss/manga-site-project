"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";

type ChapterOption = {
  id: number;
  number: number;
};

export default function ChapterNav({
  mangaId,
  mangaTitle,
  currentChapterId,
  currentNumber,
  chapters,
  prevId,
  nextId,
}: {
  mangaId: number;
  mangaTitle: string;
  currentChapterId: number;
  currentNumber: number;
  chapters: ChapterOption[];
  prevId: number | null;
  nextId: number | null;
}) {
  const router = useRouter();

  return (
    <div className="sticky top-0 z-40 bg-zinc-950/95 backdrop-blur border-b border-zinc-800 px-4 py-3 flex items-center justify-between gap-4">
      <Link
        href={`/manga/${mangaId}`}
        className="text-sm text-zinc-400 hover:text-white truncate max-w-[30%]"
      >
        ← {mangaTitle}
      </Link>

      <div className="flex items-center gap-2">
        <button
          disabled={!prevId}
          onClick={() => prevId && router.push(`/manga/${mangaId}/chapter/${prevId}`)}
          className="px-3 py-1.5 rounded bg-zinc-800 text-sm disabled:opacity-30 hover:bg-zinc-700 transition"
        >
          ← Өмнөх
        </button>

        <select
          value={currentChapterId}
          onChange={(e) => router.push(`/manga/${mangaId}/chapter/${e.target.value}`)}
          className="bg-zinc-800 text-sm rounded px-3 py-1.5 border border-zinc-700 focus:outline-none"
        >
          {chapters.map((ch) => (
            <option key={ch.id} value={ch.id}>
              Бүлэг {ch.number}
            </option>
          ))}
        </select>

        <button
          disabled={!nextId}
          onClick={() => nextId && router.push(`/manga/${mangaId}/chapter/${nextId}`)}
          className="px-3 py-1.5 rounded bg-zinc-800 text-sm disabled:opacity-30 hover:bg-zinc-700 transition"
        >
          Дараах →
        </button>
      </div>
    </div>
  );
}