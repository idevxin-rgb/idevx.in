"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { MagneticButton } from "./MagneticButton";

const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Projects", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Process", href: "/process" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md border-b border-slate-200/80 py-3 shadow-xs"
          : "bg-white/75 backdrop-blur-sm border-b border-slate-200/40 py-4"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          aria-label="iDevX Home"
          onClick={() => setMobileOpen(false)}
          className="focus:outline-none focus-visible:ring-2 focus-visible:ring-[#FF6200] rounded-lg"
        >
          <BrandLogo />
        </Link>

        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-7"
        >
          {NAV_ITEMS.map((item) => {
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={`text-sm font-medium transition-colors relative py-1 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-idevx-gradient after:transition-all after:duration-300 ${
                  active
                    ? "text-[#0F172A] font-semibold after:w-full"
                    : "text-slate-600 hover:text-[#0F172A] after:w-0 hover:after:w-full"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:block">
          <MagneticButton
            href="/contact"
            className="inline-flex items-center gap-2 rounded-full bg-idevx-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_20px_rgba(255,98,0,0.25)] hover:shadow-[0_8px_28px_rgba(109,0,255,0.32)] transition-shadow"
          >
            <span>Let&apos;s Talk</span>
            <ArrowUpRight className="h-4 w-4" />
          </MagneticButton>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          className="lg:hidden inline-flex items-center justify-center rounded-lg border border-slate-200 bg-white p-2.5 text-[#0F172A] hover:border-[#FF6200]/60 transition-colors"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white/98 backdrop-blur-lg px-5 py-6 shadow-lg">
          <nav
            aria-label="Mobile Navigation"
            className="flex flex-col space-y-3"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`text-base font-medium transition-colors py-1.5 ${
                    active
                      ? "text-[#0F172A] font-semibold"
                      : "text-slate-600 hover:text-[#0F172A]"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <Link
              href="/contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-idevx-gradient px-5 py-3 text-sm font-semibold text-white"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
