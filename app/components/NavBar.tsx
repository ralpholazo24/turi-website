import Link from "next/link";
import Image from "next/image";
import { appConfig } from "../config/app";

export function NavBar() {
  return (
    <nav className="w-full py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto flex justify-between items-center">
        <Link href="/" className="flex items-center gap-3">
          <Image
            src="/icon.svg"
            alt={`${appConfig.name} Logo`}
            width={40}
            height={40}
            className="w-10 h-10"
          />
          <span className="text-xl font-bold text-black">{appConfig.name}</span>
        </Link>
        <div className="flex gap-8">
          <Link
            href="/"
            className="text-black font-medium hover:opacity-70 transition-opacity text-base"
          >
            Home
          </Link>
          <Link
            href="/privacy"
            className="text-black font-medium hover:opacity-70 transition-opacity text-base"
          >
            Privacy
          </Link>
          <Link
            href="/terms"
            className="text-black font-medium hover:opacity-70 transition-opacity text-base"
          >
            Terms
          </Link>
        </div>
      </div>
    </nav>
  );
}

