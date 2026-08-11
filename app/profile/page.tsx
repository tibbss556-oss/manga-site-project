import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import Navbar from "@/components/Navbar";
import ProfileForms from "./ProfileForms";
import ProfileBookmarks from "./ProfileBookmarks";

export default async function ProfilePage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: { email: session.user.email },
    include: {
      bookmarks: {
        include: { manga: true },
        orderBy: { updatedAt: "desc" },
      },
    },
  });

  if (!user) redirect("/login");

  const counts = {
    reading: user.bookmarks.filter((b) => b.status === "reading").length,
    planned: user.bookmarks.filter((b) => b.status === "planned").length,
    completed: user.bookmarks.filter((b) => b.status === "completed").length,
    dropped: user.bookmarks.filter((b) => b.status === "dropped").length,
  };

  const hasVip = !!(user.subscriptionUntil && user.subscriptionUntil > new Date());
  const daysLeft = user.subscriptionUntil
    ? Math.max(
        0,
        Math.ceil((user.subscriptionUntil.getTime() - Date.now()) / (1000 * 60 * 60 * 24))
      )
    : 0;

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />

      <div className="max-w-4xl mx-auto px-6 py-10">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-zinc-800 flex items-center justify-center text-2xl font-bold shrink-0">
            {(user.name || user.email).charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-2xl font-bold">{user.name || "Нэргvй"}</h1>
            <p className="text-zinc-500 text-sm">{user.email}</p>
          </div>
        </div>

        <div
          className={`rounded-xl p-5 mb-6 border ${
            hasVip
              ? "bg-gradient-to-r from-orange-950/40 to-zinc-900 border-orange-800"
              : "bg-zinc-900 border-zinc-800"
          }`}
        >
          {hasVip ? (
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">👑</span>
                <div>
                  <p className="font-semibold text-orange-400">VIP эрх идэвхтэй</p>
                  <p className="text-sm text-zinc-400">
                    Дуусах хугацаа:{" "}
                    {user.subscriptionUntil!.toLocaleDateString("mn-MN", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </p>
                </div>
              </div>
              <span className="text-xs bg-orange-600 px-3 py-1 rounded-full font-medium">
                {daysLeft} хоног vлдсэн
              </span>
            </div>
          ) : (
            <div className="flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <span className="text-2xl">🔒</span>
                <div>
                  <p className="font-semibold text-zinc-300">VIP эрх байхгvй</p>
                  <p className="text-sm text-zinc-500">
                    Бvх манга хязгааргvй уншихын тулд эрх идэвхжvvлнэ vv
                  </p>
                </div>
              </div>
              <a
                href="/pricing"
                className="text-sm bg-orange-600 hover:bg-orange-700 px-4 py-1.5 rounded-full font-medium"
              >
                Багц авах
              </a>
            </div>
          )}
        </div>

        <div className="grid grid-cols-4 gap-3 mb-8">
          <div className="bg-zinc-900 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-orange-500">{counts.reading}</p>
            <p className="text-xs text-zinc-500 mt-1">Уншиж байгаа</p>
          </div>
          <div className="bg-zinc-900 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-blue-400">{counts.planned}</p>
            <p className="text-xs text-zinc-500 mt-1">Төлөвлөсөн</p>
          </div>
          <div className="bg-zinc-900 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-green-500">{counts.completed}</p>
            <p className="text-xs text-zinc-500 mt-1">Дууссан</p>
          </div>
          <div className="bg-zinc-900 rounded-lg p-4 text-center">
            <p className="text-2xl font-bold text-zinc-500">{counts.dropped}</p>
            <p className="text-xs text-zinc-500 mt-1">Хаясан</p>
          </div>
        </div>

        <ProfileBookmarks
          bookmarks={user.bookmarks.map((b) => ({
            status: b.status,
            manga: b.manga,
          }))}
        />

        <div className="mt-10">
          <ProfileForms name={user.name || ""} email={user.email} />
        </div>
      </div>
    </main>
  );
}