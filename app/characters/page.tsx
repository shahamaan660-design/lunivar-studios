import Image from "next/image";
import { Sparkles, Users, Lock } from "lucide-react";

export const metadata = {
  title: "Original Characters | Lunivar Studios",
  description: "Official character archive for Lunivar Studios original universes.",
};

export default function CharactersPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* PAGE HEADER */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <Sparkles className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Character Vault
          </span>
        </div>
        <h1 className="font-cinzel text-4xl sm:text-5xl font-bold text-white">
          Original Characters
        </h1>
        <p className="text-silver-warm text-base sm:text-lg leading-relaxed">
          Detailed character dossiers, mythology profiles, and visual archives for Lunivar Studios original franchises.
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* ARCHIVE COMING SOON DISPLAY CARD */}
      <div className="max-w-3xl mx-auto">
        <div className="glass-panel p-12 sm:p-16 rounded-3xl border border-gold/30 shadow-gold-glow text-center relative overflow-hidden space-y-6">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

          <div className="relative z-10 space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-gold/10 border border-gold/40 flex items-center justify-center text-gold mx-auto shadow-gold-glow">
              <Users className="w-8 h-8" />
            </div>

            <div className="space-y-3">
              <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-gold/15 border border-gold/30 text-gold text-xs uppercase tracking-widest font-bold">
                <Lock className="w-3 h-3" />
                <span>Vault Encrypted</span>
              </span>
              <h2 className="font-cinzel text-3xl sm:text-4xl font-bold text-white">
                Original Character Archive Coming Soon
              </h2>
              <p className="text-silver-muted text-sm max-w-lg mx-auto leading-relaxed">
                Official character profiles and character lore will be unveiled alongside upcoming project announcements.
              </p>
            </div>

            <div className="pt-4">
              <div className="inline-flex items-center justify-center px-6 py-3 text-xs font-semibold uppercase tracking-widest text-silver-warm border border-gold/20 rounded-full bg-black/40">
                Official Reveals Pending
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
