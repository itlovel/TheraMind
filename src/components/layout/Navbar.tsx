"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="flex justify-center pt-4 md:pt-6">
      <nav className="flex w-full max-w-6xl items-center rounded-[9999px] bg-thera-nav px-4 py-3 shadow-nav md:px-8 lg:px-10">
        {/* Brand: Poppins Regular 24, hitam */}
        <div className="text-[24px] font-normal text-black">TheraMind</div>

        {/* Menu tengah: Home, About, Blog */}
        <div className="flex flex-1 justify-center">
          <div className="flex items-center gap-4 md:gap-6">
            <NavButton href="/" label="Home" pathname={pathname} />
            {/* About & Blog masih anchor di halaman yang sama */}
            <NavButton href="/#about" label="About" pathname={pathname} isAnchor />
            <NavButton href="/#blog" label="Blog" pathname={pathname} isAnchor />
          </div>
        </div>

        {/* Sign In di kanan, agak berjeda dari menu tengah */}
        <div className="ml-4">
          <NavButton
            href="/auth/signin"
            label="Sign In"
            pathname={pathname}
            primary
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
  primary?: boolean; // Sign In
  isAnchor?: boolean; // #about, #blog
};

function NavButton({ href, label, pathname, primary, isAnchor }: NavButtonProps) {
  // Active state: hanya untuk route halaman (Home, Sign In)
  const isActiveRoute =
    !isAnchor &&
    (href === "/"
      ? pathname === "/"
      : pathname.startsWith(href.replace(/#.*$/, "")));

  // Warna dasar: putih, kecuali Sign In (peach)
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
