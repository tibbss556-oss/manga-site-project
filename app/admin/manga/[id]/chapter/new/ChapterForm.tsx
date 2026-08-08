"use client";

import { useState } from "react";
import { createChapter } from "./actions";
import MultiImageUploader from "@/components/MultiImageUploader";

export default function ChapterForm({ mangaId }: { mangaId: number }) {
  const [pageUrls, setPageUrls] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(formData: FormData) {
    if (pageUrls.length === 0) {
      setError("Дор хаяж нэг зураг upload хийнэ vv");
      return;
    }
    setError("");
    setSubmitting(true);
    formData.append("pageUrls", JSON.stringify(pageUrls));
    await createChapter(mangaId, formData);
  }

  return (
    <form action={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm text-zinc-400 mb-1">Бvлгийн дугаар</label>
        <input
          name="number"
          type="number"
          step="0.1"
          required
          className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-orange-500"
        />
      </div>

      <div>
        <label className="block text-sm text-zinc-400 mb-1">Бvлгийн гарчиг (заавал биш)</label>
        <input
          name="title"
          className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-orange-500"
        />
      </div>

      <MultiImageUploader onChange={setPageUrls} />

      {error && <p className="text-red-500 text-sm">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="bg-orange-600 hover:bg-orange-700 px-6 py-2.5 rounded-full font-medium disabled:opacity-50"
      >
        {submitting ? "Нэмж байна..." : `Бvлэг нэмэх (${pageUrls.length} зураг)`}
      </button>
    </form>
  );
}