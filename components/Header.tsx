"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import MobileNav from "./MobileNav";

export const NAV_ITEMS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Characters", href: "/characters" },
  { label: "Worlds", href: "/worlds" },
  { label: "News", href: "/news" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#05070B]/85 backdrop-blur-md border-b border-gold/20 shadow-lg shadow-black/50 py-3"
          : "bg-gradient-to-b from-[#05070B]/90 via-[#05070B]/40 to-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo Horizontal */}
          <Link href="/" className="relative flex items-center group">
            <Image
              src="/logo-horizontal.png"
              alt="Lunivar Studios"
              width={220}
              height={45}
              priority
              className="h-10 w-auto object-contain transition-transform duration-300 group-hover:scale-105"
            />
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-2 text-sm font-medium tracking-wide transition-all duration-200 ${
                    isActive
                      ? "text-gold font-semibold"
                      : "text-silver-warm hover:text-white"
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-4 right-4 h-[2px] bg-gradient-to-r from-gold/0 via-gold to-gold/0 rounded-full shadow-gold-glow" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA / Quick Contact Button */}
          <div className="hidden md:flex items-center">
            <Link
              href="/contact"
              className="relative inline-flex items-center justify-center px-5 py-2 text-xs font-semibold uppercase tracking-widest text-gold border border-gold/40 rounded-full overflow-hidden transition-all duration-300 hover:border-gold hover:shadow-gold-glow hover:scale-105 active:scale-95 bg-black/40 backdrop-blur-sm"
            >
              Get In Touch
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle Navigation Menu"
            className="md:hidden p-2 text-silver-warm hover:text-gold transition-colors focus:outline-none"
          >
            {mobileOpen ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <MobileNav isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
    </header>
  );
}
