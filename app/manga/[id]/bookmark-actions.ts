"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/auth";
import { revalidatePath } from "next/cache";

export type BookmarkStatus = "reading" | "completed" | "planned" | "dropped";

export async function setBookmarkStatus(mangaId: number, status: BookmarkStatus) {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Нэвтрээгvй байна");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) throw new Error("Хэрэглэгч олдсонгvй");

  await prisma.bookmark.upsert({
    where: { userId_mangaId: { userId: user.id, mangaId } },
    update: { status },
    create: { userId: user.id, mangaId, status },
  });

  revalidatePath(`/manga/${mangaId}`);
  revalidatePath("/profile");
}

export async function removeBookmark(mangaId: number) {
  const session = await auth();
  if (!session?.user?.email) throw new Error("Нэвтрээгvй байна");

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) throw new Error("Хэрэглэгч олдсонгvй");

  await prisma.bookmark
    .delete({
      where: { userId_mangaId: { userId: user.id, mangaId } },
    })
    .catch(() => {});

  revalidatePath(`/manga/${mangaId}`);
  revalidatePath("/profile");
}

export async function getBookmarkStatus(mangaId: number): Promise<BookmarkStatus | null> {
  const session = await auth();
  if (!session?.user?.email) return null;

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
  });
  if (!user) return null;

  const bookmark = await prisma.bookmark.findUnique({
    where: { userId_mangaId: { userId: user.id, mangaId } },
  });

  return (bookmark?.status as BookmarkStatus) || null;
}