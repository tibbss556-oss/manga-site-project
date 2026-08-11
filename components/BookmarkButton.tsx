"use client";

import { useState, useTransition } from "react";
import { setBookmarkStatus, removeBookmark, BookmarkStatus } from "@/app/manga/[id]/bookmark-actions";

const STATUS_LABELS: Record<BookmarkStatus, string> = {
  reading: "Уншиж байгаа",
  completed: "Дууссан",
  planned: "Уншихаар төлөвлөсөн",
  dropped: "Хаясан",
};

export default function BookmarkButton({
  mangaId,
  initialStatus,
}: {
  mangaId: number;
  initialStatus: BookmarkStatus | null;
}) {
  const [status, setStatus] = useState<BookmarkStatus | null>(initialStatus);
  const [open, setOpen] = useState(false);
  const [isPending, startTransition] = useTransition();

  function selectStatus(newStatus: BookmarkStatus) {
    setStatus(newStatus);
    setOpen(false);
    startTransition(async () => {
      await setBookmarkStatus(mangaId, newStatus);
    });
  }

  function handleRemove() {
    setStatus(null);
    setOpen(false);
    startTransition(async () => {
      await removeBookmark(mangaId);
    });
  }

  return (
    <div className="relative">
      <button
        onClick={() => setOpen((v) => !v)}
        disabled={isPending}
        className="inline-flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 px-5 py-2.5 rounded-full font-medium transition"
      >
        {status ? `★ ${STATUS_LABELS[status]}` : "☆ Хадгалах"}
        <span className="text-xs">▾</span>
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
          <div className="absolute top-full mt-2 left-0 bg-zinc-900 border border-zinc-800 rounded-lg shadow-xl z-50 w-56 py-1">
            {(Object.keys(STATUS_LABELS) as BookmarkStatus[]).map((key) => (
              <button
                key={key}
                onClick={() => selectStatus(key)}
                className={`w-full text-left px-4 py-2 text-sm hover:bg-zinc-800 transition ${
                  status === key ? "text-orange-500" : "text-zinc-300"
                }`}
              >
                {STATUS_LABELS[key]}
              </button>
            ))}
            {status && (
              <>
                <div className="border-t border-zinc-800 my-1" />
                <button
                  onClick={handleRemove}
                  className="w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-zinc-800 transition"
                >
                  Устгах
                </button>
              </>
            )}
          </div>
        </>
      )}
    </div>
  );
}