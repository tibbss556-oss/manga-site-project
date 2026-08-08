"use client";

import { useState } from "react";
import Image from "next/image";

export default function ImageUploader({
  folder,
  label,
  onUploaded,
}: {
  folder: "covers" | "pages";
  label: string;
  onUploaded: (url: string) => void;
}) {
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setPreview(URL.createObjectURL(file));
    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("folder", folder);

    try {
      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Upload амжилтгүй боллоо");
        setUploading(false);
        return;
      }

      onUploaded(data.url);
    } catch {
      setError("Сүлжээний алдаа гарлаа");
    } finally {
      setUploading(false);
    }
  }

  return (
    <div>
      <label className="block text-sm text-zinc-400 mb-2">{label}</label>

      {preview && (
        <div className="relative w-32 h-44 rounded overflow-hidden mb-2 bg-zinc-800">
          <Image src={preview} alt="Урьдчилсан харагдац" fill className="object-cover" />
        </div>
      )}

      <input
        type="file"
        accept="image/jpeg,image/png,image/webp"
        onChange={handleFile}
        className="block text-sm text-zinc-400 file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-orange-600 file:text-white file:text-sm hover:file:bg-orange-700"
      />

      {uploading && <p className="text-xs text-zinc-500 mt-1">Хуулж байна...</p>}
      {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
    </div>
  );
}