"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createManga(formData: FormData) {
  const title = formData.get("title") as string;
  const description = formData.get("description") as string;
  const coverImage = formData.get("coverImage") as string;
  const genres = formData.get("genres") as string;
  const status = formData.get("status") as string;

  if (!title) throw new Error("Гарчиг заавал шаардлагатай");

  const manga = await prisma.manga.create({
    data: {
      title,
      description: description || "",
      coverImage: coverImage || null,
      genres: genres || "",
      status: status || "ongoing",
    },
  });

  redirect(`/manga/${manga.id}`);
}