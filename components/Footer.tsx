import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-800 mt-16">
      <div className="max-w-6xl mx-auto px-6 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
          {/* Лого + тайлбар */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Image src="/logo.png" alt="Manga.mn лого" width={28} height={28} />
              <span className="text-lg font-bold tracking-wide">Smergen.com</span>
            </div>
            <p className="text-sm text-zinc-500 leading-relaxed">
              Монголоор орчуулсан манга, манхва уншаарай.
            </p>
          </div>

          {/* Холбоосууд */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-300 mb-3">Холбоосууд</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>
                <Link href="/search" className="hover:text-white">Жагсаалт</Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white">Багц авах</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white">Vйлчилгээний нөхцөл</Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-white">Нууцлалын бодлого</Link>
              </li>
            </ul>
          </div>

          {/* Сошиал линкvvд */}
          <div>
            <h3 className="text-sm font-semibold text-zinc-300 mb-3">Биднийг дага</h3>
            <ul className="space-y-2 text-sm text-zinc-500">
              <li>
                <a href="https://www.facebook.com/profile.php?id=61593336200933" target="_blank" className="hover:text-white flex items-center gap-2">
                  📘 Facebook
                </a>
              </li>
              <li>
  <a href="https://www.instagram.com/smergencom/" target="_blank" className="hover:text-white flex items-center gap-2">
    📷 Instagram
  </a>
</li>
              <li>
                <a href="#" target="_blank" className="hover:text-white flex items-center gap-2">
                  🎮 Discord
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-zinc-800 mt-8 pt-6 text-center text-xs text-zinc-600">
          © {new Date().getFullYear()} Smergen.com. Бvх эрх хуулиар хамгаалагдсан.
        </div>
      </div>
    </footer>
  );
}