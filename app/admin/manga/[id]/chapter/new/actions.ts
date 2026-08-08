"use server";

import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";

export async function createChapter(mangaId: number, formData: FormData) {
  const number = parseFloat(formData.get("number") as string);
  const title = formData.get("title") as string;
  const pageUrls = JSON.parse(formData.get("pageUrls") as string) as string[];

  if (!number || pageUrls.length === 0) {
    throw new Error("Бvлгийн дугаар болон дор хаяж нэг зураг шаардлагатай");
  }

  const chapter = await prisma.chapter.create({
    data: {
      number,
      title: title || null,
      mangaId,
      pages: {
        create: pageUrls.map((url, i) => ({
          imageUrl: url,
          pageNumber: i + 1,
        })),
      },
    },
  });

  await prisma.manga.update({
    where: { id: mangaId },
    data: { updatedAt: new Date() },
  });

  redirect(`/manga/${mangaId}/chapter/${chapter.id}`);
}