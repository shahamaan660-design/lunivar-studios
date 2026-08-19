"use client";

import Link from "next/link";
import Image from "next/image";
import { SOCIAL_LINKS } from "@/config/socials";
import { Youtube, Instagram, Twitter, Facebook, Linkedin, Video } from "lucide-react";

export default function Footer() {
  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case "youtube":
        return <Youtube size={18} />;
      case "instagram":
        return <Instagram size={18} />;
      case "twitter":
        return <Twitter size={18} />;
      case "facebook":
        return <Facebook size={18} />;
      case "linkedin":
        return <Linkedin size={18} />;
      case "tiktok":
        return <Video size={18} />;
      default:
        return <Instagram size={18} />;
    }
  };

  return (
    <footer className="relative z-10 border-t border-gold/15 bg-[#05070B]/90 backdrop-blur-lg pt-16 pb-12 overflow-hidden">
      {/* Background ambient lighting */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-gold/10">
          {/* Studio Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-block">
              <Image
                src="/logo-horizontal.png"
                alt="Lunivar Studios"
                width={240}
                height={50}
                className="h-11 w-auto object-contain"
              />
            </Link>
            <p className="text-silver-muted text-sm leading-relaxed max-w-md pt-2">
              Creating original worlds, unforgettable characters, cinematic stories, and next-generation entertainment franchises.
            </p>
            <div className="pt-2">
              <a
                href="https://lunivarstudios.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center text-xs tracking-widest text-gold uppercase hover:underline"
              >
                LunivarStudios.com
              </a>
            </div>
          </div>

          {/* Navigation Links Column */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold">
              Navigation
            </h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-silver-warm hover:text-gold transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-silver-warm hover:text-gold transition-colors">
                  About Studio
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-silver-warm hover:text-gold transition-colors">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/characters" className="text-silver-warm hover:text-gold transition-colors">
                  Characters
                </Link>
              </li>
              <li>
                <Link href="/worlds" className="text-silver-warm hover:text-gold transition-colors">
                  Worlds
                </Link>
              </li>
              <li>
                <Link href="/news" className="text-silver-warm hover:text-gold transition-colors">
                  News & Press
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Platforms Column */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-gold">
              Connect With Us
            </h3>
            <div className="grid grid-cols-2 gap-2 pt-1">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`flex items-center space-x-2.5 p-2 rounded-md text-xs transition-all ${
                    social.isPrimary
                      ? "text-gold border border-gold/30 bg-gold/5 hover:border-gold hover:shadow-gold-glow"
                      : "text-silver-muted border border-white/5 hover:border-white/20 hover:text-white"
                  }`}
                >
                  {getSocialIcon(social.iconName)}
                  <span className="font-medium truncate">{social.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-silver-muted space-y-4 sm:space-y-0">
          <p>© Lunivar Studios. All Rights Reserved.</p>
          <div className="flex space-x-6">
            <Link href="/privacy" className="hover:text-gold transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-gold transition-colors">
              Terms of Use
            </Link>
            <Link href="/contact" className="hover:text-gold transition-colors">
              Contact
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
