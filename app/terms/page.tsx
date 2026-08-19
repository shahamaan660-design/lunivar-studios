import { FileText } from "lucide-react";

export const metadata = {
  title: "Terms of Use | Lunivar Studios",
  description: "Official Terms of Use for Lunivar Studios and LunivarStudios.com.",
};

export default function TermsPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* PAGE HEADER */}
      <div className="text-center space-y-4">
        <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full border border-gold/30 bg-gold/5 backdrop-blur-md mb-2">
          <FileText className="w-3.5 h-3.5 text-gold" />
          <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold">
            Legal & Compliance
          </span>
        </div>
        <h1 className="font-cinzel text-4xl font-bold text-white">
          Terms of Use
        </h1>
        <p className="text-silver-muted text-sm">
          Last Updated: August 2026
        </p>
        <div className="w-24 h-1 bg-gradient-to-r from-transparent via-gold to-transparent mx-auto rounded-full" />
      </div>

      {/* CONTENT */}
      <div className="glass-panel p-8 sm:p-12 rounded-3xl border border-gold/20 space-y-8 text-silver-warm text-sm leading-relaxed">
        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            1. Acceptance of Terms
          </h2>
          <p>
            By accessing or using <strong className="text-gold">LunivarStudios.com</strong>, you agree to be bound by these Terms of Use and all applicable laws and regulations governing digital content.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            2. Intellectual Property Rights
          </h2>
          <p>
            The website and its entire contents, features, functionality, logos (<strong className="text-gold">logo-square.png</strong>, <strong className="text-gold">logo-horizontal.png</strong>), original story titles, character concepts, and media are exclusively owned by <strong className="text-gold">Lunivar Studios</strong> and are protected by international copyright, trademark, and intellectual property laws.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            3. Permitted & Prohibited Uses
          </h2>
          <p>
            You may view, share, and link to public pages on LunivarStudios.com for personal, non-commercial purposes. You may not reproduce, redistribute, modify, create derivative works of, or exploit studio assets without prior written consent from Lunivar Studios management.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            4. Limitation of Liability
          </h2>
          <p>
            Lunivar Studios provides website materials on an &quot;as is&quot; basis for informational and entertainment preview purposes. Studio project slate details and release timelines remain subject to creative evolution.
          </p>
        </section>

        <section className="space-y-3">
          <h2 className="font-cinzel text-xl font-bold text-white">
            5. Governing Law
          </h2>
          <p>
            These Terms shall be governed and construed in accordance with applicable corporate laws without regard to conflict of law provisions.
          </p>
        </section>
      </div>
    </div>
  );
}
