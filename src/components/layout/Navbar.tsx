"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="flex justify-center pt-4 md:pt-6">
      {/* panjang navbar sama: max-w-6xl */}
      <nav className="flex w-full max-w-6xl items-center rounded-[9999px] bg-thera-nav px-4 py-3 shadow-nav md:px-8 lg:px-10">
        {/* BRAND: logo + nama, logo mepet ke ujung kiri */}
        <div className="flex items-center gap-3 -ml-4 md:-ml-6">
          {/* lingkaran peach setinggi navbar */}
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-thera-peach">
            <Image
              // GANTI nama file ini sama dengan logo kamu di /public/images
              src="/images/logo-theramind.png"
              alt="Logo Theramind"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-contain"
            />
          </div>

          <span className="text-[18px] md:text-[20px] lg:text-[22px] font-normal text-black">
            Theramind
          </span>
        </div>

        {/* MENU TENGAH */}
        <div className="flex flex-1 justify-center">
          <div className="flex items-center gap-4 md:gap-6">
            <NavButton
              href="/"
              label="Beranda"
              pathname={pathname}
              isAnchor={false}
            />
            <NavButton
              href="/#game"
              label="Game"
              pathname={pathname}
              isAnchor
            />
            <NavButton
              href="/#artikel"
              label="Artikel"
              pathname={pathname}
              isAnchor
            />
          </div>
        </div>

        {/* MASUK di kanan */}
        <div className="ml-4">
          <NavButton
            href="/auth/signin"
            label="Masuk"
            pathname={pathname}
            isAnchor={false}
          />
        </div>
      </nav>
    </header>
  );
}

type NavButtonProps = {
  href: string;
  label: string;
  pathname: string;
  primary?: boolean; // Masuk
  isAnchor?: boolean; // link ke section (#game, #artikel)
};

function NavButton({
  href,
  label,
  pathname,
  primary,
  isAnchor,
}: NavButtonProps) {
  // active state utk route (Beranda, Masuk)
  const isActiveRoute =
    !isAnchor &&
    (href === "/"
      ? pathname === "/"
      : pathname.startsWith(href.replace(/#.*$/, "")));

  const baseBg = primary ? "bg-thera-peach" : "bg-white";
  const bgClass = isActiveRoute ? "bg-thera-peach" : baseBg;

  return (
    <Link
      href={href}
      className={`rounded-[9999px] border border-black px-7 py-2 text-center text-[16px] leading-none text-black transition-colors ${bgClass} hover:bg-thera-peach`}
    >
      {label}
    </Link>
  );
}
