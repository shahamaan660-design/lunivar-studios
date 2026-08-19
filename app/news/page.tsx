"use client";

import { useState } from "react";
import { Sparkles, Newspaper, Calendar, ArrowRight, X, User } from "lucide-react";

interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  author: string;
  summary: string;
  content: string[];
}

const ARTICLES: NewsArticle[] = [
  {
    id: "website-launch",
    title: "Official Lunivar Studios Digital Platform Launch",
    category: "Studio Announcement",
    date: "August 2026",
    author: "Lunivar Studios Media",
    summary:
      "Lunivar Studios officially unveils its official web portal at LunivarStudios.com, marking the launch of our digital hub.",
    content: [
      "Lunivar Studios is proud to announce the official launch of our global web platform, LunivarStudios.com.",
      "Designed as a window into our creative pipeline, the platform will serve as the primary source for official studio dispatches, project announcements, concept reveals, and franchise updates.",
      "As an independent studio committed to 100% original storytelling, this launch establishes our digital foundation as we prepare to introduce our upcoming slate of films, animated series, and interactive experiences.",
    ],
  },
  {
    id: "studio-founded",
    title: "The Founding of Lunivar Studios by Amaan Shah",
    category: "Corporate Milestone",
    date: "August 2026",
    author: "Executive Office",
    summary:
      "Amaan Shah announces the establishment of Lunivar Studios, an independent entertainment studio dedicated to original IPs.",
    content: [
      "Amaan Shah has officially established Lunivar Studios as an independent entertainment company built around the philosophy of high-concept original world-building.",
      "With a focus on developing long-term franchise architecture, Lunivar Studios aims to span multiple entertainment mediums including feature films, animated television, and digital experiences.",
      "'Our goal is simple yet profound,' stated founder Amaan Shah. 'To construct compelling original universes that resonate globally and endure for generations.'",
    ],
  },
  {
    id: "future-updates",
    title: "Upcoming Project Slate & Concept Reveals Teaser",
    category: "Development Dispatch",
    date: "Coming Soon",
    author: "Creative Development",
    summary:
      "Teaser announcement regarding upcoming title reveals and concept art releases for original Lunivar Studios IPs.",
    content: [
      "Lunivar Studios creative development teams are hard at work preparing the first major title announcements across our film and animation divisions.",
      "Subscribers to the official Lunivar Dispatch will receive priority notifications and exclusive first-looks at upcoming concept artwork, character mythologies, and project timelines.",
      "Stay tuned to LunivarStudios.com and our official YouTube and Instagram channels for forthcoming reveals.",
    ],
  },
];

export default function NewsPage() {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(
    null
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Press & Dispatches
          </span>
        </div>
        <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-white">
          News & Announcements
        </h1>
        <p className="text-silver-warm text-base sm:text-lg leading-relaxed">
          Official news, press releases, corporate milestones, and development updates directly from Lunivar Studios.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* ARTICLES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {ARTICLES.map((article) => (
          <div
            key={article.id}
            className="glass-panel p-8 rounded-2xl border border-gold/20 flex flex-col justify-between glass-panel-hover relative overflow-hidden group cursor-pointer"
            onClick={() => setSelectedArticle(article)}
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-gold">
                <span className="font-semibold uppercase tracking-wider">
                  {article.category}
                </span>
                <span className="flex items-center space-x-1 text-silver-muted">
                  <Calendar className="w-3 h-3" />
                  <span>{article.date}</span>
                </span>
              </div>

              <h3 className="font-cinzel text-xl font-bold text-white group-hover:text-gold transition-colors leading-snug">
                {article.title}
              </h3>

              <p className="text-silver-muted text-sm leading-relaxed line-clamp-3">
                {article.summary}
              </p>
            </div>

            <div className="pt-6 border-t border-gold/10 mt-6 flex items-center justify-between text-xs font-semibold text-gold group-hover:text-gold-light">
              <span>Read Full Dispatch</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </div>
          </div>
        ))}
      </div>

      {/* ARTICLE DETAIL MODAL */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-panel max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8 sm:p-10 rounded-3xl border border-gold/30 shadow-gold-glow space-y-6 relative">
            <button
              onClick={() => setSelectedArticle(null)}
              className="absolute top-6 right-6 p-2 text-silver-muted hover:text-gold transition-colors"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="space-y-3">
              <span className="px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold text-xs uppercase font-bold tracking-widest inline-block">
                {selectedArticle.category}
              </span>
              <h2 className="font-cinzel text-2xl sm:text-3xl font-bold text-white leading-tight">
                {selectedArticle.title}
              </h2>
              <div className="flex items-center space-x-4 text-xs text-silver-muted pt-1">
                <span className="flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-gold" />
                  <span>{selectedArticle.date}</span>
                </span>
                <span className="flex items-center space-x-1">
                  <User className="w-3.5 h-3.5 text-gold" />
                  <span>{selectedArticle.author}</span>
                </span>
              </div>
            </div>

            <div className="w-full h-px bg-gold/20" />

            <div className="space-y-4 text-silver-warm text-sm leading-relaxed">
              {selectedArticle.content.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="pt-6 border-t border-gold/10 flex justify-end">
              <button
                onClick={() => setSelectedArticle(null)}
                className="px-6 py-2.5 text-xs font-semibold uppercase tracking-widest text-obsidian bg-gold-gradient rounded-lg shadow-gold-glow hover:scale-105 transition-transform"
              >
                Close Dispatch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
