"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { SOCIAL_LINKS } from "@/config/socials";
import {
  Sparkles,
  ArrowRight,
  Film,
  Tv,
  Gamepad2,
  CheckCircle,
  Youtube,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Video,
  ChevronRight,
} from "lucide-react";

export default function Home() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubscribed(true);
      setEmail("");
    }, 800);
  };

  const getSocialIcon = (iconName: string) => {
    switch (iconName) {
      case "youtube":
        return <Youtube className="w-6 h-6 text-red-500" />;
      case "instagram":
        return <Instagram className="w-6 h-6 text-pink-500" />;
      case "twitter":
        return <Twitter className="w-6 h-6 text-sky-400" />;
      case "facebook":
        return <Facebook className="w-6 h-6 text-blue-500" />;
      case "linkedin":
        return <Linkedin className="w-6 h-6 text-blue-400" />;
      case "tiktok":
        return <Video className="w-6 h-6 text-purple-400" />;
      default:
        return <Instagram className="w-6 h-6 text-gold" />;
    }
  };

  return (
    <div className="relative space-y-24 md:space-y-36 pb-16 overflow-hidden">
      {/* HERO SECTION */}
      <section className="relative min-h-[85vh] flex flex-col items-center justify-center text-center px-4 sm:px-6 lg:px-8 pt-6 pb-12">
        {/* Soft Background Lighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gold/10 rounded-full blur-[140px] pointer-events-none" />
        <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-amber-600/5 rounded-full blur-[180px] pointer-events-none" />

        {/* Hero Logo Emblem */}
        <div className="relative mb-8 group">
          <div className="absolute -inset-2 bg-gradient-to-r from-gold/30 via-gold/10 to-gold/30 rounded-2xl blur-lg opacity-70 group-hover:opacity-100 transition duration-1000" />
          <div className="relative glass-panel p-4 sm:p-5 rounded-2xl border border-gold/30 shadow-gold-glow">
            <Image
              src="/logo-square.png"
              alt="Lunivar Studios Symbol"
              width={160}
              height={160}
              priority
              className="w-28 h-28 sm:w-36 sm:h-36 object-contain animate-float"
            />
          </div>
        </div>

        {/* Studio Title Badge */}
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-6">
          <Sparkles className="w-3.5 h-3.5 text-gold animate-pulse" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Independent Entertainment Studio
          </span>
        </div>

        {/* Main Headline */}
        <h1 className="font-cinzel text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white max-w-5xl leading-[1.15] mb-6">
          Creating Original Worlds. <br className="hidden sm:inline" />
          <span className="text-gold-gradient">Inspiring New Universes.</span>
        </h1>

        {/* Subheading */}
        <p className="text-silver-warm text-lg sm:text-xl leading-relaxed max-w-3xl mb-10 font-normal">
          Lunivar Studios is an independent entertainment studio creating original stories, unforgettable characters, cinematic experiences and future franchises.
        </p>

        {/* Hero CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full max-w-md">
          <Link
            href="/projects"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-semibold uppercase tracking-widest text-obsidian bg-gold-gradient rounded-lg shadow-gold-glow hover:scale-105 active:scale-95 transition-all duration-300 group"
          >
            <span>Explore Our Universe</span>
            <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <Link
            href="/about"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-sm font-semibold uppercase tracking-widest text-silver-warm hover:text-white border border-gold/30 hover:border-gold rounded-lg glass-panel hover:shadow-gold-glow hover:scale-105 active:scale-95 transition-all duration-300"
          >
            About Lunivar Studios
          </Link>
        </div>
      </section>

      {/* STUDIO VISION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-gold">
            Our Foundation
          </h2>
          <p className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
            Built for World-Building & Storytelling
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="glass-panel p-8 rounded-2xl glass-panel-hover border border-gold/15 space-y-4 relative">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6">
              <Film className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-xl font-bold text-white">
              Original Storytelling
            </h3>
            <p className="text-silver-muted text-sm leading-relaxed">
              We focus on crafting compelling narratives driven by deep emotional resonance, epic scale, and timeless themes.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl glass-panel-hover border border-gold/15 space-y-4 relative">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-xl font-bold text-white">
              Franchise Architecture
            </h3>
            <p className="text-silver-muted text-sm leading-relaxed">
              Designing expansive intellectual properties with long-term vision, rich lore, and multi-medium adaptability.
            </p>
          </div>

          <div className="glass-panel p-8 rounded-2xl glass-panel-hover border border-gold/15 space-y-4 relative">
            <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold mb-6">
              <Tv className="w-6 h-6" />
            </div>
            <h3 className="font-cinzel text-xl font-bold text-white">
              Cinematic Quality
            </h3>
            <p className="text-silver-muted text-sm leading-relaxed">
              Uncompromising dedication to visual mastery, sound design, and world detail in every project we develop.
            </p>
          </div>
        </div>
      </section>

      {/* FEATURED PROJECTS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-gold mb-2">
              In Development
            </h2>
            <p className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
              Featured Slate
            </p>
          </div>
          <Link
            href="/projects"
            className="inline-flex items-center text-sm font-semibold text-gold hover:text-gold-light mt-4 md:mt-0 transition-colors group"
          >
            <span>View Full Slate</span>
            <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="glass-panel rounded-2xl p-8 border border-gold/20 flex flex-col justify-between glass-panel-hover relative overflow-hidden group">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-gold/20 border-b border-l border-gold/30 rounded-bl-xl text-[10px] font-semibold uppercase tracking-widest text-gold">
              Coming Soon
            </div>
            <div className="space-y-4 pt-4">
              <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Film className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-gold uppercase tracking-wider block">
                Film Division
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-white group-hover:text-gold transition-colors">
                Original Feature Film
              </h3>
              <p className="text-silver-muted text-sm leading-relaxed">
                An ambitious cinematic experience introducing an original universe built for global audiences.
              </p>
            </div>
            <div className="pt-8 border-t border-gold/10 mt-6 flex items-center justify-between text-xs text-silver-muted">
              <span>Status: In Concept & Writing</span>
              <span className="text-gold font-medium">Lunivar Slate</span>
            </div>
          </div>

          {/* Card 2 */}
          <div className="glass-panel rounded-2xl p-8 border border-gold/20 flex flex-col justify-between glass-panel-hover relative overflow-hidden group">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-gold/20 border-b border-l border-gold/30 rounded-bl-xl text-[10px] font-semibold uppercase tracking-widest text-gold">
              Coming Soon
            </div>
            <div className="space-y-4 pt-4">
              <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Tv className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-gold uppercase tracking-wider block">
                Animation Division
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-white group-hover:text-gold transition-colors">
                Original Animated Series
              </h3>
              <p className="text-silver-muted text-sm leading-relaxed">
                High-concept animated storytelling featuring original character arcs and mythical world-building.
              </p>
            </div>
            <div className="pt-8 border-t border-gold/10 mt-6 flex items-center justify-between text-xs text-silver-muted">
              <span>Status: Pre-Production</span>
              <span className="text-gold font-medium">Lunivar Slate</span>
            </div>
          </div>

          {/* Card 3 */}
          <div className="glass-panel rounded-2xl p-8 border border-gold/20 flex flex-col justify-between glass-panel-hover relative overflow-hidden group">
            <div className="absolute top-0 right-0 px-4 py-1.5 bg-gold/20 border-b border-l border-gold/30 rounded-bl-xl text-[10px] font-semibold uppercase tracking-widest text-gold">
              Coming Soon
            </div>
            <div className="space-y-4 pt-4">
              <div className="w-10 h-10 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
                <Gamepad2 className="w-5 h-5" />
              </div>
              <span className="text-xs font-semibold text-gold uppercase tracking-wider block">
                Interactive Division
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-white group-hover:text-gold transition-colors">
                Interactive Experience
              </h3>
              <p className="text-silver-muted text-sm leading-relaxed">
                Immersive digital worlds enabling fans to interact with studio lore and narrative environments.
              </p>
            </div>
            <div className="pt-8 border-t border-gold/10 mt-6 flex items-center justify-between text-xs text-silver-muted">
              <span>Status: Research & Lore</span>
              <span className="text-gold font-medium">Lunivar Slate</span>
            </div>
          </div>
        </div>
      </section>

      {/* FOLLOW LUNIVAR STUDIOS SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-gold">
            Stay Connected
          </h2>
          <p className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
            Follow Lunivar Studios
          </p>
          <p className="text-silver-muted text-sm max-w-xl mx-auto">
            Join us on our journey across our official digital platforms.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SOCIAL_LINKS.map((platform) => (
            <a
              key={platform.name}
              href={platform.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`glass-panel p-6 rounded-2xl flex flex-col justify-between transition-all duration-300 ${
                platform.isPrimary
                  ? "border-gold/40 shadow-gold-glow bg-gold/5 hover:bg-gold/10 hover:border-gold hover:scale-[1.02]"
                  : "border-white/10 opacity-75 hover:opacity-100 hover:border-white/30 hover:scale-[1.02]"
              }`}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="p-3 rounded-xl bg-black/40 border border-white/10">
                  {getSocialIcon(platform.iconName)}
                </div>
                {platform.isPrimary ? (
                  <span className="px-3 py-1 bg-gold/20 border border-gold/40 rounded-full text-[10px] uppercase font-bold text-gold tracking-widest shadow-gold-glow">
                    Primary Platform
                  </span>
                ) : (
                  <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase font-semibold text-silver-muted tracking-wider">
                    Coming Soon
                  </span>
                )}
              </div>
              <div>
                <h3 className="font-cinzel text-lg font-bold text-white mb-1">
                  {platform.name}
                </h3>
                <p className="text-silver-muted text-xs leading-relaxed">
                  {platform.description}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* NEWSLETTER SECTION */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-gold/30 shadow-gold-glow text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-gold/10 rounded-full blur-[100px] pointer-events-none" />

          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <div className="inline-flex p-3 rounded-2xl bg-gold/10 border border-gold/30 text-gold mb-2">
              <Sparkles className="w-6 h-6" />
            </div>

            <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
              Join the Dispatch
            </h2>
            <p className="text-silver-muted text-sm sm:text-base leading-relaxed">
              Subscribe to receive exclusive studio dispatches, early announcements, and development updates directly from Lunivar Studios.
            </p>

            {subscribed ? (
              <div className="p-6 rounded-2xl bg-gold/15 border border-gold/40 flex items-center justify-center space-x-3 text-gold animate-fadeIn">
                <CheckCircle className="w-6 h-6" />
                <span className="font-medium text-sm sm:text-base">
                  Thank you! You are now subscribed to Lunivar Studios updates.
                </span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3 pt-2">
                <input
                  type="email"
                  required
                  placeholder="Enter your email address..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-1 px-5 py-4 rounded-xl bg-black/60 border border-gold/20 text-white placeholder-silver-muted focus:outline-none focus:border-gold focus:ring-1 focus:ring-gold text-sm"
                />
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-8 py-4 text-xs font-semibold uppercase tracking-widest text-obsidian bg-gold-gradient rounded-xl shadow-gold-glow hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50"
                >
                  {submitting ? "Subscribing..." : "Subscribe"}
                </button>
              </form>
            )}

            <p className="text-[11px] text-silver-muted">
              Respecting your privacy. Unsubscribe at any time.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
