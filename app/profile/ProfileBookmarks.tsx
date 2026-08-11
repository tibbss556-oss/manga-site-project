"use client";

import { useState } from "react";
import MangaCard from "@/components/MangaCard";

type MangaData = {
  id: number;
  title: string;
  coverImage: string | null;
  rating: number;
  status: string;
};

type BookmarkData = {
  status: string;
  manga: MangaData;
};

const TABS = [
  { key: "reading", label: "Уншиж байгаа" },
  { key: "completed", label: "Дууссан" },
  { key: "planned", label: "Уншихаар төлөвлөсөн" },
  { key: "dropped", label: "Хаясан" },
  { key: "all", label: "Бvгд" },
];

export default function ProfileBookmarks({ bookmarks }: { bookmarks: BookmarkData[] }) {
  const [activeTab, setActiveTab] = useState("reading");

  const filtered =
    activeTab === "all"
      ? bookmarks
      : bookmarks.filter((b) => b.status === activeTab);

  return (
    <div>
      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key)}
            className={`text-sm px-4 py-1.5 rounded-full transition ${
              activeTab === tab.key
                ? "bg-orange-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <p className="text-zinc-500 text-sm">Энэ ангилалд манга алга байна.</p>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {filtered.map((b) => (
            <MangaCard key={b.manga.id} manga={b.manga} />
          ))}
        </div>
      )}
    </div>
  );
}