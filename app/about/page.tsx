import Image from "next/image";
import Metadata from "next";
import { Sparkles, Target, Compass, Award, Shield } from "lucide-react";

export const metadata = {
  title: "About Lunivar Studios | Independent Entertainment Studio",
  description: "Learn about Lunivar Studios, our founder Amaan Shah, our mission, vision, and core creative values.",
};

export default function AboutPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-24">
      {/* PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            About Lunivar Studios
          </span>
        </div>
        <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-white">
          Our Vision & Mission
        </h1>
        <p className="text-silver-warm text-base sm:text-lg leading-relaxed">
          Lunivar Studios is an independent entertainment studio dedicated to creating original worlds, compelling characters, and cinematic franchises.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* FOUNDER SECTION */}
      <section className="glass-panel rounded-3xl p-8 sm:p-12 border border-gold/30 shadow-gold-glow">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-3 bg-gradient-to-tr from-gold/40 via-gold/10 to-gold/30 rounded-3xl blur-xl opacity-75 group-hover:opacity-100 transition duration-700" />
              <div className="relative rounded-2xl overflow-hidden border-2 border-gold/40 shadow-2xl max-w-sm">
                <Image
                  src="/Founder.jpg"
                  alt="Amaan Shah - Founder & Creative Director"
                  width={600}
                  height={750}
                  priority
                  className="w-full h-auto object-cover object-center group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#05070B] via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 right-4 p-4 glass-panel rounded-xl border border-gold/20 backdrop-blur-md">
                  <h3 className="font-cinzel text-xl font-bold text-white">
                    Amaan Shah
                  </h3>
                  <p className="text-xs text-gold uppercase tracking-widest font-semibold">
                    Founder & Creative Director
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Bio Column */}
          <div className="lg:col-span-7 space-y-6 text-silver-warm">
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold block">
              Studio Leadership
            </span>
            <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-white leading-tight">
              Driven by Passion for Original World-Building
            </h2>
            <div className="space-y-4 text-sm sm:text-base leading-relaxed text-silver-warm/90 font-light">
              <p>
                Lunivar Studios was founded by <strong className="text-gold font-semibold">Amaan Shah</strong> with a singular mission: to build original, enduring story universes that captivate global audiences across films, series, and interactive entertainment.
              </p>
              <p>
                Believing that true narrative power stems from bold original concepts, meticulous lore, and emotional truth, Amaan established Lunivar Studios to operate as a beacon for creative freedom and high-concept storytelling.
              </p>
              <p>
                From foundational character mythologies to expansive cinematic landscapes, every Lunivar Studios release is crafted with unyielding dedication to excellence, craftsmanship, and franchise longevity.
              </p>
            </div>

            <div className="pt-4 flex flex-wrap gap-4 text-xs font-semibold text-gold">
              <div className="px-4 py-2 rounded-lg bg-gold/10 border border-gold/30">
                Original Storylines
              </div>
              <div className="px-4 py-2 rounded-lg bg-gold/10 border border-gold/30">
                Franchise Architecture
              </div>
              <div className="px-4 py-2 rounded-lg bg-gold/10 border border-gold/30">
                Cinematic Universes
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CORE PILLARS */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="glass-panel p-8 rounded-2xl border border-gold/20 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
            <Target className="w-6 h-6" />
          </div>
          <h3 className="font-cinzel text-2xl font-bold text-white">
            Our Mission
          </h3>
          <p className="text-silver-muted text-sm leading-relaxed">
            To architect original entertainment franchises that inspire imagination, evoke powerful emotion, and build iconic cultural legacies.
          </p>
        </div>

        <div className="glass-panel p-8 rounded-2xl border border-gold/20 space-y-4">
          <div className="w-12 h-12 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center text-gold">
            <Compass className="w-6 h-6" />
          </div>
          <h3 className="font-cinzel text-2xl font-bold text-white">
            Our Vision
          </h3>
          <p className="text-silver-muted text-sm leading-relaxed">
            To become a premier independent entertainment studio recognized globally for world-class original intellectual property and creative integrity.
          </p>
        </div>
      </section>

      {/* VALUES & PHILOSOPHY */}
      <section className="space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <h2 className="text-xs uppercase tracking-[0.3em] font-semibold text-gold">
            Guiding Principles
          </h2>
          <p className="font-cinzel text-3xl font-bold text-white">
            Creative Philosophy
          </p>
          <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="glass-panel p-6 rounded-xl border border-white/10 space-y-3">
            <Award className="w-6 h-6 text-gold" />
            <h4 className="font-cinzel text-lg font-bold text-white">
              Uncompromising Quality
            </h4>
            <p className="text-silver-muted text-xs leading-relaxed">
              We prioritize craftsmanship and narrative depth over haste, ensuring every asset meets world-class standards.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-white/10 space-y-3">
            <Sparkles className="w-6 h-6 text-gold" />
            <h4 className="font-cinzel text-lg font-bold text-white">
              100% Original IP
            </h4>
            <p className="text-silver-muted text-xs leading-relaxed">
              We create purely original stories and worlds, building distinct franchises from the ground up.
            </p>
          </div>

          <div className="glass-panel p-6 rounded-xl border border-white/10 space-y-3">
            <Shield className="w-6 h-6 text-gold" />
            <h4 className="font-cinzel text-lg font-bold text-white">
              Audience First
            </h4>
            <p className="text-silver-muted text-xs leading-relaxed">
              Crafting immersive experiences that respect audience intelligence and spark genuine fandom.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
