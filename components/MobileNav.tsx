"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { NAV_ITEMS } from "./Header";
import { X, ExternalLink } from "lucide-react";

interface MobileNavProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileNav({ isOpen, onClose }: MobileNavProps) {
  const pathname = usePathname();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden flex flex-col bg-[#05070B]/98 backdrop-blur-xl border-b border-gold/20 animate-fadeIn">
      {/* Top Bar inside Drawer */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-gold/10">
        <div className="flex items-center space-x-3">
          <Image
            src="/logo-square.png"
            alt="Lunivar Studios Symbol"
            width={40}
            height={40}
            className="w-9 h-9 object-contain rounded-md"
          />
          <span className="font-cinzel text-lg tracking-widest text-gold font-bold">
            LUNIVAR
          </span>
        </div>
        <button
          onClick={onClose}
          aria-label="Close Navigation"
          className="p-2 text-silver-warm hover:text-gold transition-colors"
        >
          <X size={28} />
        </button>
      </div>

      {/* Nav Links */}
      <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col space-y-4">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={onClose}
              className={`flex items-center justify-between px-4 py-3 rounded-lg text-lg font-medium transition-all ${
                isActive
                  ? "text-gold bg-gold/10 border border-gold/30 shadow-gold-glow"
                  : "text-silver-warm hover:text-white hover:bg-white/5"
              }`}
            >
              <span>{item.label}</span>
              {isActive && (
                <span className="w-2 h-2 rounded-full bg-gold shadow-gold-glow" />
              )}
            </Link>
          );
        })}
      </div>

      {/* Bottom CTA */}
      <div className="p-6 border-t border-gold/10 bg-[#0B0E14]/80">
        <Link
          href="/contact"
          onClick={onClose}
          className="w-full flex items-center justify-center space-x-2 py-3 px-4 text-sm font-semibold uppercase tracking-widest text-obsidian bg-gold-gradient rounded-lg shadow-gold-glow active:scale-95 transition-transform"
        >
          <span>Contact Studio</span>
          <ExternalLink size={16} />
        </Link>
      </div>
    </div>
  );
}
