import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import ChapterForm from "./ChapterForm";

export default async function NewChapterPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const manga = await prisma.manga.findUnique({
    where: { id: Number(id) },
  });

  if (!manga) return notFound();

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <div className="max-w-2xl mx-auto px-6 py-10">
        <h1 className="text-2xl font-bold mb-1">Шинэ бvлэг нэмэх</h1>
        <p className="text-zinc-500 mb-6">{manga.title}</p>

        <ChapterForm mangaId={manga.id} />
      </div>
    </main>
  );
}