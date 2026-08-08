"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";

type FeaturedManga = {
  id: number;
  title: string;
  coverImage: string | null;
  genres: string;
};

export default function HeroCarousel({ mangas }: { mangas: FeaturedManga[] }) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (mangas.length <= 1) return;
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % mangas.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [mangas.length]);

  if (mangas.length === 0) return null;

  const current = mangas[index];

  return (
    <div className="flex flex-col items-center py-10 bg-gradient-to-b from-zinc-900 to-black">
      <div className="relative w-64 h-80 rounded-lg overflow-hidden shadow-2xl shadow-orange-900/30">
        {current.coverImage && (
          <Image
  src={current.coverImage}
  alt={current.title}
  fill
  priority
  sizes="256px"
  className="object-cover"
/>
        )}
      </div>
      <h2 className="text-2xl font-bold mt-6">{current.title}</h2>
      <div className="flex gap-2 mt-3">
        {current.genres.split(",").map((g) => (
          <span
            key={g}
            className="text-xs bg-zinc-800 text-zinc-300 px-3 py-1 rounded-full"
          >
            {g}
          </span>
        ))}
      </div>
      <Link
        href={`/manga/${current.id}`}
        className="mt-4 bg-orange-600 hover:bg-orange-700 text-sm px-5 py-2 rounded-full font-medium"
      >
        Унших
      </Link>
      <div className="flex gap-2 mt-6">
        {mangas.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2 h-2 rounded-full transition ${
              i === index ? "bg-orange-500 w-6" : "bg-zinc-700"
            }`}
          />
        ))}
      </div>
    </div>
  );
}