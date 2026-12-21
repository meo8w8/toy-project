// 헤더
import Link from "next/link";
import Image from "next/image";

export function Header() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <nav className="mx-auto flex items-center gap-6 px-4 py-3">
        <Link
          href="/"
          className="font-bold text-maple-700 flex items-center mx-1 md:mx-2 xl:mx-5"
        >
          <Image
            src="/logo.png"
            alt="메랩"
            width={0}
            height={0}
            className="h-8 w-8"
          />
          <span className="ml-2">메랩</span>
        </Link>
      </nav>
    </header>
  );
}
