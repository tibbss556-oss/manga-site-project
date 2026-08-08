"use client";

import { useState } from "react";
import Image from "next/image";

type UploadedPage = {
  id: string;
  url: string;
  uploading: boolean;
};

export default function MultiImageUploader({
  onChange,
}: {
  onChange: (urls: string[]) => void;
}) {
  const [pages, setPages] = useState<UploadedPage[]>([]);
  const [error, setError] = useState("");

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    setError("");

    const newEntries: UploadedPage[] = files.map((f) => ({
      id: `${Date.now()}-${Math.random()}`,
      url: URL.createObjectURL(f),
      uploading: true,
    }));

    setPages((prev) => [...prev, ...newEntries]);

    const uploadedUrls: string[] = [];

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const formData = new FormData();
      formData.append("file", file);
      formData.append("folder", "pages");

      try {
        const res = await fetch("/api/upload", { method: "POST", body: formData });
        const data = await res.json();

        if (!res.ok) {
          setError(data.error || "Зарим зураг upload хийхэд алдаа гарлаа");
          continue;
        }

        uploadedUrls.push(data.url);

        setPages((prev) =>
          prev.map((p) =>
            p.id === newEntries[i].id ? { ...p, url: data.url, uploading: false } : p
          )
        );
      } catch {
        setError("Сvлжээний алдаа гарлаа");
      }
    }

    setPages((current) => {
      const finalUrls = current
        .filter((p) => !p.uploading)
        .map((p) => p.url);
      onChange(finalUrls);
      return current;
    });
  }

  function removePage(id: string) {
    setPages((prev) => {
      const updated = prev.filter((p) => p.id !== id);
      onChange(updated.filter((p) => !p.uploading).map((p) => p.url));
      return updated;
    });
  }

  return (
    <div>
      <label className="block text-sm text-zinc-400 mb-2">
        Хуудасны зурагнууд (олон зураг зэрэг сонгож болно)
      </label>

      <input
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFiles}
        className="block text-sm text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-orange-600 file:text-white file:text-sm hover:file:bg-orange-700"
      />

      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}

      {pages.length > 0 && (
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-4">
          {pages.map((p, i) => (
            <div key={p.id} className="relative">
              <div className="relative w-full aspect-[3/4] rounded overflow-hidden bg-zinc-800">
                <Image src={p.url} alt={`Хуудас ${i + 1}`} fill className="object-cover" />
                {p.uploading && (
                  <div className="absolute inset-0 bg-black/60 flex items-center justify-center text-xs">
                    Хуулж байна...
                  </div>
                )}
              </div>
              <span className="absolute top-1 left-1 bg-black/70 text-xs px-1.5 rounded">
                {i + 1}
              </span>
              <button
                type="button"
                onClick={() => removePage(p.id)}
                className="absolute top-1 right-1 bg-red-600 hover:bg-red-700 text-xs w-5 h-5 rounded-full flex items-center justify-center"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}