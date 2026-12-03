import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";
import { NavLinks, NavList } from "./nav-links";

export function Sidebar() {
  return (
    <header className="bg-olivo text-marfil md:sticky md:top-0 md:flex md:h-dvh md:w-64 md:shrink-0 md:flex-col">
      <Link href="/" className="block px-5 pt-5 md:px-7 md:pt-9">
        <Image
          src="/brand/wordmark-claro.svg"
          alt="Oblique, vive lo extraordinario"
          width={552}
          height={178}
          loading="eager"
          className="h-auto w-40 md:w-full"
        />
      </Link>
      <nav aria-label="Principal" className="px-3 py-3 md:px-4 md:py-10">
        {/* En /eventos/[id] la ruta solo se conoce al visitar la página. */}
        <Suspense fallback={<NavList pathname="" />}>
          <NavLinks />
        </Suspense>
      </nav>
    </header>
  );
}
