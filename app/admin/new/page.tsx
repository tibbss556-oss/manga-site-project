"use client";

import { useState } from "react";
import { createManga } from "./actions";
import ImageUploader from "@/components/ImageUploader";
import Navbar from "@/components/Navbar";

export default function NewMangaPage() {
  const [coverUrl, setCoverUrl] = useState("");

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-6">Шинэ манга нэмэх</h1>

        <form action={createManga} className="space-y-5">
          <input type="hidden" name="coverImage" value={coverUrl} />

          <ImageUploader
            folder="covers"
            label="Хавтасны зураг"
            onUploaded={(url) => setCoverUrl(url)}
          />

          <div>
            <label className="block text-sm text-zinc-400 mb-1">Гарчиг</label>
            <input
              name="title"
              required
              className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">Тайлбар</label>
            <textarea
              name="description"
              rows={4}
              className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">
              Төрлүүд (таслалаар тусгаарлана)
            </label>
            <input
              name="genres"
              placeholder="Action,Drama,Comedy"
              className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-orange-500"
            />
          </div>

          <div>
            <label className="block text-sm text-zinc-400 mb-1">Төлөв</label>
            <select
              name="status"
              className="w-full bg-zinc-900 border border-zinc-700 rounded px-3 py-2 focus:outline-none focus:border-orange-500"
            >
              <option value="ongoing">Гарч байгаа</option>
              <option value="completed">Дууссан</option>
            </select>
          </div>

          <button
            type="submit"
            className="bg-orange-600 hover:bg-orange-700 px-6 py-2.5 rounded-full font-medium"
          >
            Манга нэмэх
          </button>
        </form>
      </div>
    </main>
  );
}