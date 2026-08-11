"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signIn } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";

const collageImages = [
  "https://placehold.co/400x560/8b0000/ffffff?text=Ahlah+Angi",
  "https://placehold.co/400x560/e91e8c/ffffff?text=MHC",
  "https://placehold.co/400x560/c0392b/ffffff?text=Hain+Jamper",
  "https://placehold.co/400x560/1a1a2e/ffffff?text=CDG",
];

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Имэйл эсвэл нууц vг буруу байна");
      setLoading(false);
      return;
    }

    router.push("/");
    router.refresh();
  }

  return (
    <main className="min-h-screen bg-black text-white flex">
      <div className="w-full lg:w-[440px] shrink-0 flex flex-col justify-center px-8 py-12 border-r border-zinc-900">
        <div className="flex flex-col items-center mb-8">
          <span className="text-4xl mb-2">🐉</span>
          <span className="text-xl font-bold tracking-widest">SMERGEN.COM</span>
        </div>

        <div className="bg-zinc-900/60 rounded-xl p-6">
          <p className="text-center text-sm text-zinc-400 mb-5">
            Нэвтэрч мангагаа vргэлжлvvлээрэй
          </p>

          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg py-2.5 mb-3 text-sm font-medium transition"
          >
            🔴 Google-ээр нэвтрэх
          </button>
          <button
            type="button"
            className="w-full flex items-center justify-center gap-2 bg-zinc-800 hover:bg-zinc-700 rounded-lg py-2.5 mb-5 text-sm font-medium transition"
          >
            🎮 Discord-оор нэвтрэх
          </button>

          <div className="flex items-center gap-3 mb-5">
            <div className="flex-1 h-px bg-zinc-700" />
            <span className="text-xs text-zinc-500">ЭСВЭЛ</span>
            <div className="flex-1 h-px bg-zinc-700" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm mb-1">Имэйл</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@email.com"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>
            <div>
              <label className="block text-sm mb-1">Нууц vг</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-zinc-800 border border-zinc-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:border-orange-500"
              />
            </div>

            {error && <p className="text-red-500 text-sm">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-600 hover:bg-orange-700 py-2.5 rounded-lg font-medium disabled:opacity-50 transition"
            >
              {loading ? "Түр хvлээнэ vv..." : "Нэвтрэх"}
            </button>
          </form>

          <p className="text-center text-sm text-zinc-500 mt-4">
            Бvртгэлгvй юу?{" "}
            <Link href="/register" className="text-orange-500 hover:underline">
              Бvртгvvлэх
            </Link>
          </p>
        </div>

        <p className="text-center text-xs text-zinc-600 mt-8">© 2026 smergen.com</p>
      </div>

      <div className="hidden lg:grid flex-1 grid-cols-3 gap-1 p-1 overflow-hidden">
        {collageImages.map((src, i) => (
          <div key={i} className="relative h-full rounded overflow-hidden">
            <Image src={src} alt="" fill className="object-cover" />
          </div>
        ))}
      </div>
    </main>
  );
}