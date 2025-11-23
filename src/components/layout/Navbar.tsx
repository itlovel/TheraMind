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

export function Navbar() {
  const pathname = usePathname();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    let mounted = true;

    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setIsLoggedIn(!!data.user);
    });

    const { data: subscription } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setIsLoggedIn(!!session?.user);
      }
    );

    return () => {
      mounted = false;
      subscription.subscription.unsubscribe();
    };
  }, []);

  // ====== SUSUNAN MENU ======
  const itemsLoggedOut: NavItem[] = [
    { label: "Beranda", href: "/beranda" },
    { label: "Game", href: "/game/regulation" },
    { label: "Artikel", href: "/artikel" },
    { label: "Masuk", href: "/auth/signin" },
  ];

  const itemsLoggedIn: NavItem[] = [
    { label: "Beranda", href: "/beranda" }, // ⬅️ paling kiri setelah logo
    { label: "Mood", href: "/mood" },
    { label: "Game", href: "/game/regulation" },
    { label: "Artikel", href: "/artikel" },
    { label: "Chat AI", href: "/chat-ai" },
  ];

  const navItems = isLoggedIn ? itemsLoggedIn : itemsLoggedOut;

  return (
    <header className="flex justify-center pt-4 md:pt-6">
      <nav className="relative flex h-[78px] w-full max-w-10xl items-center rounded-[9999px] bg-thera-nav pr-6 pl-6 shadow-nav md:pr-8 md:pl-8 lg:pr-10 lg:pl-10">
        {/* Bulatan logo – menutupi ujung kiri pill */}
        <div className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 flex h-full aspect-square items-center justify-center rounded-full bg-[#F5D3C4]">
          <Image
            src="/images/logo-theramind.png"
            alt="Logo Theramind"
            width={52}
            height={52}
            className="h-[52px] w-[52px] object-contain"
          />
        </div>

        {/* Brand text – digeser supaya tidak menabrak bulatan */}
        <div className="flex items-center">
          <span className="ml-[72px] text-[18px] font-normal text-black md:text-[24px]">
            Theramind
          </span>
        </div>

        {/* Menu (semua item berjejer dari kiri ke kanan) */}
        <div className="ml-6 flex flex-1 items-center justify-end">
          <div className="flex items-center gap-5 md:gap-7 lg:gap-9">
            {navItems.map((item) => (
              <NavButton
                key={item.href}
                href={item.href}
                label={item.label}
                pathname={pathname}
              />
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}

type NavButtonProps = {
  href: string;
  label: string;
  pathname: string;
};

function NavButton({ href, label, pathname }: NavButtonProps) {
  const isActive =
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <Link
      href={href}
      className={`rounded-[9999px] border border-black px-5 py-1 text-center text-[18px] font-normal text-black md:text-[24px] ${
        isActive ? "bg-thera-peach" : "bg-white"
      } hover:bg-thera-peach transition-colors`}
    >
      {label}
    </Link>
  );
}
