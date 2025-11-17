"use client";

import Link from "next/link";

export function Navbar() {
  return (
    <header className="flex justify-center pt-4 md:pt-6">
      <nav className="flex w-full max-w-5xl items-center justify-between rounded-[9999px] bg-thera-nav px-4 py-3 text-nav shadow-nav md:px-8">
        {/* Brand */}
        <div className="text-base font-semibold text-white">TheraMind</div>

        {/* Menu */}
        <div className="flex items-center gap-3 md:gap-4">
          <NavButton href="/" label="Home" />
          <NavButton href="#about" label="About" />
          <NavButton href="#blog" label="Blog" />
          {/* Sign In -> ke halaman sign up */}
          <NavButton href="/auth/signin" label="Sign In" bold />
        </div>
      </nav>
    </header>
  );
}

type NavButtonProps = {
  href: string;
  label: string;
  bold?: boolean;
};

function NavButton({ href, label, bold }: NavButtonProps) {
  return (
    <Link
      href={href}
      className={`rounded-[9999px] bg-white px-5 py-1.5 text-center text-[0.9rem] leading-none text-foreground shadow-sm transition-colors hover:bg-[#f4f4ff] ${
        bold ? "font-semibold" : "font-medium"
      }`}
    >
      {label}
    </Link>
  );
}
