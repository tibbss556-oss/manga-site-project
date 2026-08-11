"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import Image from "next/image";
export default function Navbar() {
  const router = useRouter();
const [query, setQuery] = useState("");

function handleSearch(e: React.FormEvent) {
  e.preventDefault();
  if (query.trim()) {
    router.push(`/search?q=${encodeURIComponent(query.trim())}`);
  }
}
  const { data: session } = useSession();

  return (
    <nav className="bg-zinc-950 border-b border-zinc-800 px-8 py-4 flex items-center justify-between sticky top-0 z-50">
      <div className="flex items-center gap-2">
        <Image src="/logo.png" alt="Manga.mn лого" width={32} height={32} className="rounded-full" />
        <Link href="/" className="text-xl font-bold tracking-wide">
          SMERGEN
        </Link>
      </div>
      <div className="hidden md:flex gap-6 text-zinc-300 text-sm">
  <Link href="/search" className="hover:text-white">Жагсаалт</Link>
  <Link href="/pricing" className="hover:text-white">Багц авах</Link>
  <Link href="/terms" className="hover:text-white">Үйлчилгээний Нөхцөл</Link>
</div>
      <div className="flex items-center gap-3">
        <form onSubmit={handleSearch}>
  <input
    type="text"
    value={query}
    onChange={(e) => setQuery(e.target.value)}
    placeholder="Манга хайх..."
    className="bg-zinc-900 border border-zinc-700 rounded-full px-4 py-1.5 text-sm w-48 focus:outline-none focus:border-orange-500"
  />
</form>

        {session ? (
  <div className="flex items-center gap-3">
    <Link href="/profile" className="text-sm text-zinc-300 hover:text-white">
      {session.user?.name || session.user?.email}
    </Link>
    <button
      onClick={() => signOut({ callbackUrl: "/" })}
      className="text-sm text-zinc-300 hover:text-white"
    >
      Гарах
    </button>
  </div>
) : (
          <>
            <Link href="/login" className="text-sm text-zinc-300 hover:text-white">
              Нэвтрэх
            </Link>
            <Link
              href="/register"
              className="bg-orange-600 hover:bg-orange-700 text-sm px-4 py-1.5 rounded-full font-medium"
            >
              Бvртгvvлэх
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}