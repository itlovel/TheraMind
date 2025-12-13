"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";

type NavItem = {
  label: string;
  href: string;
};

type AuthState = "unknown" | "loggedOut" | "loggedIn";

export function Navbar() {
  const pathname = usePathname();
  const [authState, setAuthState] = useState<AuthState>("unknown");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Cek status login Supabase sekali, dan dengarkan perubahan
  useEffect(() => {
    let mounted = true;

    const init = async () => {
      const { data } = await supabase.auth.getUser();
      if (!mounted) return;
      setAuthState(data.user ? "loggedIn" : "loggedOut");
    };

    init();

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        if (!mounted) return;
        setAuthState(session?.user ? "loggedIn" : "loggedOut");
      }
    );

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  // BELUM login: Beranda, Game, Artikel, Masuk
  const itemsLoggedOut: NavItem[] = [
    { label: "Beranda", href: "/beranda" },
    { label: "Game", href: "/game/regulation" },
    { label: "Artikel", href: "/artikel" },
    { label: "Masuk", href: "/auth/signin" },
  ];

  // SUDAH login: Beranda, Mood, Game, Artikel, Chat AI
  const itemsLoggedIn: NavItem[] = [
    { label: "Beranda", href: "/beranda" },
    { label: "Mood", href: "/mood" },
    { label: "Game", href: "/game/regulation" },
    { label: "Artikel", href: "/artikel" },
    { label: "Chat AI", href: "/chat-ai" },
  ];

  // Hanya set navItems kalau authState sudah jelas
  let navItems: NavItem[] | null = null;
  if (authState === "loggedIn") navItems = itemsLoggedIn;
  if (authState === "loggedOut") navItems = itemsLoggedOut;

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev);
  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <header className="flex justify-center pt-4 lg:pt-6">
      <nav className="relative w-full max-w-10xl bg-ruangpulih-primary-soft shadow-nav px-4 py-3 sm:px-6 rounded-none lg:rounded-[9999px] lg:px-8 lg:py-0 lg:h-[78px]">
        {/* ============= MOBILE + TABLET (<= lg) : BURGER MENU ============= */}
        <div className="lg:hidden">
          {/* bar atas: logo kiri, text RuangPulih, burger kanan */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              {/* logo bulat di kiri */}
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-ruangpulih-nav-hover">
                <Image
                  src="/images/logo-ruangpulih.png"
                  alt="Logo RuangPulih"
                  width={32}
                  height={32}
                  className="h-8 w-8 object-contain"
                />
              </div>
              <span className="text-base font-normal text-black">
                RuangPulih
              </span>
            </div>

            <button
              type="button"
              onClick={toggleMobileMenu}
              className="flex h-10 w-10 items-center justify-center"
              aria-label="Toggle navigation menu"
            >
              <span className="text-2xl leading-none text-black">
                {isMobileMenuOpen ? "✕" : "≡"}
              </span>
            </button>
          </div>

          {/* menu dropdown vertikal ketika burger dibuka */}
          {isMobileMenuOpen && navItems && (
            <div className="mt-6 flex w-full flex-col items-center gap-4 pb-2">
              {navItems.map((item) => (
                <NavButton
                  key={item.href}
                  href={item.href}
                  label={item.label}
                  pathname={pathname}
                  variant="mobile"
                  onClick={closeMobileMenu}
                />
              ))}
            </div>
          )}
        </div>

        {/* ============= DESKTOP (>= lg) : NAV HORIZONTAL ============= */}
        <div className="hidden h-[78px] items-center lg:flex">
          {/* bulatan logo kiri, setinggi navbar */}
          <div className="pointer-events-none absolute left-0 top-1/2 hidden h-[78px] aspect-square -translate-y-1/2 items-center justify-center rounded-full bg-ruangpulih-nav-hover lg:flex">
            <Image
              src="/images/logo-ruangpulih.png"
              alt="Logo RuangPulih"
              width={52}
              height={52}
              className="h-[52px] w-[52px] object-contain"
            />
          </div>

          {/* teks brand */}
          <div className="flex items-center">
            <span className="ml-[72px] text-[18px] font-normal text-black xl:text-[22px]">
              RuangPulih
            </span>
          </div>

          {/* menu pill di kanan, hanya render kalau authState sudah siap */}
          {navItems && (
            <div className="ml-6 flex flex-1 items-center justify-end">
              <div className="flex flex-nowrap items-center justify-end gap-5 xl:gap-7">
                {navItems.map((item) => (
                  <NavButton
                    key={item.href}
                    href={item.href}
                    label={item.label}
                    pathname={pathname}
                    variant="desktop"
                  />
                ))}
              </div>
            </div>
          )}
        </div>
      </nav>
    </header>
  );
}

type NavButtonProps = {
  href: string;
  label: string;
  pathname: string;
  variant?: "desktop" | "mobile";
  onClick?: () => void;
};

function NavButton({
  href,
  label,
  pathname,
  variant = "desktop",
  onClick,
}: NavButtonProps) {
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  const base =
    "rounded-[9999px] border border-black text-center font-normal text-black transition-colors hover:bg-ruangpulih-nav-hover";

  const desktopSize =
    "px-4 py-1 text-sm lg:px-5 lg:text-base xl:px-6 xl:text-lg whitespace-nowrap";
  const mobileSize = "w-full max-w-[260px] px-4 py-1.5 text-base";

  const size = variant === "mobile" ? mobileSize : desktopSize;
  const active = isActive ? "bg-ruangpulih-nav-hover" : "bg-white";

  return (
    <Link href={href} onClick={onClick} className={`${base} ${size} ${active}`}>
      {label}
    </Link>
  );
}
