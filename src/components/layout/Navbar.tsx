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

    // Cek user saat pertama kali render
    supabase.auth.getUser().then(({ data }) => {
      if (!mounted) return;
      setIsLoggedIn(!!data.user);
    });

    // Update kalau status login berubah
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

  const itemsLoggedOut: NavItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Game", href: "/game" },
    { label: "Artikel", href: "/artikel" },
    { label: "Masuk", href: "/auth/signin" },
  ];

  const itemsLoggedIn: NavItem[] = [
    { label: "Beranda", href: "/" },
    { label: "Mood", href: "/mood" },
    { label: "Game", href: "/game" },
    { label: "Artikel", href: "/artikel" },
    { label: "Chat AI", href: "/chat-ai" },
  ];

  const navItems = isLoggedIn ? itemsLoggedIn : itemsLoggedOut;

  return (
    <header className="flex justify-center pt-4 md:pt-6">
      <nav className="flex w-full max-w-6xl items-center rounded-[9999px] bg-thera-nav px-4 py-3 shadow-nav md:px-8 lg:px-10">
        {/* Brand dengan logo menempel di ujung kiri */}
        <div className="flex items-center">
          {/* lingkaran logo setinggi navbar dan mepet kiri */}
          <div className="-ml-4 flex h-16 w-16 items-center justify-center rounded-full bg-thera-peach border-2 border-thera-nav">
            <Image
              src="/images/logo-theramind.png" // pastikan file ini ada
              alt="Logo Theramind"
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
            />
          </div>
          <span className="ml-3 text-[20px] font-medium text-black">
            Theramind
          </span>
        </div>

        {/* Menu kanan */}
        <div className="ml-6 flex flex-1 justify-end">
          <div className="flex items-center gap-3 md:gap-5">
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

  const isPrimary = label === "Masuk" || label === "Chat AI" || label === "Mood";

  const bgClass = isActive || isPrimary && isActive
    ? "bg-thera-peach"
    : "bg-white";

  return (
    <Link
      href={href}
      className={`rounded-[9999px] border border-black px-6 py-2 text-center text-[14px] font-medium text-black transition-colors ${bgClass} hover:bg-thera-peach`}
    >
      {label}
    </Link>
  );
}