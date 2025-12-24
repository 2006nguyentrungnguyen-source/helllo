"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { cn } from "@/app/lib/cn";
import CartIndicator from "@/components/CartIndicator";

export default function SiteHeader() {
  const pathname = usePathname();
  const [q, setQ] = useState("");

  // ❌ Các trang KHÔNG hiện khung chào mừng
  const hideWelcomePages = ["/shop", "/cart", "/login", "/register"];
  const hideWelcome = hideWelcomePages.includes(pathname);

  const Nav = ({
    href,
    children,
  }: {
    href: string;
    children: React.ReactNode;
  }) => {
    const active = pathname === href;

    return (
      <Link
        href={href}
        className={cn(
          "px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300",
          "hover:bg-[#f3e9df] hover:-translate-y-0.5",
          active
            ? "bg-[#6b3f2a] text-white shadow-md"
            : "text-[#6b3f2a]"
        )}
      >
        {children}
      </Link>
    );
  };

  // Khung chào mừng Highlands Coffee
  const WelcomeLarge = () => (
    <div className="max-w-4xl mx-auto mt-6 mb-8 px-8 py-6 rounded-xl bg-[#f7efe8] border-2 border-[#6b3f2a] shadow-lg text-center">
      <p className="text-3xl md:text-4xl font-extrabold text-[#6b3f2a]">
        ☕ Chào mừng đến Highlands Coffee
      </p>
    </div>
  );

  return (
    <header className="sticky top-0 z-50 bg-[#fffaf5] border-b border-[#e6d8cc]">
      {/* MAIN HEADER */}
      <div className="container mx-auto max-w-6xl px-4 h-16 flex items-center gap-4">
        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/OIP.jpg"
            alt="Highlands Coffee"
            width={44}
            height={44}
            className="rounded-full shadow-sm"
          />
          <span className="hidden sm:block font-bold text-[#6b3f2a]">
            Highlands Coffee
          </span>
        </Link>

        {/* SEARCH */}
        <div className="hidden md:flex flex-1 max-w-md mx-6">
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Tìm đồ uống yêu thích..."
            aria-label="Tìm kiếm"
            className="
              w-full h-10 rounded-full px-4 text-sm
              bg-[#f7efe8] border border-[#e0cfc2]
              focus:outline-none
              focus:ring-2 focus:ring-[#6b3f2a]/40
              transition
            "
          />
        </div>

        {/* NAV */}
        <nav className="flex items-center gap-2 ml-auto">
          <Nav href="/shop">Menu</Nav>
          <CartIndicator />
          <Nav href="/login">Đăng nhập</Nav>
          <Nav href="/register">Đăng ký</Nav>
        </nav>
      </div>

      {/* WELCOME BANNER (CHỈ hiện ở trang chủ /) */}
      {!hideWelcome && <WelcomeLarge />}
    </header>
  );
}
